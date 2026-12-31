(()=>{
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
const running=new WeakMap();
window.speak=(node,text)=>{
  running.get(node)?.();
  node.textContent=text;
  if(reduce.matches)return;
  node.setAttribute('aria-label',text);
  const a=document.createElement('span'),b=document.createElement('span');
  b.style.visibility='hidden';b.textContent=text;
  node.replaceChildren(a,b);
  let frame,start=performance.now();
  function finish(){cancelAnimationFrame(frame);node.textContent=text;running.delete(node)}
  function show(now){
    const len=Math.floor((now-start)/24);
    if(len>=text.length||!node.getClientRects().length)return finish();
    a.textContent=text.slice(0,len);b.textContent=text.slice(len);
    frame=requestAnimationFrame(show);
  }
  running.set(node,finish);
  frame=requestAnimationFrame(show);
};
document.addEventListener('click',e=>{
 const target=e.target.closest('#storyText,#courtSpeech,#footballHostSpeech');
 if(target)running.get(target)?.();
});
const menu=document.getElementById('winterMenu'),flakes=document.getElementById('blizzard');
for(let j=0;j<90;j++){
 const i=document.createElement('i');
 i.style.cssText='left:'+((j*71.56)%105)+'%;--size:'+(2+j%4)+'px;animation-duration:'+(8+j%13)+'s;animation-delay:-'+j*2.7+'s;opacity:'+(.35+(j%6)*.1);
 flakes.append(i)
}
menu.addEventListener('pointermove',e=>{
 if(e.pointerType==='mouse'&&!reduce.matches)menu.style.setProperty('--shift',Math.round((e.clientX/innerWidth-.5)*18)+'px');
});
const help=document.getElementById('winterHelp');
document.getElementById('howPlay').onclick=()=>help.showModal();
document.addEventListener('keydown',e=>{
 if(help.open||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('button,input,textarea'))return;
 const next=document.getElementById('storyNext');
 if((e.key==='Enter'||e.code==='Space')&&next.getClientRects().length&&document.getElementById('resetCancel').hidden){
   e.preventDefault();const node=document.getElementById('storyText');if(running.has(node))running.get(node)();else next.click()
 }
});
})();
