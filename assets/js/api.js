/* ═══════════════════════════════════════════════════════════════════════════
   AGRO-CALC v2 — API (Google Apps Script + cache local)
   Persistance hybride : GAS si configuré, sinon localStorage.
   ═══════════════════════════════════════════════════════════════════════════ */

(function(){
  'use strict';
  const LS_HIST   = 'agro_v2_hist';
  const LS_FORM   = 'agro_v2_form';
  const LS_USER   = 'agro_v2_user';

  function hasGAS(){ return !!(window.AGRO && AGRO.API_URL); }
  function localHist(){ try{return JSON.parse(localStorage.getItem(LS_HIST))||[];}catch(e){return[];} }
  function saveLocalHist(arr){ try{localStorage.setItem(LS_HIST, JSON.stringify(arr.slice(0,500)));}catch(e){} }

  async function call(action, payload){
    if(!hasGAS()) return null;
    try {
      const res = await fetch(AGRO.API_URL, {
        method:'POST',
        headers:{'Content-Type':'text/plain;charset=utf-8'},
        body: JSON.stringify({action, payload: payload||{}}),
      });
      return await res.json();
    } catch(e){
      console.warn('API call failed', e);
      return null;
    }
  }

  window.API = {
    online: hasGAS,

    async getFormules(){
      if(hasGAS()){
        const r = await call('getFormules');
        if(r && !r.error){ window.FORMULES = r; return r; }
      }
      window.FORMULES = {};
      return null;
    },

    async enregistrerFiche(rec){
      // Always save locally
      const arr = localHist();
      arr.unshift(rec);
      saveLocalHist(arr);
      if(hasGAS()){
        try { await call('enregistrerFiche', rec); } catch(e){}
      }
      return true;
    },

    async getHistorique(){
      const local = localHist();
      if(!hasGAS()) return local;
      const remote = await call('getHistorique');
      if(remote && Array.isArray(remote)) return remote;
      return local;
    },

    getUser(){
      try { return localStorage.getItem(LS_USER) || ''; } catch(e){ return ''; }
    },
    setUser(name){
      try { localStorage.setItem(LS_USER, name||''); } catch(e){}
    },
  };
})();
