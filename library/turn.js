// Only animate a deliberate turn from the matching volume, never a shared URL.
(()=>{
  let turn;
  try {
    turn=JSON.parse(sessionStorage.getItem("book-turn"));
    sessionStorage.removeItem("book-turn");
  } catch {}
  const page=document.documentElement;
  const active=turn && location.hash==="#"+turn.id && Date.now()-turn.time<15000
    && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(active){
    page.style.setProperty("--book-inset",turn.inset);
    page.classList.add("enter-book");
    window.addEventListener("pageshow",()=>setTimeout(()=>page.classList.remove("enter-book"),1400),{once:true});
  }
  window.addEventListener("pagereveal",event=>{
    const transition=event.viewTransition;
    if(!transition)return;
    if(!active || event.activation?.navigationType==="traverse"){
      transition.skipTransition();
      return;
    }
    page.classList.add("turning");
    transition.finished.finally(()=>page.classList.remove("turning","enter-book"));
  });
})();
