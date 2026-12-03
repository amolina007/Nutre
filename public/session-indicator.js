export function sessionPresentation(state,online=true){
 if(!online)return {state:'offline',label:'Sin conexión a internet. Abrir acceso de Nutre',symbol:'!'};
 if(state==='on')return {state:'on',label:'Nutre: sesión iniciada. Abrir mi cuenta',symbol:'✓'};
 if(state==='off')return {state:'off',label:'Nutre: sin sesión. Iniciar sesión',symbol:'−'};
 if(state==='error')return {state:'error',label:'Nutre: no se pudo comprobar la sesión. Abrir acceso',symbol:'!'};
 return {state:'loading',label:'Nutre: comprobando sesión. Abrir acceso',symbol:'…'};
}

// Core owns the shared account panel and its data-estado session signal.
// The local signal also works while that script loads or is unavailable.
export function mountSessionIndicator(button){
 let fallback='loading';
 const render=()=>{const info=sessionPresentation(button.dataset.estado||button.dataset.state||fallback,navigator.onLine);
  button.dataset.connection=info.state;
  button.setAttribute('aria-label',info.label);button.title=info.label;
  button.querySelector('.session-symbol').textContent=info.symbol;
  button.querySelector('.session-description').textContent=info.label;
 };
 new MutationObserver(render).observe(button,{attributes:true,attributeFilter:['data-estado','data-state']});
 window.addEventListener('online',render);window.addEventListener('offline',render);
 render();
 return state=>{fallback=state;render()};
}

// Load independently from the portal's cached application bundle.
if(typeof document!=='undefined'){
 const button=document.querySelector('#account');
 if(button)mountSessionIndicator(button);
}
