const video=document.getElementById('intro'), overlay=document.getElementById('videoOverlay'), sound=document.getElementById('sound'), status=document.getElementById('videoStatus'), welcome=document.getElementById('welcome'), mission=document.getElementById('mission');
const template=document.getElementById('actions');
for(const id of ['desktopActions','mobileActions']) document.getElementById(id).append(template.content.cloneNode(true));
let ready=false;
function unlock(){ready=true;document.querySelectorAll('[data-start]').forEach(b=>b.disabled=false);document.querySelectorAll('[data-hint]').forEach(p=>p.textContent='Сообщение получено. Ты готов?');}
function soundLabel(){sound.textContent=video.muted?'Включить звук':'Выключить звук';}
function tryPlay(){video.play().catch(()=>{overlay.hidden=false;status.textContent='Нажми, чтобы посмотреть';});}
video.addEventListener('playing',()=>{overlay.hidden=true;status.textContent='Воспроизведение';});
video.addEventListener('pause',()=>{if(!video.ended){status.textContent='Видео на паузе';overlay.hidden=false;}});
video.addEventListener('ended',()=>{overlay.hidden=true;status.textContent='Просмотрено';unlock();});
video.addEventListener('error',()=>{status.textContent='Не удалось загрузить видео';overlay.hidden=false;});
video.addEventListener('volumechange',soundLabel);
overlay.addEventListener('click',()=>{video.muted=false;if(video.ended)video.currentTime=0;tryPlay();});
sound.addEventListener('click',()=>{if(video.muted){video.muted=false;video.currentTime=0;tryPlay();}else video.muted=true;soundLabel();});
document.querySelectorAll('[data-start]').forEach(b=>b.addEventListener('click',()=>{if(!ready)return;video.pause();welcome.hidden=true;mission.hidden=false;document.body.classList.add('in-court');window.startCourt();window.scrollTo({top:0,behavior:'instant'});document.getElementById('back').focus({preventScroll:true});}));
document.getElementById('back').addEventListener('click',()=>{window.storyReturnMap();});
soundLabel();
window.startCourtVideo=()=>{welcome.hidden=false;if(!ready)tryPlay();};
document.getElementById('welcomeMap').addEventListener('click',()=>window.storyReturnMap());
const snow=document.querySelector('.snow');
for(let i=0;i<32;i++){const f=document.createElement('span');f.className='flake';f.textContent='·';f.style.cssText='left:'+((i*37.27)%100)+'%;font-size:'+(9+i%9)+'px;animation-duration:'+(9+i%13)+'s;animation-delay:-'+i*1.13+'s';snow.append(f);}
window.addEventListener('questreset',()=>{
  ready=false;
  video.pause();
  video.currentTime=0;
  document.querySelectorAll('[data-start]').forEach(b=>b.disabled=true);
  document.querySelectorAll('[data-hint]').forEach(p=>p.textContent='Доступно после просмотра видео');
});
