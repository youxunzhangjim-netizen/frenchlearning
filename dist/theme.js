(()=>{let theme='light';try{const data=JSON.parse(localStorage.getItem('atelierFrenchV7')||'null');if(data?.prefs?.theme==='dark')theme='dark'}catch{}document.documentElement.dataset.theme=theme})();
