/* ═══════════════════════════════════════════════════════════════════════════
   AGRO-CALC v2 — APPLICATION & ROUTING
   Routes : #/home · #/catalogue · #/fiche/<id> · #/calculateurs · #/calc/<id>
            #/designer · #/innovation · #/ressources · #/historique
   ═══════════════════════════════════════════════════════════════════════════ */

(function(){
  'use strict';
  const $ = (s)=>document.querySelector(s);
  const $$ = (s)=>document.querySelectorAll(s);
  const app = $('#app');

  /* ─── Toast ─── */
  function toast(msg, type){
    const host = $('#toastHost');
    const t = document.createElement('div');
    t.className = 'toast ' + (type||'');
    t.textContent = msg;
    host.appendChild(t);
    setTimeout(()=>{ t.style.opacity='0'; setTimeout(()=>t.remove(),300); }, 2400);
  }
  window.toast = toast;

  /* ─── Get product by id ─── */
  function prodById(id){ return PRODUCTS.find(p=>p.id===id); }
  function familyById(id){ return AGRO.FAMILIES.find(f=>f.id===id); }
  window.prodById = prodById;

  /* ═══ ACCUEIL ═══ */
  const routes = {};

  routes.home = function(){
    const userName = API.getUser();
    const innovCount = PRODUCTS.filter(p=>p.innov).length;
    let html = `
      <section class="hero">
        <div class="hero-eyebrow">ISEP Richard-Toll · Filière TCPAA</div>
        <h1>Agro<em>-Calc</em> v2 · Plateforme pédagogique agroalimentaire</h1>
        <p>Calculateurs, fiches produits, formulations, normes et innovation — pour la transformation et la conservation des produits agricoles et agroalimentaires sénégalais.</p>
        <div class="hero-actions">
          <a class="btn-pri" href="#/catalogue"><i class="bi bi-collection-fill"></i> Catalogue (${PRODUCTS.length} produits)</a>
          <a class="btn-sec" href="#/calculateurs"><i class="bi bi-calculator"></i> Calculateurs</a>
          <a class="btn-sec" href="#/designer"><i class="bi bi-tag-fill"></i> Designer d'étiquettes</a>
        </div>
      </section>

      <div class="catalog-bar" style="margin-top:-4px">
        <i class="bi bi-person-circle" style="font-size:1.4rem;color:var(--br)"></i>
        <input class="form-control" id="homeName" placeholder="Votre nom (apprenant ou binôme) — joint à vos fiches" value="${userName.replace(/"/g,'&quot;')}" style="max-width:340px;">
        <span class="chip" id="netChip">${API.online()?'🟢 En ligne (Google Sheets)':'🟡 Mode local (sans Sheets)'}</span>
      </div>

      <div class="section-title"><i class="bi bi-grid-3x3-gap-fill"></i>10 familles · ${PRODUCTS.length} produits <small>v2</small></div>
      <div class="tiles-grid" id="famGrid"></div>

      <div class="section-title"><i class="bi bi-stars"></i>Accès rapide</div>
      <div class="tiles-grid">
        <a class="tile" href="#/calc/mst">
          <div class="tile-ic">🧪</div><div class="tile-t">Standardisation MST</div>
          <div class="tile-d">Calculer la poudre à ajouter au lait</div><span class="tile-tag">CS4</span></a>
        <a class="tile" href="#/calc/pasteur">
          <div class="tile-ic">🌡️</div><div class="tile-t">Pasteurisation PU</div>
          <div class="tile-d">Valeur pasteurisatrice d'un palier</div><span class="tile-tag">CS4</span></a>
        <a class="tile" href="#/calc/steril">
          <div class="tile-ic">🥫</div><div class="tile-t">Stérilisation F₀</div>
          <div class="tile-d">Conserves stérilisées</div><span class="tile-tag">CS4</span></a>
        <a class="tile" href="#/calc/confiture">
          <div class="tile-ic">🍓</div><div class="tile-t">Confiture</div>
          <div class="tile-d">Sucre, °Brix final, pectine</div><span class="tile-tag">CS5</span></a>
        <a class="tile" href="#/calc/chlore">
          <div class="tile-ic">🧼</div><div class="tile-t">Solution chlorée</div>
          <div class="tile-d">Désinfection des surfaces</div><span class="tile-tag">CS6</span></a>
        <a class="tile" href="#/calc/cout">
          <div class="tile-ic">💰</div><div class="tile-t">Coût de revient</div>
          <div class="tile-d">Prix de revient et marge</div><span class="tile-tag">CS7</span></a>
      </div>

      <div class="section-title"><i class="bi bi-stars"></i>⭐ Innovation et R&D locale</div>
      <p class="section-sub">${innovCount} produits innovants valorisant nos ressources endogènes.</p>
      <div class="tiles-grid" id="innovGrid"></div>
    `;
    app.innerHTML = html;

    const famGrid = $('#famGrid');
    AGRO.FAMILIES.forEach(f=>{
      const count = PRODUCTS.filter(p=>p.fam===f.id).length;
      const a = document.createElement('a');
      a.className = 'tile';
      a.href = '#/catalogue?fam='+f.id;
      a.innerHTML = `
        <div class="tile-ic">${f.ic}</div>
        <div class="tile-t">${f.name}</div>
        <div class="tile-d">${count} produit${count>1?'s':''} · ${f.cs.join(' · ')}</div>
        <span class="tile-tag">${f.id}</span>
      `;
      famGrid.appendChild(a);
    });

    const innovGrid = $('#innovGrid');
    PRODUCTS.filter(p=>p.innov).slice(0,8).forEach(p=>{
      const a = document.createElement('a');
      a.className = 'tile';
      a.href = '#/fiche/'+p.id;
      a.innerHTML = `
        <div class="tile-ic">${p.ic}</div>
        <div class="tile-t">${p.name}</div>
        <div class="tile-d">${p.local}</div>
        <span class="tile-tag">${p.niv}</span>
      `;
      innovGrid.appendChild(a);
    });

    $('#homeName').addEventListener('input', e=>API.setUser(e.target.value.trim()));
  };

  /* ═══ CATALOGUE ═══ */
  routes.catalogue = function(qs){
    qs = qs || {};
    const state = { fam: qs.fam||'', niv: qs.niv||'', cs: qs.cs||'', q: '' };

    app.innerHTML = `
      <h2 class="section-title"><i class="bi bi-collection-fill"></i>Catalogue produits <small>${PRODUCTS.length}</small></h2>
      <p class="section-sub">Tous les produits agroalimentaires couverts par la formation TCPAA, filtrables par famille, niveau ou compétence.</p>

      <div class="catalog-bar">
        <input class="form-control" id="cat_q" placeholder="🔍 Nom, code, matière première..." style="min-width:240px;flex:1;">
        <select class="form-select" id="cat_niv" style="max-width:160px;">
          <option value="">Tous niveaux</option>
          <option value="DiSEP 1">DiSEP 1</option>
          <option value="DiSEP 2">DiSEP 2</option>
        </select>
        <select class="form-select" id="cat_cs" style="max-width:160px;">
          <option value="">Toutes CS</option>
          ${Object.keys(AGRO.CS).map(cs=>`<option value="${cs}">${cs} — ${AGRO.CS[cs]}</option>`).join('')}
        </select>
      </div>

      <div class="chip-row" id="famChips" style="margin-bottom:18px"></div>

      <div id="catResults"></div>
    `;

    const famChips = $('#famChips');
    const allChip = document.createElement('button');
    allChip.className = 'chip' + (state.fam===''?' on':'');
    allChip.textContent = 'Toutes familles';
    allChip.onclick = ()=>{ state.fam=''; refresh(); };
    famChips.appendChild(allChip);
    AGRO.FAMILIES.forEach(f=>{
      const b = document.createElement('button');
      b.className = 'chip'+(state.fam===f.id?' on':'');
      b.innerHTML = `${f.ic} ${f.id}`;
      b.title = f.name;
      b.onclick = ()=>{ state.fam=f.id; refresh(); };
      famChips.appendChild(b);
    });

    function refresh(){
      // Update chips
      [...famChips.children].forEach((c,i)=>{
        const id = i===0 ? '' : AGRO.FAMILIES[i-1].id;
        c.classList.toggle('on', state.fam===id);
      });
      state.niv = $('#cat_niv').value;
      state.cs  = $('#cat_cs').value;
      state.q   = $('#cat_q').value.toLowerCase().trim();
      const list = PRODUCTS.filter(p=>{
        if(state.fam && p.fam!==state.fam) return false;
        if(state.niv && p.niv!==state.niv) return false;
        if(state.cs && !p.cs.includes(state.cs)) return false;
        if(state.q){
          const hay = (p.id+' '+p.name+' '+p.local+' '+p.fam).toLowerCase();
          if(!hay.includes(state.q)) return false;
        }
        return true;
      });

      // Group by family
      const wrap = $('#catResults');
      wrap.innerHTML = '';
      const grouped = {};
      list.forEach(p=>{ (grouped[p.fam]=grouped[p.fam]||[]).push(p); });

      if(list.length===0){
        wrap.innerHTML = `<div class="fiche-panel" style="text-align:center;color:var(--ink-soft)">Aucun produit ne correspond aux filtres.</div>`;
        return;
      }

      AGRO.FAMILIES.forEach(f=>{
        const items = grouped[f.id];
        if(!items) return;
        const strip = document.createElement('div');
        strip.className = 'family-strip';
        strip.innerHTML = `
          <div class="family-strip-ic">${f.ic}</div>
          <div class="family-strip-t">${f.name}</div>
          <div class="family-strip-meta">${items.length} produit${items.length>1?'s':''} · ${f.cs.join(' · ')}</div>
        `;
        wrap.appendChild(strip);

        const grid = document.createElement('div');
        grid.className = 'products-grid';
        items.forEach(p=>{
          const a = document.createElement('a');
          a.className = 'product-card' + (p.innov?' pc-innov':'');
          a.href = '#/fiche/'+p.id;
          a.innerHTML = `
            <div class="pc-ic">${p.ic}</div>
            <div class="pc-body">
              <div class="pc-name">${p.name}</div>
              <div class="pc-meta">
                <span class="pc-code">${p.id}</span>
                <span class="pc-niv">${p.niv}</span>
                <span>${p.local}</span>
                <span>${p.cs.join(' · ')}</span>
              </div>
            </div>
          `;
          grid.appendChild(a);
        });
        wrap.appendChild(grid);
      });
    }

    $('#cat_q').addEventListener('input', refresh);
    $('#cat_niv').addEventListener('change', refresh);
    $('#cat_cs').addEventListener('change', refresh);
    refresh();
  };

  /* ═══ FICHE PRODUIT ═══ */
  routes.fiche = function(qs, id){
    const p = prodById(id);
    if(!p){ app.innerHTML = `<div class="fiche-panel">Produit introuvable.</div>`; return; }
    const fam = familyById(p.fam);
    const fiche = (window.FICHES && FICHES[id]) || null;
    let activeTab = qs.tab || 'identite';
    if(!fiche) activeTab = 'identite';

    function render(){
      const tabsHtml = fiche ? `
        <div class="fiche-tabs">
          <button data-t="identite"    ${activeTab==='identite'?'class="on"':''}><i class="bi bi-tag-fill"></i> Identité</button>
          <button data-t="formulation" ${activeTab==='formulation'?'class="on"':''}><i class="bi bi-list-ol"></i> Formulation</button>
          <button data-t="preparation" ${activeTab==='preparation'?'class="on"':''}><i class="bi bi-clipboard-check"></i> Préparation</button>
          <button data-t="calculs"     ${activeTab==='calculs'?'class="on"':''}><i class="bi bi-calculator"></i> Calculs</button>
          <button data-t="normes"      ${activeTab==='normes'?'class="on"':''}><i class="bi bi-shield-check"></i> Normes</button>
          <button data-t="cout"        ${activeTab==='cout'?'class="on"':''}><i class="bi bi-cash-coin"></i> Coût</button>
        </div>` : '';

      app.innerHTML = `
        <button class="fh-back" onclick="history.back()"><i class="bi bi-arrow-left"></i> Retour au catalogue</button>
        <div class="fiche-head">
          <div class="fh-ic">${p.ic}</div>
          <div class="fh-body">
            <div class="fh-eyebrow">${fam.name}</div>
            <h1 class="fh-name">${p.name}</h1>
            ${p.local && p.local!=='—' ? `<div class="fh-sub">${p.local}</div>` : ''}
            <div class="fh-meta">
              <span class="badge-fam">${p.id}</span>
              <span class="badge-niv">${p.niv}</span>
              ${p.cs.map(c=>`<span class="badge-cs">${c}</span>`).join('')}
              ${p.innov?'<span class="badge-fam" style="background:var(--gold);color:var(--br-dark)">⭐ INNOVATION</span>':''}
            </div>
          </div>
        </div>
        ${tabsHtml}
        <div id="ficheBody"></div>
        <div class="fiche-actions">
          <button class="btn-action gold" id="saveBtn"><i class="bi bi-save"></i> Enregistrer la fiche</button>
          <button class="btn-action" id="pdfBtn"><i class="bi bi-filetype-pdf"></i> Export PDF</button>
          <a class="btn-action alt" href="#/designer?p=${p.id}"><i class="bi bi-tag-fill"></i> Créer l'étiquette</a>
        </div>
      `;

      // Tab switching
      $$('.fiche-tabs button').forEach(b=>{
        b.onclick = ()=>{ activeTab = b.dataset.t; render(); };
      });

      renderTab();
      $('#saveBtn').onclick = ()=>saveFiche(p);
      $('#pdfBtn').onclick = ()=>exportFichePDF(p);
    }

    function renderTab(){
      const body = $('#ficheBody');
      if(!fiche){
        body.innerHTML = `
          <div class="fiche-panel">
            <h2 class="panel-title"><i class="bi bi-info-circle"></i> Fiche en cours de rédaction</h2>
            <p class="panel-sub">Ce produit fait partie du catalogue ISEP-RT mais sa fiche détaillée (formulation, préparation, calculs, normes) n'est pas encore disponible.</p>
            <div class="kv-list">
              <div class="kv"><div class="k">Code produit</div><div class="v">${p.id}</div></div>
              <div class="kv"><div class="k">Famille</div><div class="v">${fam.name}</div></div>
              <div class="kv"><div class="k">Nom local</div><div class="v">${p.local}</div></div>
              <div class="kv"><div class="k">Niveau</div><div class="v">${p.niv}</div></div>
              <div class="kv"><div class="k">Compétences</div><div class="v">${p.cs.map(c=>AGRO.CS[c]).join(', ')}</div></div>
            </div>
            <div class="note">📚 Suggérez à votre enseignant-formateur de compléter cette fiche pour enrichir la plateforme.</div>
            <h3 class="panel-title" style="margin-top:18px"><i class="bi bi-calculator"></i> Calculateurs utiles</h3>
            <div class="tiles-grid">
              ${CALC_LIST.filter(c=>c.fam.length===0 || c.fam.includes(p.fam)).slice(0,6).map(c=>`
                <a class="tile" href="#/calc/${c.id}">
                  <div class="tile-ic">${c.ic}</div>
                  <div class="tile-t">${c.name}</div>
                  <span class="tile-tag">${c.cs}</span>
                </a>
              `).join('')}
            </div>
          </div>
        `;
        return;
      }

      switch(activeTab){
        case 'identite': renderIdentite(body); break;
        case 'formulation': renderFormulation(body); break;
        case 'preparation': renderPreparation(body); break;
        case 'calculs': renderCalculs(body); break;
        case 'normes': renderNormes(body); break;
        case 'cout': renderCout(body); break;
      }
    }

    function renderIdentite(body){
      const i = fiche.identite;
      body.innerHTML = `
        <div class="fiche-panel">
          <h2 class="panel-title"><i class="bi bi-tag-fill"></i> Identité du produit</h2>
          <div class="kv-list">
            <div class="kv"><div class="k">Nom scientifique</div><div class="v">${i.sci||'—'}</div></div>
            <div class="kv"><div class="k">Code produit</div><div class="v">${p.id}</div></div>
            <div class="kv"><div class="k">Famille</div><div class="v">${fam.ic} ${fam.name}</div></div>
            <div class="kv"><div class="k">Nom local / wolof</div><div class="v">${p.local}</div></div>
            <div class="kv"><div class="k">Niveau de formation</div><div class="v">${p.niv}</div></div>
            <div class="kv"><div class="k">Compétences spécifiques</div><div class="v">${p.cs.map(c=>c+' — '+AGRO.CS[c]).join('<br>')}</div></div>
            <div class="kv"><div class="k">Contexte professionnel</div><div class="v">${i.contexte||'—'}</div></div>
            <div class="kv"><div class="k">Débouchés</div><div class="v">${i.debouches||'—'}</div></div>
            <div class="kv"><div class="k">Durée de vie</div><div class="v">${i.duree_vie||'—'}</div></div>
            <div class="kv"><div class="k">Conditionnement</div><div class="v">${i.conditionnement||'—'}</div></div>
            <div class="kv"><div class="k">Matériel requis</div><div class="v">${i.materiel||'—'}</div></div>
            <div class="kv"><div class="k">EPI requis</div><div class="v">${i.epi||'—'}</div></div>
          </div>
        </div>
      `;
    }

    function renderFormulation(body){
      const f = fiche.formulation;
      const baseRef = f.base;

      body.innerHTML = `
        <div class="fiche-panel">
          <h2 class="panel-title"><i class="bi bi-list-ol"></i> Formulation (recette)</h2>
          <p class="panel-sub">Recette pour 1 ${baseRef.unit} de ${baseRef.label.toLowerCase()}. Ajustez la quantité pour calculer un batch.</p>

          <div class="batch-controls">
            <label>Échelle :</label>
            <input type="number" id="batchQty" value="${baseRef.qty}" min="0.1" step="0.1">
            <label>${baseRef.unit} de ${baseRef.label.toLowerCase()}</label>
          </div>

          <table class="formulation-tbl">
            <thead><tr>
              <th>Ingrédient</th>
              <th class="num">Pour 1 ${baseRef.unit}</th>
              <th class="num">Pour <span id="bUnitHd">${baseRef.qty}</span> ${baseRef.unit}</th>
              <th>Note</th>
            </tr></thead>
            <tbody id="formBody"></tbody>
          </table>

          ${f.rendement ? `<div class="note ok" style="margin-top:14px"><strong>Rendement attendu :</strong> ${f.rendement}</div>` : ''}
          ${(f.notes||[]).map(n=>`<div class="note">📌 ${n}</div>`).join('')}
        </div>
      `;

      function fill(){
        const q = parseFloat($('#batchQty').value) || 1;
        $('#bUnitHd').textContent = q;
        $('#formBody').innerHTML = f.ingredients.map(it=>`
          <tr>
            <td>${it.ing}</td>
            <td class="num">${it.qty.toLocaleString('fr-FR',{maximumFractionDigits:4})} ${it.unit}</td>
            <td class="num"><strong>${(it.qty*q).toLocaleString('fr-FR',{maximumFractionDigits:3})} ${it.unit}</strong></td>
            <td>${it.note||''}</td>
          </tr>
        `).join('');
      }
      $('#batchQty').addEventListener('input', fill);
      fill();
    }

    function renderPreparation(body){
      body.innerHTML = `
        <div class="fiche-panel">
          <h2 class="panel-title"><i class="bi bi-clipboard-check"></i> Préparation — Étape par étape</h2>
          <p class="panel-sub">Procédure complète avec points critiques (CCP) signalés.</p>
          <div class="step-list">
            ${fiche.preparation.map(step=>`
              <div class="step ${step.ccp?'ccp':''}">
                <h4>${step.t}</h4>
                <ul>${step.items.map(it=>`<li>${it}</li>`).join('')}</ul>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function renderCalculs(body){
      const calcIds = fiche.calculs || [];
      body.innerHTML = `
        <div class="fiche-panel">
          <h2 class="panel-title"><i class="bi bi-calculator"></i> Calculs techniques associés</h2>
          <p class="panel-sub">Calculateurs spécifiques au procédé de ce produit.</p>
          <div id="calcsHost"></div>
        </div>
      `;
      const host = $('#calcsHost');
      calcIds.forEach(cid=>{
        if(!CALCS[cid]) return;
        const card = document.createElement('div');
        card.className = 'calc-card';
        host.appendChild(card);
        CALCS[cid].render(card);
      });
    }

    function renderNormes(body){
      const n = fiche.normes;
      body.innerHTML = `
        <div class="fiche-panel">
          <h2 class="panel-title"><i class="bi bi-shield-check"></i> Normes et qualité</h2>

          <h3 style="font-family:var(--ff-display);font-size:1rem;margin:14px 0 8px;color:var(--br-dark)">📚 Références normatives</h3>
          <div class="norm-block">
            ${(n.refs||[]).map(r=>`<div class="norm-item"><h5>${r.code}</h5><p>${r.obj}</p></div>`).join('')}
          </div>

          <h3 style="font-family:var(--ff-display);font-size:1rem;margin:18px 0 8px;color:var(--br-dark)">🧫 Critères microbiologiques</h3>
          <table class="criteria-tbl">
            <thead><tr><th>Critère</th><th>Limite</th></tr></thead>
            <tbody>
              ${(n.microbio||[]).map(c=>`<tr><td>${c.c}</td><td><strong>${c.l}</strong></td></tr>`).join('')}
            </tbody>
          </table>

          <h3 style="font-family:var(--ff-display);font-size:1rem;margin:18px 0 8px;color:var(--br-dark)">📐 Critères physico-chimiques</h3>
          <table class="criteria-tbl">
            <thead><tr><th>Paramètre</th><th>Valeur cible</th></tr></thead>
            <tbody>
              ${(n.physchim||[]).map(c=>`<tr><td>${c.c}</td><td><strong>${c.l}</strong></td></tr>`).join('')}
            </tbody>
          </table>

          <h3 style="font-family:var(--ff-display);font-size:1rem;margin:18px 0 8px;color:var(--br-dark)">⚠️ Points critiques (HACCP)</h3>
          ${(n.ccp||[]).map(ccp=>`<div class="note warn">🛑 ${ccp}</div>`).join('')}
        </div>
      `;
    }

    function renderCout(body){
      body.innerHTML = `
        <div class="fiche-panel">
          <h2 class="panel-title"><i class="bi bi-cash-coin"></i> Coût de revient indicatif</h2>
          <p class="panel-sub">Estimation modifiable selon vos prix réels et votre échelle de production.</p>
          <div id="coutHost"></div>
        </div>
      `;
      const host = $('#coutHost');
      const card = document.createElement('div');
      card.className = 'calc-card';
      host.appendChild(card);
      CALCS.cout.render(card, { defaults: fiche.cout });
    }

    render();
  };

  /* ═══ CALCULATEURS ═══ */
  routes.calculateurs = function(){
    const grouped = {};
    CALC_LIST.forEach(c=>{ (grouped[c.cs]=grouped[c.cs]||[]).push(c); });

    let html = `
      <h2 class="section-title"><i class="bi bi-calculator"></i> Calculateurs techniques</h2>
      <p class="section-sub">${CALC_LIST.length} calculateurs regroupés par Compétence Spécifique (CS).</p>
    `;
    Object.keys(grouped).sort().forEach(cs=>{
      html += `<div class="section-title" style="font-size:1.1rem"><small>${cs}</small> ${AGRO.CS[cs]||''}</div>`;
      html += `<div class="tiles-grid">`;
      grouped[cs].forEach(c=>{
        html += `
          <a class="tile" href="#/calc/${c.id}">
            <div class="tile-ic">${c.ic}</div>
            <div class="tile-t">${c.name}</div>
            <span class="tile-tag">${c.cs}</span>
          </a>
        `;
      });
      html += `</div>`;
    });
    app.innerHTML = html;
  };

  routes.calc = function(qs, id){
    const c = CALCS[id];
    if(!c){ app.innerHTML = `<div class="fiche-panel">Calculateur introuvable.</div>`; return; }
    app.innerHTML = `
      <button class="fh-back" onclick="location.hash='#/calculateurs'"><i class="bi bi-arrow-left"></i> Tous les calculateurs</button>
      <div class="fiche-panel">
        <div id="calcHost"></div>
      </div>
      <div class="fiche-actions">
        <button class="btn-action gold" id="saveBtn"><i class="bi bi-save"></i> Enregistrer ce calcul</button>
        <button class="btn-action" id="pdfBtn"><i class="bi bi-filetype-pdf"></i> Export PDF</button>
      </div>
    `;
    const host = $('#calcHost');
    const card = document.createElement('div');
    card.className = 'calc-card';
    card.style.borderStyle = 'solid';
    host.appendChild(card);
    c.render(card);

    $('#saveBtn').onclick = ()=>{
      const snap = snapshotCalc(card, c.name);
      API.enregistrerFiche({
        date: new Date().toISOString(),
        etudiant: API.getUser(),
        module: c.name, cle: id,
        donnees: JSON.stringify(snap.donnees),
        resultats: JSON.stringify(snap.resultats),
      });
      toast('Calcul enregistré ✅', 'ok');
    };
    $('#pdfBtn').onclick = ()=>exportCalcPDF(card, c.name);
  };

  /* ═══ INNOVATION ═══ */
  routes.innovation = function(){
    app.innerHTML = `
      <h2 class="section-title"><i class="bi bi-stars"></i> Recherche & Innovation</h2>
      <p class="section-sub">Valorisation des ressources locales et innovation produit.</p>

      <div class="innov-card">
        <h3><i class="bi bi-lightbulb-fill" style="color:var(--gold)"></i> Générateur de fiche innovante</h3>
        <p>Renseignez vos matières premières disponibles et le type de produit visé : la plateforme suggère une formulation préliminaire et les calculs associés.</p>
        <div class="catalog-bar" style="background:transparent;border:none;padding:0;box-shadow:none">
          <input class="form-control" id="innov_mp" placeholder="Matières premières (ex. Bissap, Moringa, Mil)">
          <select class="form-select" id="innov_type" style="max-width:200px">
            <option>Boisson</option><option>Confiture</option><option>Poudre</option>
            <option>Snack / biscuit</option><option>Fermenté</option><option>Conserve</option>
          </select>
          <button class="btn-action gold" style="flex:0 0 auto;min-width:140px" onclick="document.getElementById('innovHint').scrollIntoView({behavior:'smooth'})">Générer</button>
        </div>
        <div class="note info" id="innovHint" style="margin-top:14px">💡 Cette fonctionnalité sera enrichie dans une prochaine itération. En attendant, partez d'un produit existant comme base et adaptez sa formulation.</div>
      </div>

      <div class="section-title"><i class="bi bi-grid-3x3-gap-fill"></i> Catalogue R&D — ${PRODUCTS.filter(p=>p.innov).length} produits innovants</div>
      <div class="products-grid" id="innovList"></div>
    `;
    const list = $('#innovList');
    PRODUCTS.filter(p=>p.innov).forEach(p=>{
      const a = document.createElement('a');
      a.className = 'product-card pc-innov';
      a.href = '#/fiche/'+p.id;
      a.innerHTML = `
        <div class="pc-ic">${p.ic}</div>
        <div class="pc-body">
          <div class="pc-name">${p.name}</div>
          <div class="pc-meta">
            <span class="pc-code">${p.id}</span>
            <span class="pc-niv">${p.niv}</span>
            <span>${p.cs.join(' · ')}</span>
          </div>
        </div>
      `;
      list.appendChild(a);
    });
  };

  /* ═══ RESSOURCES ═══ */
  routes.ressources = function(){
    app.innerHTML = `
      <h2 class="section-title"><i class="bi bi-book-fill"></i> Ressources pédagogiques</h2>
      <p class="section-sub">Glossaire technique, matières premières, normes et référentiels.</p>

      <h3 class="section-title" style="font-size:1.1rem"><i class="bi bi-tree-fill"></i> Matières premières locales</h3>
      <div class="products-grid" id="mpGrid"></div>

      <h3 class="section-title" style="font-size:1.1rem"><i class="bi bi-journal-text"></i> Glossaire technique</h3>
      <div class="fiche-panel">
        <table class="criteria-tbl">
          <thead><tr><th style="width:90px">Abréviation</th><th>Signification</th><th>Définition</th></tr></thead>
          <tbody>
            ${GLOSSAIRE.map(g=>`<tr><td><strong>${g.abbr}</strong></td><td>${g.long}</td><td style="font-size:.82rem;color:var(--ink-soft)">${g.def}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>

      <h3 class="section-title" style="font-size:1.1rem"><i class="bi bi-shield-check"></i> Référentiels réglementaires</h3>
      <div class="fiche-panel">
        <div class="norm-block">
          <div class="norm-item"><h5>Codex Alimentarius CAC/RCP 1-1969</h5><p>HACCP — Système d'analyse des dangers et points critiques pour leur maîtrise</p></div>
          <div class="norm-item"><h5>Codex CXG 21-1997</h5><p>Principes généraux d'hygiène alimentaire</p></div>
          <div class="norm-item"><h5>ISO 22000:2018</h5><p>Systèmes de management de la sécurité des aliments</p></div>
          <div class="norm-item"><h5>NS 06-001</h5><p>Étiquetage des denrées alimentaires — Sénégal</p></div>
          <div class="norm-item"><h5>NS 03-001</h5><p>Lait et produits laitiers — Sénégal</p></div>
          <div class="norm-item"><h5>Décret 68-507</h5><p>Contrôle sanitaire des denrées alimentaires (Sénégal)</p></div>
          <div class="norm-item"><h5>CEDEAO C/REG.25/11/08</h5><p>Sécurité alimentaire régionale</p></div>
        </div>
      </div>
    `;

    const mp = $('#mpGrid');
    MAT_PREMIERES.forEach(m=>{
      const card = document.createElement('div');
      card.className = 'product-card';
      card.style.cursor = 'default';
      card.innerHTML = `
        <div class="pc-ic">${m.ic}</div>
        <div class="pc-body">
          <div class="pc-name">${m.name}</div>
          <div style="font-size:.74rem;color:var(--gold);font-style:italic;margin:2px 0">${m.sci}</div>
          <div class="pc-meta"><span>${m.partie}</span></div>
          <div style="font-size:.78rem;color:var(--ink-soft);margin-top:4px">${m.val}</div>
        </div>
      `;
      mp.appendChild(card);
    });
  };

  /* ═══ DESIGNER (handled by designer.js) ═══ */
  routes.designer = function(qs){
    if(window.DESIGNER) window.DESIGNER.mount(app, qs);
    else app.innerHTML = `<div class="fiche-panel">Designer non chargé.</div>`;
  };

  /* ═══ HISTORIQUE ═══ */
  routes.historique = async function(){
    app.innerHTML = `<div class="fiche-panel"><h2 class="panel-title"><i class="bi bi-clock-history"></i> Historique</h2><p class="panel-sub">Chargement…</p></div>`;
    const list = await API.getHistorique();
    if(!list || list.length===0){
      app.innerHTML = `<div class="fiche-panel"><h2 class="panel-title"><i class="bi bi-clock-history"></i> Historique</h2><div class="note">Aucune fiche enregistrée pour le moment.</div></div>`;
      return;
    }
    app.innerHTML = `
      <h2 class="section-title"><i class="bi bi-clock-history"></i> Historique (${list.length})</h2>
      <p class="section-sub">Vos fiches enregistrées — locales et synchronisées avec Google Sheets si configuré.</p>
      <div id="histList"></div>
    `;
    const host = $('#histList');
    list.forEach(r=>{
      const d = new Date(r.date);
      let res = '';
      try { const o = JSON.parse(r.resultats); res = Object.entries(o).slice(0,3).map(([k,val])=>k+' : '+val).join(' · '); } catch(e){}
      const card = document.createElement('div');
      card.className = 'product-card';
      card.style.cursor = 'default';
      card.innerHTML = `
        <div class="pc-ic">📄</div>
        <div class="pc-body">
          <div class="pc-name">${r.module||r.cle}${r.etudiant?' — '+r.etudiant:''}</div>
          <div class="pc-meta"><span>${isNaN(d)?r.date:d.toLocaleString('fr-FR')}</span></div>
          <div style="font-size:.8rem;color:var(--ink-soft);margin-top:4px">${res||'—'}</div>
        </div>
      `;
      host.appendChild(card);
    });
  };

  /* ═══ PERSISTANCE ═══ */
  function snapshotFiche(p){
    return {
      module: p.name, cle: p.id,
      donnees: { produit: p.id, nom: p.name, famille: p.fam, niveau: p.niv },
      resultats: { ouvert: 'fiche complète consultée' },
    };
  }
  function snapshotCalc(container, name){
    const donnees = {}, resultats = {};
    container.querySelectorAll('.calc-row').forEach(row=>{
      const lab = row.querySelector('label')?.textContent.trim();
      const inp = row.querySelector('input,select');
      if(lab && inp) donnees[lab] = inp.value;
    });
    container.querySelectorAll('.calc-tile').forEach(t=>{
      const k = t.querySelector('.ct-k')?.textContent.trim();
      const v = t.querySelector('.ct-v')?.textContent.trim();
      if(k) resultats[k] = v;
    });
    return { donnees, resultats };
  }
  async function saveFiche(p){
    const snap = snapshotFiche(p);
    await API.enregistrerFiche({
      date: new Date().toISOString(),
      etudiant: API.getUser(),
      module: snap.module, cle: snap.cle,
      donnees: JSON.stringify(snap.donnees),
      resultats: JSON.stringify(snap.resultats),
    });
    toast('Fiche enregistrée ✅', 'ok');
  }

  /* ═══ EXPORT PDF ═══ */
  function exportFichePDF(p){
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({unit:'mm', format:'a4'});
    const fam = familyById(p.fam);
    const fiche = (window.FICHES && FICHES[p.id]) || null;

    // Header band
    doc.setFillColor(90,58,34); doc.rect(0,0,210,32,'F');
    doc.setTextColor(201,160,99); doc.setFontSize(9);
    doc.text('ISEP RICHARD-TOLL · FILIÈRE TCPAA', 14, 12);
    doc.setTextColor(255,255,255); doc.setFontSize(18);
    doc.text(p.name, 14, 22);
    doc.setFontSize(9); doc.setTextColor(229,207,166);
    doc.text(fam.name + ' · ' + p.id + ' · ' + p.niv, 14, 28);

    let y = 44;
    doc.setTextColor(28,26,14); doc.setFontSize(10);
    const user = API.getUser();
    if(user){ doc.text('Étudiant : '+user, 14, y); y+=6; }
    doc.text('Date : '+new Date().toLocaleString('fr-FR'), 14, y); y+=10;

    function section(title){
      if(y>270){ doc.addPage(); y=20; }
      doc.setFontSize(12); doc.setTextColor(61,40,20);
      doc.text(title, 14, y); y+=2;
      doc.setDrawColor(201,160,99); doc.setLineWidth(.6);
      doc.line(14, y, 196, y); y+=6;
      doc.setFontSize(9.5); doc.setTextColor(28,26,14);
    }
    function row(k, v){
      if(y>280){ doc.addPage(); y=20; }
      doc.setFont('helvetica','bold'); doc.text(String(k), 16, y);
      doc.setFont('helvetica','normal');
      const lines = doc.splitTextToSize(String(v||'—'), 110);
      doc.text(lines, 196, y, {align:'right'});
      y += Math.max(6, lines.length*5);
    }

    if(fiche){
      section('Identité');
      const i = fiche.identite;
      row('Nom scientifique', i.sci);
      row('Famille', fam.name);
      row('Nom local', p.local);
      row('Niveau', p.niv);
      row('Contexte', i.contexte);
      row('Débouchés', i.debouches);
      row('Durée de vie', i.duree_vie);
      row('Conditionnement', i.conditionnement);
      y+=4;

      section('Formulation (pour 1 '+fiche.formulation.base.unit+')');
      fiche.formulation.ingredients.forEach(it=>{
        row(it.ing, it.qty+' '+it.unit+(it.note?' · '+it.note:''));
      });
      if(fiche.formulation.rendement) row('Rendement', fiche.formulation.rendement);
      y+=4;

      section('Préparation');
      fiche.preparation.forEach((step,idx)=>{
        if(y>275){ doc.addPage(); y=20; }
        doc.setFont('helvetica','bold');
        doc.text((idx+1)+'. '+step.t+(step.ccp?'  [CCP]':''), 14, y); y+=5;
        doc.setFont('helvetica','normal'); doc.setFontSize(9);
        step.items.forEach(it=>{
          const lines = doc.splitTextToSize('• '+it.replace(/<[^>]+>/g,''), 180);
          if(y+lines.length*4.5>280){ doc.addPage(); y=20; }
          doc.text(lines, 18, y); y += lines.length*4.5;
        });
        y+=3; doc.setFontSize(9.5);
      });

      section('Normes et critères');
      (fiche.normes.refs||[]).forEach(r=> row(r.code, r.obj));
      y+=2;
      doc.setFont('helvetica','bold'); doc.text('Critères physico-chimiques :', 14, y); y+=5;
      doc.setFont('helvetica','normal');
      (fiche.normes.physchim||[]).forEach(c=> row(c.c, c.l));

    } else {
      section('Identité');
      row('Code', p.id);
      row('Nom', p.name);
      row('Famille', fam.name);
      row('Nom local', p.local);
      row('Niveau', p.niv);
      row('Compétences', p.cs.join(', '));
      doc.text('Fiche détaillée en cours de rédaction.', 14, y+10);
    }

    doc.setFontSize(8); doc.setTextColor(140,140,140);
    doc.text('Agro-Calc v2 · ISEP Richard-Toll · TCPAA', 14, 290);

    doc.save('fiche_'+p.id+'_'+(API.getUser()||'agrocalc').replace(/\s+/g,'_')+'.pdf');
  }

  function exportCalcPDF(card, name){
    const snap = snapshotCalc(card, name);
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({unit:'mm', format:'a4'});
    doc.setFillColor(90,58,34); doc.rect(0,0,210,30,'F');
    doc.setTextColor(201,160,99); doc.setFontSize(9);
    doc.text('ISEP RICHARD-TOLL · AGRO-CALC v2', 14, 12);
    doc.setTextColor(255,255,255); doc.setFontSize(16);
    doc.text(name, 14, 22);
    let y = 44; doc.setTextColor(28,26,14); doc.setFontSize(10);
    const user = API.getUser();
    if(user){ doc.text('Étudiant : '+user, 14, y); y+=6; }
    doc.text('Date : '+new Date().toLocaleString('fr-FR'), 14, y); y+=10;
    function section(t){doc.setFontSize(12);doc.setTextColor(61,40,20);doc.text(t,14,y);y+=2;doc.setDrawColor(201,160,99);doc.line(14,y,196,y);y+=6;doc.setFontSize(10);doc.setTextColor(28,26,14);}
    section('Données saisies');
    Object.entries(snap.donnees).forEach(([k,v])=>{doc.setFont('helvetica','normal');doc.text(k,16,y);doc.text(String(v),196,y,{align:'right'});y+=6;});
    y+=4; section('Résultats');
    Object.entries(snap.resultats).forEach(([k,v])=>{doc.setFont('helvetica','bold');doc.text(k,16,y);doc.text(String(v),196,y,{align:'right'});y+=6;});
    doc.setFontSize(8); doc.setTextColor(140,140,140);
    doc.text('Agro-Calc v2 · ISEP-RT · TCPAA', 14, 290);
    doc.save('calcul_'+name.toLowerCase().replace(/\s+/g,'_')+'.pdf');
  }

  /* ═══ ROUTER ═══ */
  function parseHash(){
    const h = location.hash.replace(/^#\//,'') || 'home';
    const [path, qs] = h.split('?');
    const parts = path.split('/');
    const route = parts[0];
    const arg = parts[1];
    const params = {};
    if(qs){ qs.split('&').forEach(kv=>{ const [k,v] = kv.split('='); params[k]=decodeURIComponent(v||''); }); }
    return { route, arg, params };
  }
  function navigate(){
    const { route, arg, params } = parseHash();
    const fn = routes[route] || routes.home;
    try { fn(params, arg); } catch(e){ console.error(e); toast('Erreur : '+e.message, 'err'); }
    // Update nav highlight
    $$('.mainnav a').forEach(a=>{
      const nav = a.dataset.nav;
      a.classList.toggle('on', nav === route);
    });
    // Close mobile menu
    $('.mainnav')?.classList.remove('open');
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange', navigate);

  /* ═══ SEARCH ═══ */
  function buildSearchIndex(){
    const idx = [];
    PRODUCTS.forEach(p=>idx.push({ type:'produit', id:p.id, name:p.name, sub:p.local, ic:p.ic, route:'#/fiche/'+p.id, tag:p.id }));
    CALC_LIST.forEach(c=>idx.push({ type:'calcul', id:c.id, name:c.name, sub:c.cs+' — Calculateur', ic:c.ic, route:'#/calc/'+c.id, tag:'CALC' }));
    MAT_PREMIERES.forEach(m=>idx.push({ type:'matiere', id:m.name, name:m.name, sub:m.sci, ic:m.ic, route:'#/ressources', tag:'MP' }));
    AGRO.FAMILIES.forEach(f=>idx.push({ type:'famille', id:f.id, name:f.name, sub:f.id+' · '+f.cs.join(' · '), ic:f.ic, route:'#/catalogue?fam='+f.id, tag:'FAMILLE' }));
    return idx;
  }
  let searchIdx = [];
  let searchFocus = 0;
  function openSearch(){
    if(!searchIdx.length) searchIdx = buildSearchIndex();
    $('#searchOverlay').classList.add('show');
    setTimeout(()=>$('#searchInput').focus(), 50);
    runSearch('');
  }
  function closeSearch(){
    $('#searchOverlay').classList.remove('show');
    $('#searchInput').value = '';
  }
  function runSearch(q){
    q = q.toLowerCase().trim();
    const host = $('#searchResults');
    let list = searchIdx;
    if(q){
      list = searchIdx.filter(it=>(it.name+' '+it.sub+' '+it.id).toLowerCase().includes(q));
    }
    list = list.slice(0, 20);
    if(!list.length){
      host.innerHTML = `<div class="search-empty">Aucun résultat pour « ${q} ».</div>`;
      return;
    }
    host.innerHTML = list.map((it,i)=>`
      <div class="search-result ${i===0?'focus':''}" data-route="${it.route}">
        <div class="sr-ic">${it.ic}</div>
        <div class="sr-body">
          <div class="sr-t">${it.name}</div>
          <div class="sr-s">${it.sub||''}</div>
        </div>
        <span class="sr-tag">${it.tag}</span>
      </div>
    `).join('');
    searchFocus = 0;
    host.querySelectorAll('.search-result').forEach(el=>{
      el.onclick = ()=>{ location.hash = el.dataset.route; closeSearch(); };
    });
  }
  $('#searchBtn').onclick = openSearch;
  $('#searchClose').onclick = closeSearch;
  $('#searchOverlay').addEventListener('click', e=>{ if(e.target===$('#searchOverlay')) closeSearch(); });
  $('#searchInput').addEventListener('input', e=>runSearch(e.target.value));
  $('#searchInput').addEventListener('keydown', e=>{
    const results = $$('.search-result');
    if(e.key==='Escape'){ closeSearch(); }
    else if(e.key==='Enter' && results[searchFocus]){ location.hash = results[searchFocus].dataset.route; closeSearch(); }
    else if(e.key==='ArrowDown'){ e.preventDefault(); searchFocus = Math.min(searchFocus+1, results.length-1); updateFocus(); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); searchFocus = Math.max(searchFocus-1, 0); updateFocus(); }
  });
  function updateFocus(){
    $$('.search-result').forEach((el,i)=>el.classList.toggle('focus', i===searchFocus));
    const focused = $('.search-result.focus');
    if(focused) focused.scrollIntoView({block:'nearest'});
  }
  document.addEventListener('keydown', e=>{
    if((e.ctrlKey||e.metaKey) && e.key==='k'){ e.preventDefault(); openSearch(); }
  });

  /* ═══ MOBILE MENU ═══ */
  $('#menuBtn')?.addEventListener('click', ()=>{
    $('.mainnav').classList.toggle('open');
  });

  /* ═══ NET STATUS ═══ */
  function updateNet(){
    const pill = $('#netStatus');
    if(API.online()){ pill.className='net-pill'; pill.textContent='🟢 En ligne'; }
    else { pill.className='net-pill off'; pill.textContent='🟡 Mode local'; }
  }

  /* ═══ INIT ═══ */
  async function init(){
    updateNet();
    await API.getFormules();
    navigate();
  }
  init();
})();
