// Loaded before styles so the saved appearance is applied before the first paint.
(()=>{
  const key='fieldiq-theme',root=document.documentElement,system=matchMedia('(prefers-color-scheme: dark)');
  const valid=value=>value==='dark'||value==='light'?value:null;
  let preference=null;
  try{preference=valid(localStorage.getItem(key));}catch{}
  function apply(){
    const dark=(preference??(system.matches?'dark':'light'))==='dark';
    root.dataset.theme=dark?'dark':'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#141720':'#5b0a8a');
    document.querySelectorAll('[data-theme-toggle]').forEach(button=>{
      button.setAttribute('aria-pressed',String(dark));
      button.title=dark?'Ativar modo claro':'Ativar modo escuro';
    });
    window.dispatchEvent(new Event('fieldiq:theme-changed'));
  }
  apply();
  document.addEventListener('DOMContentLoaded',apply,{once:true});
  document.addEventListener('click',event=>{
    if(!event.target.closest('[data-theme-toggle]'))return;
    preference=root.dataset.theme==='dark'?'light':'dark';
    try{localStorage.setItem(key,preference);}catch{}
    apply();
  });
  system.addEventListener('change',()=>{if(!preference)apply();});
  window.addEventListener('storage',event=>{
    if(event.key!==key&&event.key!==null)return;
    preference=valid(event.newValue);apply();
  });
})();
