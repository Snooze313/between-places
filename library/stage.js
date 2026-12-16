(()=>{
  const stage=document.getElementById("collection");
  const find=selector=>stage.querySelector(selector);
  const rack=find(".rack"), dots=find(".pages");
  const count=bookCovers.length;
  let current=1, start, dragged=false;
  const books=bookCovers.map((cover,i)=>{
    const book=document.createElement("button");
    book.className="volume";
    book.dataset.country=cover.id;
    book.innerHTML=`<span class="binding"><span class="lettering"><strong>${cover.en}</strong>
      <span>${cover.cn}</span>${cover.native===cover.cn?"":'<bdi>'+cover.native+'</bdi>'}</span></span>`;
    book.onclick=()=>{
      if(dragged)return;
      if(i===current)location.assign("library.html#"+cover.id);
      else select(i);
    };
    const dot=document.createElement("button");
    dot.setAttribute("aria-label",cover.cn);
    dot.onclick=()=>select(i);
    dots.append(dot);
    rack.append(book);
    return book;
  });
  function select(i){
    current=(i+count)%count;
    const cover=bookCovers[current];
    history.replaceState(null,"","#library/"+cover.id);
    books.forEach((book,j)=>{
      const delta=(j-current+count+count/2)%count-count/2;
      book.dataset.slot=Math.max(-2,Math.min(2,delta));
      book.inert=Math.abs(delta)>1;
      book.tabIndex=delta===0?0:-1;
      book.setAttribute("aria-label",(delta===0?"打开":"切换到")+bookCovers[j].cn);
      if(Math.abs(delta)<=1)book.style.setProperty("--photo",'url("'+new URL(bookCovers[j].src,document.baseURI).href+'")');
      dots.children[j].setAttribute("aria-pressed",String(!delta));
    });
    find(".announcement").textContent=cover.cn+"，第 "+(current+1)+" 册，共 "+count+" 册";
  }
  function sync(){
    const [route,id]=location.hash.split("/");
    if(route==="#library"){
      if(!stage.open){
        if(!get("timeline").hidden)get("time-close").click();
        if(!get("log").hidden)get("exit-log").click();
        stage.showModal();
        document.body.classList.add("reading");
        window.dispatchEvent(new CustomEvent("library-view",{detail:true}));
      }
      const index=bookCovers.findIndex(v=>v.id===id);
      select(index<0?1:index);
    }else if(stage.open){
      stage.close();
      document.body.classList.remove("reading");
      window.dispatchEvent(new CustomEvent("library-view",{detail:false}));
    }
  }
  function leave(){
    history.replaceState(null,"",location.pathname+location.search);
    sync();
  }
  find(".home").onclick=find(".exit").onclick=leave;
  stage.oncancel=e=>{e.preventDefault();leave()};
  stage.querySelectorAll("[data-go]").forEach(button=>button.onclick=()=>{
    leave();
    get(button.dataset.go).click();
  });
  find(".prev").onclick=()=>select(current-1);
  find(".next").onclick=()=>select(current+1);
  stage.onkeydown=e=>{
    if(["ArrowLeft","ArrowRight"].includes(e.key)){
      e.preventDefault();
      select(current+(e.key==="ArrowRight"?1:-1));
      books[current].focus({preventScroll:true});
    }
  };
  rack.onpointerdown=e=>{dragged=false;start=e.clientX};
  rack.onpointercancel=()=>{start=null};
  rack.onpointerup=e=>{
    if(start!=null&&Math.abs(e.clientX-start)>36){
      dragged=true;
      select(current+(start>e.clientX?1:-1));
      setTimeout(()=>{dragged=false},300);
    }
    start=null;
  };
  window.addEventListener("hashchange",sync);
  sync();
})();
