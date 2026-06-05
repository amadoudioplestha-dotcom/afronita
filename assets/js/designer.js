/* ═══════════════════════════════════════════════════════════════════════════
   AGRO-CALC v2 — DESIGNER D'ÉTIQUETTES PROFESSIONNEL
   100% personnalisable · multi-formats · multi-templates · export PDF/PNG HD
   Basé sur Fabric.js v5
   ═══════════════════════════════════════════════════════════════════════════ */

(function(){
  'use strict';

  const FORMATS = {
    'r90x60':         { w:450, h:300, mm:[90,60],   name:'Rectangle 90×60 mm' },
    'r120x80':        { w:540, h:360, mm:[120,80],  name:'Rectangle 120×80 mm' },
    'r100x70':        { w:500, h:350, mm:[100,70],  name:'Rectangle 100×70 mm' },
    'c80':            { w:360, h:360, mm:[80,80],   name:'Carré 80×80 mm' },
    'c60':            { w:300, h:300, mm:[60,60],   name:'Carré 60×60 mm' },
    'ronde70':        { w:350, h:350, mm:[70,70],   name:'Ronde Ø70 mm' },
    'ovale90x55':     { w:450, h:275, mm:[90,55],   name:'Ovale 90×55 mm' },
    'tour200x80':     { w:600, h:240, mm:[200,80],  name:'Tour bouteille 200×80' },
    'sachet100x150':  { w:400, h:600, mm:[100,150], name:'Sachet 100×150 mm' },
  };

  const PALETTE = [
    '#5A3A22','#C9A063','#F5EFE6','#2C1A0E','#8B5E3C','#D4A574',
    '#FFFFFF','#F5F5F5','#888888','#111111',
    '#C0392B','#E74C3C','#E67E22','#F39C12','#F1C40F','#27AE60','#2ECC71',
    '#1ABC9C','#2980B9','#3498DB','#8E44AD','#9B59B6','#922B21','#196F3D',
    '#1A5276','#FAD7A0','#D5E8D4','#D6EAF8','#F5CBA7','#A9DFBF',
  ];

  const BG_COLORS = ['#FFFFFF','#F5EFE6','#FEF9EC','#EDF7F0','#FDF2F2','#FBF5EC','#FFFDE7','#F5F0E8','#FBF3E3','#F8FDFF','#3D2814','#1A5276','#196F3D','#922B21'];

  const STICKERS = ['🌿 Naturel','✅ Certifié','🕌 Halal','🇸🇳 Sénégal','🏆 Qualité','⭐ Premium','🌱 Bio','♻️ Recyclable','❄️ Frais','⚠️ Allergènes','🌾 Sans gluten','💯 Pur','🎖️ Artisanal','🌞 Séché soleil','💧 Sans additifs'];

  const FONTS = ['Fraunces','Plus Jakarta Sans','Dancing Script','Georgia','Verdana','Courier New','Impact','Arial'];

  const COMPLIANCE = [
    { id:'den', l:'Dénomination de vente', req:true },
    { id:'ing', l:'Liste des ingrédients (ordre décroissant)', req:true },
    { id:'qnt', l:'Quantité nette (g / mL / L)', req:true },
    { id:'dlc', l:'Date limite (DLC ou DLUO) — JJ/MM/AAAA', req:true },
    { id:'con', l:'Conditions de conservation', req:true },
    { id:'fab', l:'Coordonnées du fabricant', req:true },
    { id:'ori', l:'Pays d\'origine', req:true },
    { id:'lot', l:'Numéro de lot', req:true },
    { id:'nut', l:'Valeurs nutritionnelles', req:false },
    { id:'hal', l:'Mention Halal / certifications', req:false },
    { id:'bar', l:'Code-barres / QR Code', req:false },
    { id:'log', l:'Logo / Marque', req:false },
  ];

  /* ─── Templates ─── */
  const TEMPLATES = {
    yaourt: { fmt:'r90x60', fam:'F1', ic:'🥛', name:'Yaourt nature', build:tpl_yaourt },
    bissap: { fmt:'r120x80', fam:'F2', ic:'🌺', name:'Jus de Bissap', build:tpl_bissap },
    bouye:  { fmt:'r120x80', fam:'F2', ic:'🌳', name:'Jus de Bouye',  build:tpl_bouye },
    'conf-mangue':{ fmt:'c80', fam:'F3', ic:'🥭', name:'Confiture mangue', build:tpl_confMangue },
    'lait-caille':{ fmt:'r90x60', fam:'F1', ic:'🍶', name:'Lait caillé', build:tpl_laitCaille },
    arachide: { fmt:'c80', fam:'F5', ic:'🥜', name:'Beurre d\'arachide', build:tpl_arachide },
    baobab:   { fmt:'r90x60', fam:'F8', ic:'🌳', name:'Poudre de baobab', build:tpl_baobab },
    moringa:  { fmt:'r90x60', fam:'F8', ic:'🌿', name:'Poudre de moringa', build:tpl_moringa },
    tomate:   { fmt:'r90x60', fam:'F7', ic:'🍅', name:'Sauce tomate',    build:tpl_tomate },
    innov:    { fmt:'r90x60', fam:'F10', ic:'⭐', name:'Produit innovant', build:tpl_innov },
  };

  /* ─── State ─── */
  let cv, curFmt='r90x60', zoom=1;
  const hist=[]; let hi=-1; let _saving=false;
  const MAX_HIST = 30;

  /* ═══ MOUNT ═══ */
  function mount(container, qs){
    qs = qs || {};
    const productId = qs.p;
    const productName = productId ? (window.prodById?.(productId)?.name || '') : '';

    container.innerHTML = `
      <div class="designer-shell">
        <div style="background:var(--br-dark);color:var(--cream);padding:14px 18px;display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <div style="flex:1;min-width:200px;">
            <div style="font-family:var(--ff-display);font-size:1.2rem;font-weight:700;color:var(--gold);">🏷️ Designer d'étiquettes Pro</div>
            <div style="font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:rgba(245,239,230,.5);margin-top:2px;">${productName?'Produit : '+productName:'100% personnalisable · multi-formats'}</div>
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <button class="icon-btn" style="background:rgba(255,255,255,.1);color:#ddd;border:1px solid rgba(255,255,255,.2);" onclick="DESIGNER.zoom(-1)" title="Dézoomer">−</button>
            <span id="zoomLbl" style="font-size:.78rem;color:rgba(255,255,255,.7);min-width:40px;text-align:center;">100%</span>
            <button class="icon-btn" style="background:rgba(255,255,255,.1);color:#ddd;border:1px solid rgba(255,255,255,.2);" onclick="DESIGNER.zoom(1)" title="Zoomer">+</button>
            <button class="icon-btn" style="background:rgba(255,255,255,.1);color:#ddd;border:1px solid rgba(255,255,255,.2);font-size:.72rem;width:auto;padding:0 9px;" onclick="DESIGNER.fitZoom()">Ajuster</button>
            <div style="width:1px;height:24px;background:rgba(255,255,255,.2);margin:0 6px;"></div>
            <button class="icon-btn" style="background:rgba(255,255,255,.1);color:#ddd;border:1px solid rgba(255,255,255,.2);" id="undoBtn" onclick="DESIGNER.undo()" title="Annuler"><i class="bi bi-arrow-counterclockwise"></i></button>
            <button class="icon-btn" style="background:rgba(255,255,255,.1);color:#ddd;border:1px solid rgba(255,255,255,.2);" id="redoBtn" onclick="DESIGNER.redo()" title="Rétablir"><i class="bi bi-arrow-clockwise"></i></button>
            <div style="width:1px;height:24px;background:rgba(255,255,255,.2);margin:0 6px;"></div>
            <select class="form-select" id="fmtSel" style="background:#1A0E06;color:#eee;border-color:var(--gold);border-radius:8px;padding:5px 10px;font-size:.82rem;font-weight:600;width:auto;">
              ${Object.entries(FORMATS).map(([k,v])=>`<option value="${k}" ${k===curFmt?'selected':''}>${v.name}</option>`).join('')}
            </select>
            <button class="btn-pri" onclick="DESIGNER.exportPDF()" style="padding:7px 13px;font-size:.8rem;background:var(--red);color:#fff;"><i class="bi bi-filetype-pdf"></i> PDF</button>
            <button class="btn-pri" onclick="DESIGNER.exportPNG()" style="padding:7px 13px;font-size:.8rem;"><i class="bi bi-file-earmark-image"></i> PNG HD</button>
          </div>
        </div>

        <div class="designer-grid">

          <!-- LEFT SIDEBAR -->
          <div class="dz-side">
            <div class="dz-tabs">
              <button class="dz-tab on" onclick="DESIGNER.lTab(0,event)">📦 Modèles</button>
              <button class="dz-tab" onclick="DESIGNER.lTab(1,event)">➕ Ajouter</button>
              <button class="dz-tab" onclick="DESIGNER.lTab(2,event)">🎨 Fond</button>
            </div>

            <div id="lp0">
              <div class="dz-section-h">Modèles prêts</div>
              ${Object.entries(TEMPLATES).map(([k,t])=>`
                <div class="dz-tpl" data-tpl="${k}" onclick="DESIGNER.loadTpl('${k}')">
                  <em>${t.ic}</em>
                  <div><div class="dz-tn">${t.name}</div><div class="dz-tf">${t.fam} · ${FORMATS[t.fmt].name}</div></div>
                </div>
              `).join('')}
              <button class="dz-tool full" style="margin-top:8px;" onclick="DESIGNER.blank()"><i class="bi bi-square"></i> Étiquette vierge</button>
            </div>

            <div id="lp1" style="display:none">
              <div class="dz-section">
                <div class="dz-section-h"><i class="bi bi-cursor-text"></i> Texte & formes</div>
                <div class="dz-tool-grid">
                  <button class="dz-tool" onclick="DESIGNER.addTxt()"><i class="bi bi-type"></i>Texte</button>
                  <button class="dz-tool" onclick="DESIGNER.addTxtH()"><i class="bi bi-type-h1"></i>Titre</button>
                  <button class="dz-tool" onclick="DESIGNER.addShape('rect')"><i class="bi bi-square"></i>Rectangle</button>
                  <button class="dz-tool" onclick="DESIGNER.addShape('circle')"><i class="bi bi-circle"></i>Cercle</button>
                  <button class="dz-tool" onclick="DESIGNER.addShape('triangle')"><i class="bi bi-triangle"></i>Triangle</button>
                  <button class="dz-tool" onclick="DESIGNER.addShape('line')"><i class="bi bi-dash-lg"></i>Ligne</button>
                  <button class="dz-tool full" onclick="DESIGNER.addStar()"><i class="bi bi-star"></i>Étoile</button>
                  <button class="dz-tool full" onclick="DESIGNER.addBadge()"><i class="bi bi-shield-fill"></i>Badge qualité</button>
                  <button class="dz-tool full" onclick="document.getElementById('imgInput').click()"><i class="bi bi-image"></i>Logo / Image</button>
                </div>
                <input type="file" id="imgInput" accept="image/*" style="display:none" onchange="DESIGNER.addImg(event)">
              </div>
              <div class="dz-section">
                <div class="dz-section-h"><i class="bi bi-emoji-smile"></i> Stickers</div>
                <div style="display:flex;flex-wrap:wrap;gap:5px;">
                  ${STICKERS.map(s=>`<button class="chip" onclick="DESIGNER.addSticker('${s}')">${s}</button>`).join('')}
                </div>
              </div>
              <div class="dz-section">
                <div class="dz-section-h"><i class="bi bi-palette"></i> Couleurs</div>
                <div class="dz-swatch-row">
                  ${PALETTE.map(c=>`<div class="dz-sw ${c==='#FFFFFF'?'b':''}" style="background:${c};" onclick="DESIGNER.applyClr('${c}')" title="${c}"></div>`).join('')}
                </div>
              </div>
            </div>

            <div id="lp2" style="display:none">
              <div class="dz-section">
                <div class="dz-section-h">Fond uni</div>
                <div class="dz-swatch-row">
                  ${BG_COLORS.map(c=>`<div class="dz-sw ${c==='#FFFFFF'?'b':''}" style="background:${c};" onclick="DESIGNER.applyBg('${c}')" title="${c}"></div>`).join('')}
                </div>
                <div style="margin-top:8px;display:flex;gap:6px;align-items:center;">
                  <label style="font-size:.7rem;color:var(--ink-soft);">Custom :</label>
                  <input type="color" id="bgPick" value="#FFFFFF" onchange="DESIGNER.applyBg(this.value)" style="width:36px;height:28px;border:1px solid var(--line);border-radius:5px;padding:2px;cursor:pointer;">
                </div>
              </div>
              <div class="dz-section">
                <div class="dz-section-h"><i class="bi bi-rainbow"></i> Dégradé</div>
                <div style="display:flex;gap:6px;align-items:end;">
                  <div><div style="font-size:.65rem;color:var(--ink-soft);">C1</div><input type="color" id="gc1" value="#27AE60" style="width:36px;height:28px;"></div>
                  <div><div style="font-size:.65rem;color:var(--ink-soft);">C2</div><input type="color" id="gc2" value="#1A5276" style="width:36px;height:28px;"></div>
                  <button class="dz-tool" style="flex:1;flex-direction:row;padding:6px 10px;" onclick="DESIGNER.applyGrad()"><i class="bi bi-rainbow"></i>Appliquer</button>
                </div>
                <div style="display:flex;gap:3px;margin-top:6px;">
                  <button class="chip on" data-d="h" onclick="DESIGNER.setGDir('h',event)">→</button>
                  <button class="chip" data-d="v" onclick="DESIGNER.setGDir('v',event)">↓</button>
                  <button class="chip" data-d="d" onclick="DESIGNER.setGDir('d',event)">↘</button>
                </div>
              </div>
              <div class="dz-section">
                <div class="dz-section-h"><i class="bi bi-border-style"></i> Encadrements</div>
                <div class="dz-tool-grid">
                  <button class="dz-tool" onclick="DESIGNER.addFrame('simple')"><i class="bi bi-square"></i>Simple</button>
                  <button class="dz-tool" onclick="DESIGNER.addFrame('double')"><i class="bi bi-square"></i>Double</button>
                  <button class="dz-tool" onclick="DESIGNER.addFrame('rounded')"><i class="bi bi-app"></i>Arrondi</button>
                  <button class="dz-tool" onclick="DESIGNER.addFrame('luxury')"><i class="bi bi-gem"></i>Luxe</button>
                </div>
              </div>
            </div>
          </div>

          <!-- CANVAS -->
          <div class="dz-canvas-area">
            <div class="dz-canvas-wrap" id="cwrap"><canvas id="lc"></canvas></div>
          </div>

          <!-- RIGHT SIDEBAR -->
          <div class="dz-side right">
            <div class="dz-tabs">
              <button class="dz-tab on" onclick="DESIGNER.rTab(0,event)">⚙️ Props</button>
              <button class="dz-tab" onclick="DESIGNER.rTab(1,event)">📐 Aligner</button>
              <button class="dz-tab" onclick="DESIGNER.rTab(2,event)">✅ Normes</button>
            </div>

            <div id="rp0">
              <div id="propsHost"><div style="text-align:center;color:var(--ink-soft);padding:24px;font-size:.85rem;"><i class="bi bi-cursor" style="font-size:1.8rem;display:block;margin-bottom:8px;opacity:.4;"></i>Cliquez un élément pour le modifier</div></div>
            </div>

            <div id="rp1" style="display:none">
              <div class="dz-section">
                <div class="dz-section-h">↔️ Aligner horizontal</div>
                <div class="dz-tool-grid">
                  <button class="dz-tool" onclick="DESIGNER.align('left')"><i class="bi bi-align-start"></i>Gauche</button>
                  <button class="dz-tool" onclick="DESIGNER.align('hcenter')"><i class="bi bi-align-center"></i>Centre</button>
                  <button class="dz-tool" onclick="DESIGNER.align('right')"><i class="bi bi-align-end"></i>Droite</button>
                </div>
                <div class="dz-section-h" style="margin-top:10px;">↕️ Aligner vertical</div>
                <div class="dz-tool-grid">
                  <button class="dz-tool" onclick="DESIGNER.align('top')"><i class="bi bi-align-top"></i>Haut</button>
                  <button class="dz-tool" onclick="DESIGNER.align('vcenter')"><i class="bi bi-align-middle"></i>Centre</button>
                  <button class="dz-tool" onclick="DESIGNER.align('bottom')"><i class="bi bi-align-bottom"></i>Bas</button>
                </div>
              </div>
              <div class="dz-section">
                <div class="dz-section-h">🔄 Rotation</div>
                <div class="dz-tool-grid">
                  <button class="dz-tool" onclick="DESIGNER.rotate(-90)">−90°</button>
                  <button class="dz-tool" onclick="DESIGNER.rotate(-15)">−15°</button>
                  <button class="dz-tool" onclick="DESIGNER.rotate(15)">+15°</button>
                  <button class="dz-tool" onclick="DESIGNER.rotate(90)">+90°</button>
                </div>
              </div>
              <div class="dz-section">
                <div class="dz-section-h">📋 Calques</div>
                <div class="dz-tool-grid">
                  <button class="dz-tool" onclick="DESIGNER.layer('front')">Au dessus</button>
                  <button class="dz-tool" onclick="DESIGNER.layer('forward')">Avancer</button>
                  <button class="dz-tool" onclick="DESIGNER.layer('backward')">Reculer</button>
                  <button class="dz-tool" onclick="DESIGNER.layer('back')">Tout derrière</button>
                </div>
              </div>
              <div class="dz-section">
                <div class="dz-tool-grid">
                  <button class="dz-tool" onclick="DESIGNER.delSel()" style="background:#FEECEC;border-color:var(--red);color:var(--red);"><i class="bi bi-trash3"></i>Supprimer</button>
                  <button class="dz-tool" onclick="DESIGNER.dupSel()"><i class="bi bi-copy"></i>Dupliquer</button>
                </div>
              </div>
            </div>

            <div id="rp2" style="display:none">
              <div class="dz-section">
                <div class="dz-section-h">📋 Checklist étiquette</div>
                <div style="font-size:.72rem;color:var(--ink-soft);margin-bottom:8px;">Cochez les mentions présentes sur votre étiquette</div>
                ${COMPLIANCE.map(c=>`
                  <div style="display:flex;gap:6px;align-items:flex-start;padding:5px 0;border-bottom:1px solid var(--line-soft);font-size:.78rem;">
                    <input type="checkbox" style="accent-color:var(--green);margin-top:3px;" id="ck-${c.id}">
                    <label for="ck-${c.id}" style="flex:1;cursor:pointer;color:var(--ink);">${c.l} <span style="font-size:.6rem;font-weight:800;color:${c.req?'var(--red)':'var(--green)'};background:${c.req?'#FEE':'#E8F5E9'};padding:1px 4px;border-radius:3px;margin-left:4px;">${c.req?'OBL.':'REC.'}</span></label>
                  </div>
                `).join('')}
              </div>
              <div class="dz-section">
                <div class="dz-section-h">📚 Références</div>
                <div style="background:#F0FBF4;border:1px solid #C3E6CB;border-radius:6px;padding:8px;font-size:.7rem;color:#2D6A4F;line-height:1.6;">
                  <strong>NS 06-001</strong> · Étiquetage Sénégal<br>
                  <strong>Codex STAN 1-1985</strong> · Norme générale<br>
                  <strong>Décret 68-507</strong> · Contrôle sanitaire<br>
                  <strong>CEDEAO C/REG.25/11/08</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Init fabric canvas
    const f = FORMATS[curFmt];
    cv = new fabric.Canvas('lc', {
      width: f.w, height: f.h, backgroundColor:'#ffffff',
      preserveObjectStacking: true, selection: true,
    });

    cv.on('selection:created', updateProps);
    cv.on('selection:updated', updateProps);
    cv.on('selection:cleared', clearProps);
    cv.on('object:modified', ()=>{ updateProps(); saveState(); });
    cv.on('object:added', saveState);
    cv.on('object:removed', saveState);

    document.getElementById('fmtSel').onchange = (e)=>changeFmt(e.target.value);

    // Keyboard shortcuts inside designer
    document.addEventListener('keydown', kbHandler);

    // Load default template
    if(productId && window.prodById){
      const p = window.prodById(productId);
      // Try to match a template
      const tplKey = Object.keys(TEMPLATES).find(k=>p && p.fam===TEMPLATES[k].fam) || 'yaourt';
      loadTpl(tplKey);
    } else {
      loadTpl('yaourt');
    }
    saveState();
  }

  function kbHandler(e){
    if(!document.querySelector('#lc')) return;
    const tag = document.activeElement.tagName;
    if(tag==='INPUT' || tag==='TEXTAREA' || tag==='SELECT') return;
    if(e.key==='Delete' || e.key==='Backspace'){ delSel(); }
    else if((e.ctrlKey||e.metaKey) && e.key==='z'){ e.preventDefault(); undo(); }
    else if((e.ctrlKey||e.metaKey) && (e.key==='y' || (e.key==='Z' && e.shiftKey))){ e.preventDefault(); redo(); }
    else if((e.ctrlKey||e.metaKey) && e.key==='d'){ e.preventDefault(); dupSel(); }
  }

  function changeFmt(newFmt){
    curFmt = newFmt;
    const f = FORMATS[curFmt];
    cv.setWidth(f.w); cv.setHeight(f.h);
    cv.renderAll();
    fitZoom();
  }

  function fitZoom(){
    const area = document.querySelector('.dz-canvas-area');
    if(!area) return;
    const W = area.clientWidth - 40, H = area.clientHeight - 40;
    zoom = Math.min(W/cv.getWidth(), H/cv.getHeight(), 1);
    applyZoom();
  }
  function setZoom(delta){
    zoom = Math.max(0.3, Math.min(3, zoom * (delta>0 ? 1.2 : 1/1.2)));
    applyZoom();
  }
  function applyZoom(){
    zoom = Math.round(zoom*100)/100;
    const w = document.getElementById('cwrap');
    if(w){ w.style.transform = `scale(${zoom})`; w.style.transformOrigin='center center'; }
    const z = document.getElementById('zoomLbl');
    if(z) z.textContent = Math.round(zoom*100)+'%';
  }

  /* ─── Helpers Fabric ─── */
  function a(o){ cv.add(o); return o; }
  function t(s, o){ return new fabric.IText(s, Object.assign({fontFamily:'Plus Jakarta Sans'}, o)); }
  function r(o){ return new fabric.Rect(Object.assign({rx:0,ry:0}, o)); }
  function ln(coords, o){ return new fabric.Line(coords, o); }
  function W(){ return cv.getWidth(); }
  function H(){ return cv.getHeight(); }

  /* ═══ TEMPLATES ═══ */
  function tpl_yaourt(W,H){
    cv.setBackgroundColor('#EDF7F0', cv.renderAll.bind(cv));
    a(r({left:2,top:2,width:W-4,height:H-4,fill:'transparent',stroke:'#1E8449',strokeWidth:2.5,rx:12,ry:12}));
    a(r({left:2,top:2,width:W-4,height:H*.24,fill:'#27AE60',rx:11,ry:11}));
    a(r({left:2,top:2+H*.24-10,width:W-4,height:12,fill:'#27AE60'}));
    a(t('YAOURT NATURE',{left:W/2,top:2+H*.12,originX:'center',originY:'center',fontSize:20,fontWeight:'bold',fill:'#fff'}));
    a(t('Lait fermenté traditionnel',{left:W/2,top:H*.36,originX:'center',originY:'center',fontSize:11,fill:'#1E8449',fontFamily:'Fraunces',fontStyle:'italic'}));
    a(t('🥛',{left:W/2,top:H*.55,originX:'center',originY:'center',fontSize:48}));
    a(t('Ingrédients : Lait frais, ferments lactiques',{left:W/2,top:H*.76,originX:'center',originY:'center',fontSize:9,fill:'#555'}));
    a(t('500 g · Conserver au frais (2–6 °C)',{left:W/2,top:H*.83,originX:'center',originY:'center',fontSize:9,fill:'#666',fontWeight:'bold'}));
    a(t('DLC : __ / __ / ____ · Lot : _____ · ISEP-RT · Sénégal',{left:W/2,top:H*.9,originX:'center',originY:'center',fontSize:7.5,fill:'#888'}));
  }
  function tpl_laitCaille(W,H){
    cv.setBackgroundColor('#FDF8F0', cv.renderAll.bind(cv));
    a(r({left:3,top:3,width:W-6,height:H-6,fill:'transparent',stroke:'#C9A063',strokeWidth:3,rx:14,ry:14}));
    a(r({left:3,top:3,width:W-6,height:H*.26,fill:'#5A3A22',rx:13,ry:13}));
    a(t('LAIT CAILLÉ',{left:W/2,top:3+H*.13,originX:'center',originY:'center',fontSize:22,fontWeight:'bold',fill:'#C9A063',fontFamily:'Fraunces'}));
    a(t('Nono — Lait fermenté traditionnel',{left:W/2,top:H*.32,originX:'center',originY:'center',fontSize:10,fill:'#8B5E3C',fontStyle:'italic',fontFamily:'Fraunces'}));
    a(t('🍶',{left:W/2,top:H*.52,originX:'center',originY:'center',fontSize:44}));
    a(t('Ingrédients : Lait frais de vache',{left:W/2,top:H*.74,originX:'center',originY:'center',fontSize:9,fill:'#555'}));
    a(t('500 mL · ≤ 8 °C · DLC : __/__/____',{left:W/2,top:H*.82,originX:'center',originY:'center',fontSize:9,fill:'#666',fontWeight:'bold'}));
    a(t('Lot : _____ · ISEP-RT · Sénégal',{left:W/2,top:H*.9,originX:'center',originY:'center',fontSize:7.5,fill:'#888'}));
  }
  function tpl_bissap(W,H){
    cv.setBackgroundColor('#FDF2F2', cv.renderAll.bind(cv));
    a(r({left:0,top:0,width:110,height:H,fill:'#922B21'}));
    a(r({left:2,top:2,width:W-4,height:H-4,fill:'transparent',stroke:'#C0392B',strokeWidth:2,rx:6,ry:6}));
    a(t('JUS DE\nBISSAP',{left:55,top:H/2,originX:'center',originY:'center',fontSize:14,fontWeight:'bold',fill:'#fff',angle:-90,textAlign:'center',lineHeight:1.1}));
    const rx = 120 + (W-120)/2;
    a(t('Bissap',{left:rx,top:H*.15,originX:'center',originY:'center',fontSize:38,fontWeight:'bold',fill:'#C0392B',fontFamily:'Fraunces',fontStyle:'italic'}));
    a(t('Hibiscus sabdariffa · Pasteurisé',{left:rx,top:H*.32,originX:'center',originY:'center',fontSize:10,fill:'#C0392B',fontStyle:'italic',fontFamily:'Fraunces'}));
    a(ln([130,H*.4,W-15,H*.4],{stroke:'#E8ABAA',strokeWidth:.8}));
    a(t('Ingrédients : Calices de bissap, eau, sucre',{left:rx,top:H*.5,originX:'center',originY:'center',fontSize:9,fill:'#555'}));
    a(t('500 mL · ≤ 4 °C après ouverture',{left:rx,top:H*.6,originX:'center',originY:'center',fontSize:10,fill:'#222',fontWeight:'bold'}));
    a(t('DLC : __/__/____  ·  Lot : _____',{left:rx,top:H*.72,originX:'center',originY:'center',fontSize:8.5,fill:'#666'}));
    a(t('ISEP-RT · Richard-Toll · Sénégal',{left:rx,top:H*.83,originX:'center',originY:'center',fontSize:8,fill:'#888'}));
  }
  function tpl_bouye(W,H){
    cv.setBackgroundColor('#FBF5EC', cv.renderAll.bind(cv));
    a(r({left:2,top:2,width:W-4,height:H-4,fill:'transparent',stroke:'#B7950B',strokeWidth:3,rx:14,ry:14}));
    a(r({left:2,top:2,width:W-4,height:H*.26,fill:'#8B6914',rx:13,ry:13}));
    a(t('JUS DE BOUYE',{left:W/2,top:2+H*.13,originX:'center',originY:'center',fontSize:22,fontWeight:'bold',fill:'#FDEBD0',fontFamily:'Fraunces'}));
    a(t('Pulpe de Baobab · Adansonia digitata',{left:W/2,top:H*.32,originX:'center',originY:'center',fontSize:10,fill:'#8B6914',fontStyle:'italic',fontFamily:'Fraunces'}));
    a(t('🌳',{left:W/2,top:H*.52,originX:'center',originY:'center',fontSize:48}));
    a(t('Ingrédients : Pulpe de baobab, eau, sucre',{left:W/2,top:H*.72,originX:'center',originY:'center',fontSize:9,fill:'#555'}));
    a(t('500 mL · Conserver au réfrigérateur',{left:W/2,top:H*.8,originX:'center',originY:'center',fontSize:9,fill:'#666',fontWeight:'bold'}));
    a(t('DLC : __/__/____ · Lot : _____ · ISEP-RT',{left:W/2,top:H*.88,originX:'center',originY:'center',fontSize:7.5,fill:'#888'}));
  }
  function tpl_confMangue(W,H){
    cv.setBackgroundColor('#FEF3E2', cv.renderAll.bind(cv));
    a(r({left:4,top:4,width:W-8,height:H-8,fill:'transparent',stroke:'#E67E22',strokeWidth:4,rx:14,ry:14}));
    a(r({left:4,top:4,width:W-8,height:H*.18,fill:'#E67E22',rx:13,ry:13}));
    a(t('CONFITURE',{left:W/2,top:4+H*.09,originX:'center',originY:'center',fontSize:21,fontWeight:'bold',fill:'#fff',fontFamily:'Fraunces'}));
    a(t('🥭',{left:W/2,top:H*.46,originX:'center',originY:'center',fontSize:52}));
    a(t('de Mangue',{left:W/2,top:H*.68,originX:'center',originY:'center',fontSize:24,fill:'#D35400',fontFamily:'Dancing Script'}));
    a(t('Ingrédients : Mangue (60%), sucre, jus de citron',{left:W/2,top:H*.78,originX:'center',originY:'center',fontSize:8.5,fill:'#555'}));
    a(t('250 g · Lot : _____ · ISEP-RT · Sénégal',{left:W/2,top:H*.87,originX:'center',originY:'center',fontSize:8,fill:'#888'}));
  }
  function tpl_arachide(W,H){
    cv.setBackgroundColor('#FBF3E3', cv.renderAll.bind(cv));
    a(r({left:4,top:4,width:W-8,height:H-8,fill:'transparent',stroke:'#B7770D',strokeWidth:4,rx:16,ry:16}));
    a(r({left:4,top:4,width:W-8,height:H*.2,fill:'#8B5E00',rx:15,ry:15}));
    a(t("BEURRE D'ARACHIDE",{left:W/2,top:4+H*.1,originX:'center',originY:'center',fontSize:17,fontWeight:'bold',fill:'#FAD7A0'}));
    a(t('🥜',{left:W/2,top:H*.47,originX:'center',originY:'center',fontSize:52}));
    a(t('Pur · Artisanal · Sans additifs',{left:W/2,top:H*.67,originX:'center',originY:'center',fontSize:14,fill:'#8B5E00',fontFamily:'Dancing Script'}));
    a(t('⚠️ Allergène : arachide',{left:W/2,top:H*.77,originX:'center',originY:'center',fontSize:8.5,fill:'#C0392B',fontWeight:'bold'}));
    a(t('200 g · Lot : _____ · ISEP-RT',{left:W/2,top:H*.86,originX:'center',originY:'center',fontSize:8,fill:'#888'}));
  }
  function tpl_baobab(W,H){
    cv.setBackgroundColor('#3D2814', cv.renderAll.bind(cv));
    a(r({left:6,top:6,width:W-12,height:H-12,fill:'transparent',stroke:'#C9A063',strokeWidth:1,rx:4,ry:4}));
    a(t('POUDRE DE BAOBAB',{left:W/2,top:H*.18,originX:'center',originY:'center',fontSize:17,fontWeight:'bold',fill:'#C9A063',fontFamily:'Fraunces'}));
    a(t('Adansonia digitata · 100% naturel',{left:W/2,top:H*.28,originX:'center',originY:'center',fontSize:9.5,fill:'#C9A063',fontStyle:'italic',opacity:.8}));
    a(t('🌳',{left:W/2,top:H*.52,originX:'center',originY:'center',fontSize:44}));
    a(t('Riche en vitamine C, calcium',{left:W/2,top:H*.7,originX:'center',originY:'center',fontSize:9,fill:'rgba(255,255,255,.7)'}));
    a(t('50 g · DLUO : __/__/____ · Lot : _____',{left:W/2,top:H*.8,originX:'center',originY:'center',fontSize:8.5,fill:'#C9A063'}));
    a(t('ISEP-RT · Richard-Toll · Sénégal',{left:W/2,top:H*.88,originX:'center',originY:'center',fontSize:7.5,fill:'rgba(255,255,255,.5)'}));
  }
  function tpl_moringa(W,H){
    cv.setBackgroundColor('#EFF8F0', cv.renderAll.bind(cv));
    a(r({left:2,top:2,width:8,height:H-4,fill:'#196F3D',rx:5,ry:5}));
    a(r({left:2,top:2,width:W-4,height:H-4,fill:'transparent',stroke:'#27AE60',strokeWidth:2,rx:8,ry:8}));
    a(t('POUDRE DE MORINGA',{left:W/2+4,top:H*.17,originX:'center',originY:'center',fontSize:17,fontWeight:'bold',fill:'#196F3D',fontFamily:'Fraunces'}));
    a(t('Moringa oleifera · Feuilles séchées',{left:W/2+4,top:H*.3,originX:'center',originY:'center',fontSize:9.5,fill:'#27AE60',fontStyle:'italic'}));
    a(t('🌿',{left:W-42,top:H*.22,originX:'center',originY:'center',fontSize:32}));
    a(t('Source de protéines, fer, calcium',{left:W/2+4,top:H*.55,originX:'center',originY:'center',fontSize:9,fill:'#196F3D'}));
    a(t('50 g · Conserver au sec',{left:W/2+4,top:H*.7,originX:'center',originY:'center',fontSize:9,fill:'#1E8449',fontWeight:'bold'}));
    a(t('DLUO : __/__/____ · Lot : _____ · ISEP-RT',{left:W/2+4,top:H*.85,originX:'center',originY:'center',fontSize:8,fill:'#888'}));
  }
  function tpl_tomate(W,H){
    cv.setBackgroundColor('#FDF1F0', cv.renderAll.bind(cv));
    a(r({left:2,top:2,width:W-4,height:H-4,fill:'transparent',stroke:'#922B21',strokeWidth:3}));
    a(r({left:2,top:2,width:W-4,height:H*.24,fill:'#922B21'}));
    a(t('SAUCE TOMATE',{left:W/2,top:2+H*.12,originX:'center',originY:'center',fontSize:18,fontWeight:'bold',fill:'#fff'}));
    a(t('🍅',{left:W/2,top:H*.52,originX:'center',originY:'center',fontSize:48}));
    a(t('Ingrédients : Tomates (95%), sel, acide citrique',{left:W/2,top:H*.78,originX:'center',originY:'center',fontSize:8.5,fill:'#555'}));
    a(t('200 g · DLC : __/__/____ · Lot : _____',{left:W/2,top:H*.88,originX:'center',originY:'center',fontSize:8,fill:'#666'}));
  }
  function tpl_innov(W,H){
    cv.setBackgroundColor('#F8FDFF', cv.renderAll.bind(cv));
    a(r({left:2,top:2,width:W-4,height:H-4,fill:'transparent',stroke:'#2471A3',strokeWidth:2,rx:10,ry:10}));
    a(r({left:2,top:2,width:W*.08,height:H-4,fill:'#2471A3',rx:8,ry:8}));
    a(t('⭐',{left:W/2+W*.04,top:H*.22,originX:'center',originY:'center',fontSize:30}));
    a(t('NOM DU PRODUIT',{left:W/2+W*.04,top:H*.38,originX:'center',originY:'center',fontSize:18,fontWeight:'bold',fill:'#1A5276',fontFamily:'Fraunces'}));
    a(t('Produit local innovant · ISEP-RT',{left:W/2+W*.04,top:H*.53,originX:'center',originY:'center',fontSize:10,fill:'#2471A3',fontStyle:'italic'}));
    a(t('Ingrédients : ___________',{left:W/2+W*.04,top:H*.7,originX:'center',originY:'center',fontSize:9,fill:'#555'}));
    a(t('___ g/mL · DLC : __/__/____ · Lot : _____',{left:W/2+W*.04,top:H*.83,originX:'center',originY:'center',fontSize:8,fill:'#888'}));
  }

  function loadTpl(key){
    document.querySelectorAll('.dz-tpl').forEach(el=>el.classList.toggle('on', el.dataset.tpl===key));
    const tpl = TEMPLATES[key];
    if(!tpl) return;
    document.getElementById('fmtSel').value = tpl.fmt;
    changeFmt(tpl.fmt);
    cv.clear();
    tpl.build(cv.getWidth(), cv.getHeight());
    cv.renderAll();
    saveState();
  }

  function blank(){
    document.querySelectorAll('.dz-tpl').forEach(el=>el.classList.remove('on'));
    cv.clear(); cv.backgroundColor='#ffffff'; cv.renderAll(); saveState();
  }

  /* ─── Ajouter éléments ─── */
  function addTxt(){
    const o = t('Double-cliquez pour éditer', {left:W()/2,top:H()/2,originX:'center',originY:'center',fontSize:16,fill:'#333'});
    a(o); cv.setActiveObject(o); cv.renderAll();
  }
  function addTxtH(){
    const o = t('GRAND TITRE', {left:W()/2,top:H()/2,originX:'center',originY:'center',fontSize:28,fontWeight:'bold',fill:'#5A3A22',fontFamily:'Fraunces'});
    a(o); cv.setActiveObject(o); cv.renderAll();
  }
  function addShape(type){
    let o;
    if(type==='rect') o = r({left:60,top:60,width:130,height:65,fill:'#C9A063',stroke:'#5A3A22',strokeWidth:2,rx:6,ry:6});
    else if(type==='circle') o = new fabric.Ellipse({left:80,top:80,rx:60,ry:42,fill:'#F5EFE6',stroke:'#5A3A22',strokeWidth:2});
    else if(type==='triangle') o = new fabric.Triangle({left:80,top:80,width:100,height:80,fill:'#C9A063',stroke:'#5A3A22',strokeWidth:1.5});
    else if(type==='line') o = ln([50,H()/2,W()-50,H()/2],{stroke:'#5A3A22',strokeWidth:2});
    if(o){ a(o); cv.setActiveObject(o); cv.renderAll(); }
  }
  function addStar(){
    const pts = [];
    for(let i=0;i<10;i++){ const ang=i*Math.PI/5-Math.PI/2, r2=i%2===0?50:22; pts.push({x:Math.cos(ang)*r2+W()/2,y:Math.sin(ang)*r2+H()/2}); }
    const o = new fabric.Polygon(pts,{fill:'#F1C40F',stroke:'#E67E22',strokeWidth:1.5});
    a(o); cv.setActiveObject(o); cv.renderAll();
  }
  function addBadge(){
    const cx=W()/2, cy=100, n=8, or=40, ir=30, pts=[];
    for(let i=0;i<n*2;i++){ const ang=i*Math.PI/n-Math.PI/2, rr=i%2===0?or:ir; pts.push({x:cx+Math.cos(ang)*rr,y:cy+Math.sin(ang)*rr}); }
    const bg = new fabric.Polygon(pts,{fill:'#C9A063',stroke:'#5A3A22',strokeWidth:2});
    const tx = t('QUALITÉ',{left:cx,top:cy,originX:'center',originY:'center',fontSize:9,fontWeight:'bold',fill:'#5A3A22'});
    const g = new fabric.Group([bg,tx]);
    a(g); cv.setActiveObject(g); cv.renderAll();
  }
  function addImg(e){
    const f = e.target.files[0]; if(!f) return;
    const rd = new FileReader();
    rd.onload = ev => {
      fabric.Image.fromURL(ev.target.result, img=>{
        const sc = Math.min(150/img.width, 100/img.height);
        img.set({left:50, top:50, scaleX:sc, scaleY:sc});
        a(img); cv.setActiveObject(img); cv.renderAll();
      });
    };
    rd.readAsDataURL(f);
    e.target.value = '';
  }
  function addSticker(s){
    const o = t(s,{left:W()/2,top:H()-35,originX:'center',originY:'center',fontSize:11,fill:'#333'});
    a(o); cv.setActiveObject(o); cv.renderAll();
  }

  /* ─── Fond ─── */
  function applyBg(c){ cv.setBackgroundColor(c, cv.renderAll.bind(cv)); saveState(); }
  let gDir = 'h';
  function setGDir(d, e){ gDir=d; document.querySelectorAll('[data-d]').forEach(b=>b.classList.toggle('on', b.dataset.d===d)); }
  function applyGrad(){
    const c1 = document.getElementById('gc1').value, c2 = document.getElementById('gc2').value;
    const W2=W(),H2=H();
    const coords = {h:{x1:0,y1:0,x2:W2,y2:0}, v:{x1:0,y1:0,x2:0,y2:H2}, d:{x1:0,y1:0,x2:W2,y2:H2}}[gDir];
    const grad = new fabric.Gradient({type:'linear',coords,colorStops:[{offset:0,color:c1},{offset:1,color:c2}]});
    const existing = cv.getObjects().find(o=>o.name==='__grad'); if(existing) cv.remove(existing);
    const bg = r({left:0,top:0,width:W2,height:H2,fill:grad,selectable:false,evented:false,name:'__grad'});
    cv.insertAt(bg, 0); cv.renderAll(); saveState();
  }
  function addFrame(type){
    const W2=W(),H2=H(),acc='#5A3A22';
    if(type==='simple'){ a(r({left:4,top:4,width:W2-8,height:H2-8,fill:'transparent',stroke:acc,strokeWidth:2})); }
    else if(type==='double'){ a(r({left:4,top:4,width:W2-8,height:H2-8,fill:'transparent',stroke:acc,strokeWidth:3})); a(r({left:10,top:10,width:W2-20,height:H2-20,fill:'transparent',stroke:acc,strokeWidth:.8})); }
    else if(type==='rounded'){ a(r({left:4,top:4,width:W2-8,height:H2-8,fill:'transparent',stroke:acc,strokeWidth:2.5,rx:16,ry:16})); }
    else if(type==='luxury'){ a(r({left:4,top:4,width:W2-8,height:H2-8,fill:'transparent',stroke:'#C9A063',strokeWidth:3,rx:12,ry:12})); a(r({left:10,top:10,width:W2-20,height:H2-20,fill:'transparent',stroke:'#C9A063',strokeWidth:.8,rx:8,ry:8})); }
    cv.renderAll(); saveState();
  }

  /* ─── Actions ─── */
  function applyClr(c){ const o = cv.getActiveObject(); if(o){ o.set('fill',c); cv.renderAll(); } }
  function delSel(){ const o = cv.getActiveObject(); if(o){ cv.remove(o); cv.renderAll(); } }
  function dupSel(){ const o = cv.getActiveObject(); if(!o) return; o.clone(c=>{ c.set({left:o.left+15,top:o.top+15}); a(c); cv.setActiveObject(c); cv.renderAll(); }); }
  function align(dir){
    const o = cv.getActiveObject(); if(!o) return;
    const W2=W(),H2=H(); const ow=(o.width||0)*(o.scaleX||1), oh=(o.height||0)*(o.scaleY||1);
    if(dir==='left') o.set('left',0);
    else if(dir==='hcenter') o.set('left',(W2-ow)/2);
    else if(dir==='right') o.set('left',W2-ow);
    else if(dir==='top') o.set('top',0);
    else if(dir==='vcenter') o.set('top',(H2-oh)/2);
    else if(dir==='bottom') o.set('top',H2-oh);
    cv.renderAll(); saveState();
  }
  function rotate(d){ const o = cv.getActiveObject(); if(!o) return; o.set('angle',(o.angle||0)+d); cv.renderAll(); saveState(); }
  function layer(action){
    const o = cv.getActiveObject(); if(!o) return;
    if(action==='front') cv.bringToFront(o);
    else if(action==='forward') cv.bringForward(o);
    else if(action==='backward') cv.sendBackwards(o);
    else if(action==='back') cv.sendToBack(o);
    cv.renderAll(); saveState();
  }

  /* ─── PROPS panel ─── */
  function updateProps(){
    const o = cv.getActiveObject(); if(!o) return;
    const isText = o.type==='i-text' || o.type==='text';
    const W2 = Math.round((o.width||0)*(o.scaleX||1));
    const H2 = Math.round((o.height||0)*(o.scaleY||1));
    document.getElementById('propsHost').innerHTML = `
      <div class="dz-section">
        <div class="dz-section-h"><i class="bi bi-sliders"></i> Élément sélectionné</div>
        ${isText ? `
          <div style="display:flex;gap:5px;margin-bottom:6px;align-items:center;">
            <label style="font-size:.7rem;color:var(--ink-soft);width:42px;">Police</label>
            <select style="flex:1;font-size:.78rem;padding:4px;border:1px solid var(--line);border-radius:6px;" onchange="DESIGNER._setP('fontFamily',this.value)">
              ${FONTS.map(f=>`<option ${o.fontFamily===f?'selected':''}>${f}</option>`).join('')}
            </select>
          </div>
          <div style="display:flex;gap:5px;margin-bottom:6px;align-items:center;">
            <label style="font-size:.7rem;color:var(--ink-soft);width:42px;">Taille</label>
            <input type="number" value="${Math.round(o.fontSize||16)}" min="6" max="120" onchange="DESIGNER._setP('fontSize',+this.value)" style="flex:1;font-size:.78rem;padding:4px;border:1px solid var(--line);border-radius:6px;">
            <button style="width:28px;height:28px;border:1px solid var(--line);border-radius:5px;background:${o.fontWeight==='bold'?'var(--cream)':'#fff'};cursor:pointer;font-weight:700;" onclick="DESIGNER._tgl('fontWeight','bold','normal')">G</button>
            <button style="width:28px;height:28px;border:1px solid var(--line);border-radius:5px;background:${o.fontStyle==='italic'?'var(--cream)':'#fff'};cursor:pointer;font-style:italic;" onclick="DESIGNER._tgl('fontStyle','italic','normal')">I</button>
          </div>
          <div style="display:flex;gap:5px;margin-bottom:6px;align-items:center;">
            <label style="font-size:.7rem;color:var(--ink-soft);width:42px;">Couleur</label>
            <input type="color" value="${toHex(o.fill)||'#000000'}" onchange="DESIGNER._setP('fill',this.value)" style="width:36px;height:28px;border:1px solid var(--line);border-radius:5px;padding:2px;cursor:pointer;">
            <button style="flex:1;border:1px solid var(--line);border-radius:5px;background:#fff;cursor:pointer;font-size:.72rem;padding:4px;" onclick="DESIGNER.align('left');event.preventDefault();return false;">↤ G</button>
            <button style="flex:1;border:1px solid var(--line);border-radius:5px;background:#fff;cursor:pointer;font-size:.72rem;padding:4px;" onclick="DESIGNER._setP('textAlign','center')">═ C</button>
            <button style="flex:1;border:1px solid var(--line);border-radius:5px;background:#fff;cursor:pointer;font-size:.72rem;padding:4px;" onclick="DESIGNER._setP('textAlign','right')">D ↦</button>
          </div>
        ` : `
          <div style="display:flex;gap:5px;margin-bottom:6px;align-items:center;">
            <label style="font-size:.7rem;color:var(--ink-soft);width:42px;">Fond</label>
            <input type="color" value="${toHex(o.fill)||'#ffffff'}" onchange="DESIGNER._setP('fill',this.value)" style="width:36px;height:28px;border:1px solid var(--line);border-radius:5px;padding:2px;cursor:pointer;">
          </div>
          <div style="display:flex;gap:5px;margin-bottom:6px;align-items:center;">
            <label style="font-size:.7rem;color:var(--ink-soft);width:42px;">Contour</label>
            <input type="color" value="${toHex(o.stroke)||'#000000'}" onchange="DESIGNER._setP('stroke',this.value)" style="width:36px;height:28px;border:1px solid var(--line);border-radius:5px;padding:2px;cursor:pointer;">
            <input type="number" value="${Math.round(o.strokeWidth||0)}" min="0" max="20" onchange="DESIGNER._setP('strokeWidth',+this.value)" style="width:50px;font-size:.78rem;padding:3px;border:1px solid var(--line);border-radius:5px;">
          </div>
        `}
        <div style="border-top:1px solid var(--line-soft);padding-top:8px;margin-top:8px;">
          <div class="dz-section-h" style="margin-bottom:5px;">📐 Géométrie</div>
          <div style="display:flex;gap:5px;margin-bottom:5px;">
            <label style="font-size:.7rem;color:var(--ink-soft);width:18px;line-height:24px;">X</label><input type="number" value="${Math.round(o.left||0)}" onchange="DESIGNER._setP('left',+this.value)" style="flex:1;font-size:.78rem;padding:3px;border:1px solid var(--line);border-radius:5px;min-width:0;">
            <label style="font-size:.7rem;color:var(--ink-soft);width:18px;line-height:24px;">Y</label><input type="number" value="${Math.round(o.top||0)}" onchange="DESIGNER._setP('top',+this.value)" style="flex:1;font-size:.78rem;padding:3px;border:1px solid var(--line);border-radius:5px;min-width:0;">
          </div>
          <div style="display:flex;gap:5px;margin-bottom:5px;">
            <label style="font-size:.7rem;color:var(--ink-soft);width:18px;line-height:24px;">L</label><input type="number" value="${W2}" onchange="DESIGNER._setSize('w',+this.value)" style="flex:1;font-size:.78rem;padding:3px;border:1px solid var(--line);border-radius:5px;min-width:0;">
            <label style="font-size:.7rem;color:var(--ink-soft);width:18px;line-height:24px;">H</label><input type="number" value="${H2}" onchange="DESIGNER._setSize('h',+this.value)" style="flex:1;font-size:.78rem;padding:3px;border:1px solid var(--line);border-radius:5px;min-width:0;">
          </div>
          <div style="display:flex;gap:5px;align-items:center;margin-bottom:5px;">
            <label style="font-size:.7rem;color:var(--ink-soft);width:42px;">Rot.</label>
            <input type="number" value="${Math.round(o.angle||0)}" onchange="DESIGNER._setP('angle',+this.value)" style="flex:1;font-size:.78rem;padding:3px;border:1px solid var(--line);border-radius:5px;">
            <span style="font-size:.7rem;color:var(--ink-soft);">°</span>
          </div>
          <div style="display:flex;gap:5px;align-items:center;">
            <label style="font-size:.7rem;color:var(--ink-soft);width:42px;">Opacité</label>
            <input type="range" min="0.05" max="1" step="0.05" value="${o.opacity!=null?o.opacity:1}" onchange="DESIGNER._setP('opacity',+this.value)" style="flex:1;accent-color:var(--br);">
          </div>
        </div>
        <div style="display:flex;gap:5px;margin-top:8px;">
          <button style="flex:1;background:#FEECEC;border:1px solid var(--red);color:var(--red);border-radius:6px;padding:6px;font-size:.78rem;cursor:pointer;font-weight:700;" onclick="DESIGNER.delSel()"><i class="bi bi-trash3"></i> Supprimer</button>
          <button style="flex:1;background:#EBF5FB;border:1px solid #2980B9;color:#1F618D;border-radius:6px;padding:6px;font-size:.78rem;cursor:pointer;font-weight:700;" onclick="DESIGNER.dupSel()"><i class="bi bi-copy"></i> Dupliquer</button>
        </div>
      </div>
    `;
  }
  function clearProps(){
    document.getElementById('propsHost').innerHTML = `<div style="text-align:center;color:var(--ink-soft);padding:24px;font-size:.85rem;"><i class="bi bi-cursor" style="font-size:1.8rem;display:block;margin-bottom:8px;opacity:.4;"></i>Cliquez un élément pour le modifier</div>`;
  }
  function _setP(p, val){ const o = cv.getActiveObject(); if(o){ o.set(p,val); cv.renderAll(); } }
  function _setSize(axis,val){ const o = cv.getActiveObject(); if(!o) return; if(axis==='w') o.set('scaleX',val/(o.width||1)); else o.set('scaleY',val/(o.height||1)); cv.renderAll(); }
  function _tgl(prop, on, off){ const o = cv.getActiveObject(); if(!o) return; o.set(prop, o[prop]===on?off:on); cv.renderAll(); updateProps(); }

  /* ─── TABS ─── */
  function lTab(n, e){
    if(e){ [...document.querySelectorAll('.dz-side:not(.right) .dz-tab')].forEach((b,i)=>b.classList.toggle('on', i===n)); }
    [0,1,2].forEach(i=>{ const el = document.getElementById('lp'+i); if(el) el.style.display = i===n?'':'none'; });
  }
  function rTab(n, e){
    if(e){ [...document.querySelectorAll('.dz-side.right .dz-tab')].forEach((b,i)=>b.classList.toggle('on', i===n)); }
    [0,1,2].forEach(i=>{ const el = document.getElementById('rp'+i); if(el) el.style.display = i===n?'':'none'; });
  }

  /* ─── HISTORY ─── */
  function saveState(){
    if(_saving) return; _saving = true;
    setTimeout(()=>{
      const json = JSON.stringify(cv.toJSON());
      hist.splice(hi+1);
      hist.push(json);
      if(hist.length > MAX_HIST) hist.shift();
      hi = hist.length-1;
      const ub = document.getElementById('undoBtn'); if(ub) ub.disabled = hi<=0;
      const rb = document.getElementById('redoBtn'); if(rb) rb.disabled = hi>=hist.length-1;
      _saving = false;
    }, 100);
  }
  function undo(){ if(hi<=0) return; hi--; cv.loadFromJSON(hist[hi], ()=>cv.renderAll()); }
  function redo(){ if(hi>=hist.length-1) return; hi++; cv.loadFromJSON(hist[hi], ()=>cv.renderAll()); }

  /* ─── EXPORT ─── */
  function exportPNG(){
    cv.discardActiveObject(); cv.renderAll();
    const url = cv.toDataURL({format:'png', quality:1, multiplier:4});
    const a2 = document.createElement('a');
    a2.download = `etiquette_${curFmt}_ISEPRT.png`;
    a2.href = url; a2.click();
  }
  function exportPDF(){
    cv.discardActiveObject(); cv.renderAll();
    const imgData = cv.toDataURL({format:'png', quality:1, multiplier:4});
    const fmt = FORMATS[curFmt];
    const [wMM,hMM] = fmt.mm;
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: wMM>hMM?'l':'p', unit:'mm', format:[wMM,hMM] });
    pdf.addImage(imgData, 'PNG', 0, 0, wMM, hMM, undefined, 'FAST');
    pdf.save(`etiquette_${curFmt}_ISEPRT.pdf`);
  }

  /* ─── UTILS ─── */
  function toHex(c){
    if(!c || typeof c!=='string') return null;
    if(c.startsWith('#')) return c.length===4 ? '#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3] : c;
    const m = c.match(/\d+/g); if(!m||m.length<3) return null;
    return '#'+[m[0],m[1],m[2]].map(x=>parseInt(x).toString(16).padStart(2,'0')).join('');
  }

  // Expose
  window.DESIGNER = {
    mount, loadTpl, blank,
    addTxt, addTxtH, addShape, addStar, addBadge, addImg, addSticker,
    applyClr, applyBg, applyGrad, setGDir, addFrame,
    align, rotate, layer, delSel, dupSel,
    lTab, rTab,
    zoom: setZoom, fitZoom,
    undo, redo, exportPNG, exportPDF,
    _setP, _setSize, _tgl,
  };
})();
