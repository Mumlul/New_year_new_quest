(()=>{
  const root=document.documentElement;
  let raf,settled;
  function measure(){
    const width=root.clientWidth, height=window.innerHeight;
    if(!width||!height)return;
    const landscape=width>height;
    root.dataset.layout=landscape?(height<=570?'wide':'landscape'):'portrait';
    root.style.setProperty('--screen-h',height+'px');
    window.dispatchEvent(new Event('questlayout'));
  }
  function queue(){
    cancelAnimationFrame(raf);
    raf=requestAnimationFrame(measure);
    clearTimeout(settled);
    settled=setTimeout(measure,300);
  }
  for(const name of ['orientationchange','resize','pageshow'])window.addEventListener(name,queue);
  window.visualViewport?.addEventListener('resize',queue);
  window.screen?.orientation?.addEventListener?.('change',queue);
  measure();
})();
