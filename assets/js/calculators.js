/* ═══════════════════════════════════════════════════════════════════════════
   AGRO-CALC v2 — CALCULATEURS TECHNIQUES
   Modules réutilisables, instanciables dans une fiche ou en page autonome.
   Chaque calculateur expose : { id, name, ic, cs, render(container, opts) }
   ═══════════════════════════════════════════════════════════════════════════ */

(function(){
  'use strict';
  const F = (k)=>(window.FORMULES && window.FORMULES[k]!=null) ? window.FORMULES[k] : (AGRO.DEFAULTS[k] ?? '');
  const v = (id)=>parseFloat(document.getElementById(id)?.value) || 0;
  const fmt = (x,d)=>{
    d = (d==null)?2:d;
    if(!isFinite(x)) return '0';
    return (Math.round(x*10**d)/10**d).toLocaleString('fr-FR',{minimumFractionDigits:0,maximumFractionDigits:d});
  };
  const fcfa = (x)=> Math.round(isFinite(x)?x:0).toLocaleString('fr-FR')+' F';

  // ─── Helpers HTML ───
  function field(label,id,val,unit,step){
    step = step||'0.1';
    return `<div class="calc-row">
      <label for="${id}">${label}</label>
      <div class="input-group">
        <input type="number" class="form-control" id="${id}" value="${val}" step="${step}">
        <span class="input-group-text">${unit}</span>
      </div>
    </div>`;
  }
  function select(label,id,opts){
    return `<div class="calc-row">
      <label for="${id}">${label}</label>
      <select class="form-select" id="${id}">${opts}</select>
    </div>`;
  }
  function tile(k,id,unit,lead){
    return `<div class="calc-tile${lead?' lead':''}">
      <div class="ct-k">${k}</div>
      <div class="ct-v" id="${id}">— <small>${unit||''}</small></div>
    </div>`;
  }
  function bindAll(container, fn){
    container.querySelectorAll('input,select').forEach(e=>e.addEventListener('input',fn));
    fn();
  }

  /* ═══ Liste de calculateurs ═══ */
  const CALCS = {

    /* ───────── MST (Matières Sèches Totales) ───────── */
    mst: {
      name:'Matières Sèches Totales (MST)', ic:'🧪', cs:'CS4', fam:['F1'],
      render(c){
        c.innerHTML = `
          <div class="calc-title">🧪 Standardisation MST · Yaourt</div>
          <div class="formula">Poudre = M_lait × (MST_cible − MST_lait) ÷ (MST_poudre − MST_cible)</div>
          <div class="calc-form">
            ${field('Quantité de lait','mst_v', 100, 'L', '1')}
            ${field('MST du lait','mst_m1', F('yaourt_mst_lait'), '%', '0.1')}
            ${field('MST cible yaourt','mst_m2', F('yaourt_mst_cible'), '%', '0.1')}
            ${select('Type de poudre','mst_p',
              '<option value="0.96">Poudre écrémée (≈ 96 % MST)</option>' +
              '<option value="0.97">Poudre entière (≈ 97 % MST)</option>')}
            ${field('Sucre (% du lait)','mst_s', F('yaourt_sucre'), '%', '0.5')}
            ${field('Ferment (% du lait)','mst_f', F('yaourt_ferment'), '%', '0.5')}
          </div>
          <div class="calc-results">
            ${tile('Poudre à ajouter','mst_rp','kg',true)}
            ${tile('Sucre','mst_rs','kg')}
            ${tile('Ferment','mst_rf','kg')}
            ${tile('MST réelle','mst_rmst','%')}
            ${tile('Masse finale','mst_rm','kg')}
          </div>
          <div class="note warn" id="mst_warn" style="display:none">⚠️ La MST cible doit être supérieure à celle du lait.</div>
        `;
        bindAll(c, ()=>{
          const M = v('mst_v') * AGRO.CONST.densite_lait;
          const m = v('mst_m1')/100, t = v('mst_m2')/100;
          const p = parseFloat(c.querySelector('#mst_p').value);
          const sp = v('mst_s')/100, fp = v('mst_f')/100;
          const ok = t > m && p > t;
          c.querySelector('#mst_warn').style.display = ok ? 'none' : 'block';
          const P = ok ? M*(t-m)/(p-t) : 0;
          const S = M*sp, Fr = M*fp;
          const mst = (M+P) > 0 ? (M*m + P*p)/(M+P)*100 : 0;
          const fin = M + P + S + Fr;
          c.querySelector('#mst_rp').innerHTML = fmt(P)+' <small>kg</small>';
          c.querySelector('#mst_rs').innerHTML = fmt(S)+' <small>kg</small>';
          c.querySelector('#mst_rf').innerHTML = fmt(Fr)+' <small>kg</small>';
          c.querySelector('#mst_rmst').innerHTML = fmt(mst,1)+' <small>%</small>';
          c.querySelector('#mst_rm').innerHTML = fmt(fin,1)+' <small>kg</small>';
        });
      }
    },

    /* ───────── Pasteurisation (PU) ───────── */
    pasteur: {
      name:'Pasteurisation — Valeur PU', ic:'🌡️', cs:'CS4', fam:['F1','F2','F3','F7'],
      render(c){
        c.innerHTML = `
          <div class="calc-title">🌡️ Pasteurisation</div>
          <div class="formula">PU = t × 10^((T − T_réf) ÷ z)</div>
          <div class="calc-form">
            ${field('Température du palier','ps_T', 72, '°C', '0.5')}
            ${field('Durée du palier','ps_t', 0.25, 'min', '0.05')}
            ${field('Température de référence','ps_ref', F('pasteur_ref'), '°C', '0.5')}
            ${field('Valeur z','ps_z', F('pasteur_z'), '°C', '0.5')}
          </div>
          <div class="calc-results">
            ${tile('Valeur pasteurisatrice','ps_pu','min',true)}
            ${tile('Létalité','ps_l','×')}
          </div>
          <div class="note">LTLT : 63 °C / 30 min · HTST : 72 °C / 15 s · Flash : 90 °C / 15 s</div>
        `;
        bindAll(c, ()=>{
          const T=v('ps_T'), t=v('ps_t'), ref=v('ps_ref'), z=v('ps_z')||1;
          const L = Math.pow(10,(T-ref)/z);
          c.querySelector('#ps_pu').innerHTML = fmt(t*L,3)+' <small>min</small>';
          c.querySelector('#ps_l').innerHTML  = '×'+fmt(L,2);
        });
      }
    },

    /* ───────── Stérilisation F0 ───────── */
    steril: {
      name:'Stérilisation — Valeur F₀', ic:'🥫', cs:'CS4', fam:['F7'],
      render(c){
        c.innerHTML = `
          <div class="calc-title">🥫 Stérilisation F₀</div>
          <div class="formula">F₀ = t × 10^((T − 121,1) ÷ z)</div>
          <div class="calc-form">
            ${field('Température du palier','st_T', 121, '°C', '0.5')}
            ${field('Durée du palier','st_t', 15, 'min', '0.5')}
            ${field('Température de référence','st_ref', F('steril_ref'), '°C', '0.1')}
            ${field('Valeur z','st_z', F('steril_z'), '°C', '0.5')}
          </div>
          <div class="calc-results">
            ${tile('Valeur F₀','st_f','min',true)}
            ${tile('Létalité','st_l','×')}
          </div>
          <div class="note" id="st_note">Cible aliments peu acides : F₀ ≥ 3 min (concept 12-D pour <i>C. botulinum</i>).</div>
        `;
        bindAll(c, ()=>{
          const T=v('st_T'), t=v('st_t'), ref=v('st_ref'), z=v('st_z')||1;
          const L = Math.pow(10,(T-ref)/z);
          const Fv = t*L;
          c.querySelector('#st_f').innerHTML = fmt(Fv,2)+' <small>min</small>';
          c.querySelector('#st_l').innerHTML = '×'+fmt(L,2);
          c.querySelector('#st_f').parentElement.className = 'calc-tile lead';
          c.querySelector('#st_note').className = Fv>=3?'note ok':'note warn';
        });
      }
    },

    /* ───────── Séchage ───────── */
    sechage: {
      name:'Séchage — Bilan d\'eau', ic:'☀️', cs:'CS4', fam:['F4','F6','F8'],
      render(c){
        c.innerHTML = `
          <div class="calc-title">☀️ Séchage</div>
          <div class="formula">M₂ = M₁ × (1 − H₁) ÷ (1 − H₂)</div>
          <div class="calc-form">
            ${field('Masse initiale','sc_M', 100, 'kg', '0.1')}
            ${field('Humidité initiale','sc_H1', 80, '%', '0.1')}
            ${field('Humidité finale','sc_H2', 12, '%', '0.1')}
          </div>
          <div class="calc-results">
            ${tile('Eau à évaporer','sc_eau','kg',true)}
            ${tile('Masse séchée','sc_M2','kg')}
            ${tile('Matière sèche','sc_MS','kg')}
            ${tile('Réduction','sc_red','%')}
          </div>
        `;
        bindAll(c, ()=>{
          const M1=v('sc_M'), H1=v('sc_H1')/100, H2=v('sc_H2')/100;
          const MS = M1*(1-H1);
          const M2 = (H2<1) ? MS/(1-H2) : 0;
          const eau = M1 - M2;
          c.querySelector('#sc_eau').innerHTML = fmt(eau,2)+' <small>kg</small>';
          c.querySelector('#sc_M2').innerHTML  = fmt(M2,2)+' <small>kg</small>';
          c.querySelector('#sc_MS').innerHTML  = fmt(MS,2)+' <small>kg</small>';
          c.querySelector('#sc_red').innerHTML = fmt(M1>0?eau/M1*100:0,1)+' <small>%</small>';
        });
      }
    },

    /* ───────── Activité de l'eau (aw) ───────── */
    aw: {
      name:'Activité de l\'eau (aw)', ic:'💧', cs:'CS4', fam:['F4','F6','F8','F9'],
      render(c){
        c.innerHTML = `
          <div class="calc-title">💧 Activité de l'eau</div>
          <div class="formula">aw ≈ HR_équilibre ÷ 100 · Risques microbiens selon aw</div>
          <div class="calc-form">
            ${field('HR mesurée (hygromètre)','aw_hr', 65, '%HR', '0.5')}
          </div>
          <div class="calc-results">
            ${tile('aw','aw_v','',true)}
            ${tile('Risque microbien','aw_risk','')}
          </div>
          <div class="note">aw &gt; 0,90 : bactéries · 0,80–0,90 : levures · 0,70–0,80 : moisissures · &lt; 0,70 : stable</div>
        `;
        bindAll(c, ()=>{
          const hr=v('aw_hr'); const aw = hr/100;
          c.querySelector('#aw_v').innerHTML = fmt(aw,3);
          let risk='—';
          if(aw>0.90) risk='Bactéries ⚠️';
          else if(aw>0.80) risk='Levures';
          else if(aw>0.70) risk='Moisissures';
          else risk='Stable ✅';
          c.querySelector('#aw_risk').innerHTML = risk;
        });
      }
    },

    /* ───────── Concentration / Brix ───────── */
    brix: {
      name:'Concentration / °Brix', ic:'💧', cs:'CS4', fam:['F2','F3'],
      render(c){
        c.innerHTML = `
          <div class="calc-title">💧 Concentration °Brix</div>
          <div class="formula">M₂ = M₁ × Brix₁ ÷ Brix₂</div>
          <div class="calc-form">
            ${field('Masse initiale','cn_M', 100, 'kg', '0.1')}
            ${field('°Brix initial','cn_B1', 10, '°Bx', '0.1')}
            ${field('°Brix cible','cn_B2', 30, '°Bx', '0.1')}
          </div>
          <div class="calc-results">
            ${tile('Eau à évaporer','cn_eau','kg',true)}
            ${tile('Masse concentrée','cn_M2','kg')}
            ${tile('Facteur','cn_FC','×')}
          </div>
        `;
        bindAll(c, ()=>{
          const M1=v('cn_M'), B1=v('cn_B1'), B2=v('cn_B2');
          const M2 = B2>0 ? M1*B1/B2 : 0;
          c.querySelector('#cn_eau').innerHTML = fmt(M1-M2,2)+' <small>kg</small>';
          c.querySelector('#cn_M2').innerHTML  = fmt(M2,2)+' <small>kg</small>';
          c.querySelector('#cn_FC').innerHTML  = '×'+fmt(B1>0?B2/B1:0,2);
        });
      }
    },

    /* ───────── Sucre dans jus ───────── */
    sucre_jus: {
      name:'Correction sucre — Jus', ic:'🍯', cs:'CS5', fam:['F2'],
      render(c){
        c.innerHTML = `
          <div class="calc-title">🍯 Correction sucre — Jus</div>
          <div class="formula">Sucre = M × (Brix_cible − Brix_actuel) ÷ (100 − Brix_cible)</div>
          <div class="calc-form">
            ${field('Masse de jus','ju_M', 50, 'kg', '0.1')}
            ${field('°Brix actuel','ju_B1', 8, '°Bx', '0.1')}
            ${field('°Brix cible','ju_B2', 12, '°Bx', '0.1')}
          </div>
          <div class="calc-results">
            ${tile('Sucre à ajouter','ju_S','kg',true)}
            ${tile('Masse finale','ju_F','kg')}
          </div>
        `;
        bindAll(c, ()=>{
          const M=v('ju_M'), B1=v('ju_B1'), B2=v('ju_B2');
          const S = (100-B2) > 0 ? M*(B2-B1)/(100-B2) : 0;
          c.querySelector('#ju_S').innerHTML = fmt(Math.max(S,0))+' <small>kg</small>';
          c.querySelector('#ju_F').innerHTML = fmt(M+Math.max(S,0))+' <small>kg</small>';
        });
      }
    },

    /* ───────── Confiture ───────── */
    confiture: {
      name:'Confiture — Calcul sucre & rendement', ic:'🍓', cs:'CS5', fam:['F3'],
      render(c){
        c.innerHTML = `
          <div class="calc-title">🍓 Confiture</div>
          <div class="formula">Masse finale = (extrait fruits + sucre) ÷ (Brix_final ÷ 100)</div>
          <div class="calc-form">
            ${field('Masse de fruits','cf_F', 10, 'kg', '0.1')}
            ${field('°Brix des fruits','cf_Bf', 12, '°Bx', '0.1')}
            ${field('Ratio sucre / fruit','cf_R', F('confiture_ratio'), '× fruit', '0.05')}
            ${field('°Brix final','cf_Bfin', F('confiture_brix'), '°Bx', '1')}
            ${field('Dose de pectine','cf_P', 0.7, '%', '0.05')}
          </div>
          <div class="calc-results">
            ${tile('Sucre à ajouter','cf_S','kg',true)}
            ${tile('Masse confiture','cf_M','kg')}
            ${tile('Eau à évaporer','cf_E','kg')}
            ${tile('Pectine','cf_Pr','g')}
            ${tile('Rendement','cf_R2','%')}
          </div>
        `;
        bindAll(c, ()=>{
          const f=v('cf_F'), Bf=v('cf_Bf'), r=v('cf_R'), Bfin=v('cf_Bfin')/100, p=v('cf_P')/100;
          const sucre = f*r;
          const solides = f*Bf/100 + sucre;
          const fin = Bfin>0 ? solides/Bfin : 0;
          const eau = (f+sucre) - fin;
          c.querySelector('#cf_S').innerHTML = fmt(sucre)+' <small>kg</small>';
          c.querySelector('#cf_M').innerHTML = fmt(fin)+' <small>kg</small>';
          c.querySelector('#cf_E').innerHTML = fmt(Math.max(eau,0))+' <small>kg</small>';
          c.querySelector('#cf_Pr').innerHTML = fmt(fin*p*1000,0)+' <small>g</small>';
          c.querySelector('#cf_R2').innerHTML = fmt(f>0?fin/f*100:0,0)+' <small>%</small>';
        });
      }
    },

    /* ───────── Rendement ───────── */
    rendement: {
      name:'Rendement de fabrication', ic:'🧺', cs:'CS3', fam:['F1','F2','F3','F4','F5','F6','F7','F8','F9','F10'],
      render(c){
        c.innerHTML = `
          <div class="calc-title">🧺 Rendement</div>
          <div class="formula">R = (Masse utile ÷ Masse brute) × 100</div>
          <div class="calc-form">
            ${field('Masse brute (entrée)','rd_B', 100, 'kg', '0.1')}
            ${field('Masse utile (sortie)','rd_U', 82, 'kg', '0.1')}
          </div>
          <div class="calc-results">
            ${tile('Rendement','rd_r','%',true)}
            ${tile('Pertes','rd_p','%')}
            ${tile('Masse déchets','rd_d','kg')}
          </div>
        `;
        bindAll(c, ()=>{
          const b=v('rd_B'), u=v('rd_U');
          const r=b>0?u/b*100:0;
          c.querySelector('#rd_r').innerHTML = fmt(r,1)+' <small>%</small>';
          c.querySelector('#rd_p').innerHTML = fmt(100-r,1)+' <small>%</small>';
          c.querySelector('#rd_d').innerHTML = fmt(Math.max(b-u,0),2)+' <small>kg</small>';
        });
      }
    },

    /* ───────── Dornic ───────── */
    dornic: {
      name:'Acidité Dornic ↔ acide lactique', ic:'🧫', cs:'CS3', fam:['F1'],
      render(c){
        c.innerHTML = `
          <div class="calc-title">🧫 Acidité Dornic</div>
          <div class="formula">1 °D = 0,1 g acide lactique / L (lait)</div>
          <div class="calc-form">
            ${field('Acidité Dornic mesurée','do_d', 18, '°D', '0.5')}
          </div>
          <div class="calc-results">
            ${tile('Acide lactique','do_al','g/L',true)}
            ${tile('Verdict lait','do_v','')}
          </div>
          <div class="note">Lait frais : ≤ 18 °D · Lait douteux : 18–22 °D · Lait acide : > 22 °D (refus)</div>
        `;
        bindAll(c, ()=>{
          const d=v('do_d');
          c.querySelector('#do_al').innerHTML = fmt(d*0.1,2)+' <small>g/L</small>';
          let verdict='✅ Frais';
          if(d>22) verdict='❌ Acide (refus)';
          else if(d>18) verdict='⚠️ Douteux';
          c.querySelector('#do_v').innerHTML = verdict;
        });
      }
    },

    /* ───────── Mélange / Pearson ───────── */
    pearson: {
      name:'Mélange / Carré de Pearson', ic:'⚗️', cs:'CS4', fam:['F1','F2','F5'],
      render(c){
        c.innerHTML = `
          <div class="calc-title">⚗️ Mélange — Pearson</div>
          <div class="formula">Carré de Pearson : parts proportionnelles aux écarts</div>
          <div class="calc-form">
            ${field('Concentration produit fort','pe_hi', 3.5, '%', '0.1')}
            ${field('Concentration produit faible','pe_lo', 0.5, '%', '0.1')}
            ${field('Concentration cible','pe_t', 2.5, '%', '0.1')}
            ${field('Masse à préparer','pe_M', 100, 'kg', '0.1')}
          </div>
          <div class="calc-results">
            ${tile('Masse fort','pe_mHi','kg',true)}
            ${tile('Masse faible','pe_mLo','kg')}
            ${tile('Parts fort','pe_pHi','')}
            ${tile('Parts faible','pe_pLo','')}
          </div>
        `;
        bindAll(c, ()=>{
          const hi=v('pe_hi'), lo=v('pe_lo'), t=v('pe_t'), M=v('pe_M');
          let pHi=t-lo, pLo=hi-t;
          if(pHi<0 || pLo<0 || (pHi+pLo)===0){
            ['pe_mHi','pe_mLo','pe_pHi','pe_pLo'].forEach(id=>c.querySelector('#'+id).innerHTML='hors plage');
            return;
          }
          const tot=pHi+pLo;
          c.querySelector('#pe_mHi').innerHTML = fmt(M*pHi/tot,2)+' <small>kg</small>';
          c.querySelector('#pe_mLo').innerHTML = fmt(M*pLo/tot,2)+' <small>kg</small>';
          c.querySelector('#pe_pHi').innerHTML = fmt(pHi,2)+' <small>parts</small>';
          c.querySelector('#pe_pLo').innerHTML = fmt(pLo,2)+' <small>parts</small>';
        });
      }
    },

    /* ───────── Solution chlorée ───────── */
    chlore: {
      name:'Solution chlorée (ppm)', ic:'🧼', cs:'CS6', fam:['F1','F2','F3','F4','F5','F6','F7','F8','F9','F10'],
      render(c){
        c.innerHTML = `
          <div class="calc-title">🧼 Désinfection — eau de Javel</div>
          <div class="formula">Javel (mL) = (ppm × V_L ÷ 1000) × 100 ÷ titre%</div>
          <div class="calc-form">
            ${field('Volume de solution','ne_V', 20, 'L', '0.5')}
            ${field('Concentration cible','ne_C', 200, 'ppm', '10')}
            ${field('Titre eau de Javel','ne_J', F('chlore_titre'), '% actif', '0.1')}
          </div>
          <div class="calc-results">
            ${tile('Eau de Javel','ne_R','mL',true)}
            ${tile('Chlore actif','ne_g','g')}
          </div>
          <div class="note">Surfaces : 200 ppm · Désinfection forte : 500 ppm · Eau potable : ≤ 5 ppm</div>
        `;
        bindAll(c, ()=>{
          const V=v('ne_V'), ppm=v('ne_C'), titre=v('ne_J');
          const g = ppm*V/1000;
          const mL = titre>0 ? g*100/titre : 0;
          c.querySelector('#ne_R').innerHTML = fmt(mL,1)+' <small>mL</small>';
          c.querySelector('#ne_g').innerHTML = fmt(g,2)+' <small>g</small>';
        });
      }
    },

    /* ───────── Détergent ───────── */
    detergent: {
      name:'Solution détergente (%)', ic:'🧽', cs:'CS6', fam:[],
      render(c){
        c.innerHTML = `
          <div class="calc-title">🧽 Solution détergente</div>
          <div class="formula">Produit = volume × dose %</div>
          <div class="calc-form">
            ${field('Volume de solution','de_V', 20, 'L', '0.5')}
            ${field('Dose recommandée','de_D', 2, '%', '0.1')}
          </div>
          <div class="calc-results">
            ${tile('Détergent','de_R','L',true)}
            ${tile('Eau','de_E','L')}
          </div>
        `;
        bindAll(c, ()=>{
          const V=v('de_V'), D=v('de_D')/100;
          c.querySelector('#de_R').innerHTML = fmt(V*D,3)+' <small>L</small>';
          c.querySelector('#de_E').innerHTML = fmt(V*(1-D),2)+' <small>L</small>';
        });
      }
    },

    /* ───────── Sirop ───────── */
    sirop: {
      name:'Sirop — Calcul sucre & eau', ic:'🍯', cs:'CS5', fam:['F2'],
      render(c){
        c.innerHTML = `
          <div class="calc-title">🍯 Sirop</div>
          <div class="formula">Sucre = M × Brix ÷ 100</div>
          <div class="calc-form">
            ${field('Masse de sirop à préparer','si_M', 10, 'kg', '0.1')}
            ${field('°Brix cible','si_B', F('sirop_brix'), '°Bx', '1')}
          </div>
          <div class="calc-results">
            ${tile('Sucre','si_S','kg',true)}
            ${tile('Eau','si_E','kg')}
          </div>
        `;
        bindAll(c, ()=>{
          const M=v('si_M'), B=v('si_B');
          const s = M*B/100;
          c.querySelector('#si_S').innerHTML = fmt(s)+' <small>kg</small>';
          c.querySelector('#si_E').innerHTML = fmt(M-s)+' <small>kg</small>';
        });
      }
    },

    /* ───────── Saumure ───────── */
    saumure: {
      name:'Saumure — Concentration sel', ic:'🧂', cs:'CS5', fam:['F6','F7'],
      render(c){
        c.innerHTML = `
          <div class="calc-title">🧂 Saumure</div>
          <div class="formula">C(%) = Sel ÷ (Sel + Eau) × 100</div>
          <div class="calc-form">
            ${field('Volume d\'eau','sa_E', 10, 'L', '0.1')}
            ${field('Concentration cible','sa_C', 15, '%', '0.5')}
          </div>
          <div class="calc-results">
            ${tile('Sel','sa_S','kg',true)}
            ${tile('Masse totale','sa_T','kg')}
          </div>
          <div class="note">Saumure légère 5–10 % · Conservation 15–20 % · Saturée 26 %</div>
        `;
        bindAll(c, ()=>{
          const E=v('sa_E'), C=v('sa_C')/100;
          const S = C<1 ? E*C/(1-C) : 0;
          c.querySelector('#sa_S').innerHTML = fmt(S,3)+' <small>kg</small>';
          c.querySelector('#sa_T').innerHTML = fmt(E+S,2)+' <small>kg</small>';
        });
      }
    },

    /* ───────── Mélange (farine composite) ───────── */
    melange: {
      name:'Mélange de farines', ic:'🌾', cs:'CS5', fam:['F4','F10'],
      render(c){
        c.innerHTML = `
          <div class="calc-title">🌾 Farine composite — Bilan</div>
          <div class="calc-form">
            ${field('Masse finale visée','me_M', 10, 'kg', '0.1')}
            ${field('% Mil','me_p1', 70, '%', '0.5')}
            ${field('% Soja grillé','me_p2', 20, '%', '0.5')}
            ${field('% Moringa','me_p3', 5, '%', '0.5')}
            ${field('% Sucre / autre','me_p4', 5, '%', '0.5')}
          </div>
          <div class="calc-results">
            ${tile('Mil','me_r1','kg',true)}
            ${tile('Soja','me_r2','kg')}
            ${tile('Moringa','me_r3','kg')}
            ${tile('Autre','me_r4','kg')}
            ${tile('Total %','me_pct','%')}
          </div>
          <div class="note" id="me_note">Somme des pourcentages : doit être égale à 100 %</div>
        `;
        bindAll(c, ()=>{
          const M=v('me_M');
          const p1=v('me_p1'), p2=v('me_p2'), p3=v('me_p3'), p4=v('me_p4');
          const sum = p1+p2+p3+p4;
          c.querySelector('#me_r1').innerHTML = fmt(M*p1/100,3)+' <small>kg</small>';
          c.querySelector('#me_r2').innerHTML = fmt(M*p2/100,3)+' <small>kg</small>';
          c.querySelector('#me_r3').innerHTML = fmt(M*p3/100,3)+' <small>kg</small>';
          c.querySelector('#me_r4').innerHTML = fmt(M*p4/100,3)+' <small>kg</small>';
          c.querySelector('#me_pct').innerHTML = fmt(sum,1)+' <small>%</small>';
          c.querySelector('#me_note').className = (Math.abs(sum-100)<0.5)?'note ok':'note warn';
        });
      }
    },

    /* ───────── Coût de revient ───────── */
    cout: {
      name:'Coût de revient', ic:'💰', cs:'CS7', fam:['F1','F2','F3','F4','F5','F6','F7','F8','F9','F10'],
      render(c, opts){
        opts = opts || {};
        const d = opts.defaults || {mp:15000,en:3000,em:5000,mo:4000,au:2000,q:100,marge:30};
        c.innerHTML = `
          <div class="calc-title">💰 Coût de revient</div>
          <div class="formula">CR_unitaire = (MP + Énergie + Emballage + MO + Autres) ÷ Quantité</div>
          <div class="calc-form">
            ${field('Matières premières','co_mp', d.mp, 'F', '100')}
            ${field('Énergie (gaz, élec)','co_en', d.en, 'F', '100')}
            ${field('Emballage','co_em', d.em, 'F', '100')}
            ${field('Main d\'œuvre','co_mo', d.mo, 'F', '100')}
            ${field('Autres charges','co_au', d.au, 'F', '100')}
            ${field('Quantité produite','co_q', d.q, 'unités', '1')}
            ${field('Marge souhaitée','co_ma', d.marge, '%', '1')}
          </div>
          <div class="calc-results">
            ${tile('Charges totales','co_T','',true)}
            ${tile('Coût unitaire','co_U','')}
            ${tile('Prix de vente','co_P','')}
            ${tile('Marge unitaire','co_M','')}
            ${tile('Bénéfice total','co_B','')}
          </div>
          <div class="note">Monnaie : FCFA. Pense à inclure l'amortissement matériel pour un prix de revient complet.</div>
        `;
        bindAll(c, ()=>{
          const tot = v('co_mp')+v('co_en')+v('co_em')+v('co_mo')+v('co_au');
          const q = v('co_q');
          const cu = q>0 ? tot/q : 0;
          const pv = cu*(1+v('co_ma')/100);
          const mu = pv-cu;
          const ben = mu*q;
          c.querySelector('#co_T').innerHTML = fcfa(tot);
          c.querySelector('#co_U').innerHTML = fcfa(cu);
          c.querySelector('#co_P').innerHTML = fcfa(pv);
          c.querySelector('#co_M').innerHTML = fcfa(mu);
          c.querySelector('#co_B').innerHTML = fcfa(ben);
        });
      }
    },
  };

  // Expose
  window.CALCS = CALCS;
  window.CALC_LIST = Object.entries(CALCS).map(([id, c])=>({ id, ...c }));
})();
