(()=>{
'use strict';
const $=id=>document.getElementById(id);
const root=$('storyGame'), frame=$('storyFrame'), bg=$('storyBackground'), actors=$('storyActors'), weather=$('storyWeather'), pins=$('storyPins'), dlg=$('storyDialogue'), mapPanel=$('storyMapPanel'), loading=$('storyLoading');
const bases='story/', saveKey='hny-story-2027-v1';
const stages=[
 {name:'Новогодний суд',short:'Суд',description:'Спаси друзей от обвинений',x:80,y:26,steps:[{bg:'mountain_path',hero:'run',weather:'snow',motion:'pan',label:'Через заснеженные горы…',ms:2800},{bg:'courthouse_exterior',hero:'walk',weather:'snow',label:'У здания суда',ms:1700}],launch:()=>window.startCourtVideo()},
 {name:'Досье детектива',short:'Досье',description:'Расследуй тайны друзей',x:84,y:67,steps:[{bg:'rainy_city',hero:'run',weather:'rain',motion:'pan',label:'По улицам дождливого города…',ms:3000}],launch:()=>window.startDetective()},
 {name:'Комната страха',short:'Хоррор',description:'Разгадай ребусы и открой дверь',x:51,y:77,steps:[{bg:'city_hole',hero:'run',weather:'rain',motion:'approach',label:'Что это за провал?!',ms:2000},{bg:'falling_tunnel',hero:'falling',motion:'fall',label:'А-а-а-а!',ms:2200}],launch:()=>window.startEscape()},
 {name:'Футбольное шоу',short:'Шоу',description:'Угадай причёски футболистов',x:17,y:69,steps:[{bg:'studio_corridor',hero:'run',motion:'pan',label:'За кулисами телестудии…',ms:2800},{bg:'tv_stage',hero:'walk',label:'Выход в прямой эфир!',ms:1600}],launch:()=>window.startFootball()}
];
const counts={idle:4,walk:6,run:8,portal:4,falling:4,landing:4,talk:3,victory:4};
let state={intro:false,done:[],ending:false}, timer=null, generation=0, scene='intro';
try{const saved=JSON.parse(localStorage.getItem(saveKey));if(saved&&Array.isArray(saved.done)){state={intro:!!saved.intro,done:saved.done.filter((v,i,a)=>Number.isInteger(v)&&v>=1&&v<=4&&a.indexOf(v)===i),ending:!!saved.ending}}}catch{}
function save(){try{localStorage.setItem(saveKey,JSON.stringify(state))}catch{}}
function kill(){clearTimeout(timer);timer=null;generation++}
function showStory(){kill();if(document.body.classList.contains('in-court'))window.leaveCourt();for(const id of ['welcome','mission','detective','escapeIntro','escapeGame','footballGame'])$(id).hidden=true;for(const id of ['intro','escapeVideo'])$(id).pause();document.body.classList.remove('in-court','in-detective','in-escape','in-football');document.body.classList.add('in-story');root.hidden=false;window.scrollTo({top:0,behavior:'instant'});updateProgress()}
function updateProgress(){const progress=$('storyProgress');progress.replaceChildren();stages.forEach((s,i)=>{const dot=document.createElement('i');dot.className=state.done.includes(i+1)?'done':'';dot.title=s.name;progress.append(dot)});progress.setAttribute('aria-label','Пройдено '+state.done.length+' из 4')}
function sprite(who,pose,x,y,extra=''){const e=document.createElement('div');const n=who==='hero'?(counts[pose]||1):1;e.className='story-sprite '+who+' '+extra;e.style.setProperty('--x',x+'%');e.style.setProperty('--y',y+'%');e.style.setProperty('--sheet',n*100+'%');e.style.setProperty('--frames',n);e.style.setProperty('--last',n>1?(100*n/(n-1))+'%':'0%');e.style.setProperty('--speed',pose==='run'?'.7s':pose==='walk'?'.95s':'1.4s');e.style.backgroundImage='url("'+bases+(who==='hero'?'hero/'+pose:'npc/'+who+'/poses/'+pose)+'.png")';if(n>1)e.classList.add('animated');actors.append(e);return e}
function atmosphere(type){weather.replaceChildren();weather.className='story-weather '+(type||'');if(type==='snow'||type==='rain'){for(let i=0;i<38;i++){const e=document.createElement('i');e.style.setProperty('--left',((i*37.27)%100)+'%');e.style.setProperty('--delay',(-i*.37)+'s');e.style.setProperty('--duration',(type==='rain'?.6+(i%6)*.12:4+(i%7)*.8)+'s');e.style.setProperty('--size',(2+i%4)+'px');weather.append(e)}}}
function picture(name,fx='',motion=''){if(frame.dataset.place!==name&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 frame.animate?.([{opacity:.15},{opacity:1}],{duration:420,easing:'steps(9)'});
}
frame.dataset.place=name;root.dataset.screen=scene;frame.className='story-frame '+motion+' scene-'+name;bg.style.backgroundImage='url("'+bases+'bg/'+name+'.webp")';actors.replaceChildren();atmosphere(fx);pins.hidden=true;pins.replaceChildren();$('storySceneCaption').textContent='';}
function btn(label,fn){const b=$('storyNext');b.textContent=label;b.onclick=fn}
function portrait(who,emotion){const p=$('storyPortrait');p.hidden=!who;if(who)p.src=bases+(who==='hero'?'hero':'npc/'+who)+'/portraits/'+emotion+'.png'}
function dialogue({chapter='ПРОЛОГ',background,fx,people=[],who,emotion,name,heading='',text,label='Далее',next}){scene='dialogue';$('storyChapter').textContent=chapter;picture(background,fx);people.forEach(a=>sprite(...a));portrait(who,emotion);$('storySpeaker').textContent=name||'';$('storyHeading').textContent=heading;$('storyHeading').hidden=!heading;window.speak($('storyText'),text);dlg.hidden=false;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)dlg.animate?.([{opacity:.3,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:190,easing:'steps(5)'});mapPanel.hidden=true;loading.hidden=true;btn(label,next)}
const talkBase=(params)=>dialogue({background:'santa_base',fx:'fire',chapter:'ШТАБ ДЕДА МОРОЗА',...params});
function prologue(index=0){showStory();const next=()=>prologue(index+1);
 if(index===0)dialogue({background:'bedroom',people:[['hero','sleep',12,53,'sleeping']],name:'31 декабря · После учёбы',heading:'Новогодняя операция',text:'Последний учебный день позади. Наконец-то можно лечь на кровать и спокойно дождаться Нового года… Или нет?',label:'Начать приключение',next});
 else if(index===1)dialogue({background:'bedroom_portal',fx:'portal',people:[['hero','wake_up',12,53,'sleeping']],who:'hero',emotion:'surprised',name:'Ты',text:'Что за свет?! Кажется, прямо в комнате открылся портал…',label:'Что происходит?',next});
 else if(index===2){scene='travel';$('storyChapter').textContent='НЕИЗВЕСТНЫЙ ПОРТАЛ';picture('bedroom_portal','portal','portal-motion');sprite('hero','portal',24,23,'portal-hero');dlg.hidden=true;mapPanel.hidden=true;loading.hidden=false;$('storyTravelLabel').textContent='Портал затягивает тебя…';animateBar(1800);$('storySkip').onclick=next;timer=setTimeout(next,1800);}
 else if(index===3)talkBase({people:[['hero','landing',39,7],['santa','despair',69,9],['elf','panic',85,7]],who:'santa',emotion:'worried',name:'Дед Мороз',text:'Ох, наконец-то ты здесь! Прости за портал. У меня ужасные новости — я не уследил за твоим подарком.',next});
 else if(index===4)talkBase({people:[['hero','talk',35,7],['santa','talk',65,9],['elf','gift_list',83,7]],who:'elf',emotion:'panic',name:'Эльф',text:'Его стащил зелёный похититель подарков! Он спрятал следы по всему городу. Без твоей помощи мы не успеем к полуночи!',next});
 else if(index===5)talkBase({people:[['hero','idle',35,7],['santa','map',65,9],['elf','point',83,7]],who:'santa',emotion:'serious',name:'Дед Мороз',text:'Вот карта. На ней четыре испытания. Пройди их по порядку, собери все следы и верни подарок. Сначала — суд!',label:'Открыть карту',next:()=>{state.intro=true;save();showMap()}});
}
function isUnlocked(i){return i===0||state.done.includes(i)}
function showMap(){showStory();scene='map';$('storyChapter').textContent='КАРТА МИССИИ';picture('world_map');dlg.hidden=true;loading.hidden=true;mapPanel.hidden=false;pins.hidden=false;const all=state.done.length===4;$('storyMapText').textContent=all?'Все испытания пройдены. Возвращайся в штаб!':'Выбери доступную точку на карте. Следующее испытание откроется после завершения предыдущего.';
 const list=$('storyMapList');list.replaceChildren();
 function addPin(x,y,num,title,enabled,done,action){const b=document.createElement('button');b.type='button';b.className='story-pin '+(done?'complete':enabled?'available':'locked');b.style.left=x+'%';b.style.top=y+'%';b.disabled=!enabled;b.title=title;b.setAttribute('aria-label',title+(done?' — пройдено':enabled?' — доступно':' — закрыто'));const t=document.createElement('span');if(!enabled||done||num==='⌂')t.style.backgroundImage='url(frost/'+(!enabled?'lock':done?'tick':'house')+'.png)';else t.textContent=num;b.append(t);const l=document.createElement('small');l.textContent=title;b.append(l);b.onclick=action;pins.append(b)}
 addPin(18,25,'⌂','Штаб',true,false,()=>all?finale(0):baseVisit());
 stages.forEach((s,i)=>{const done=state.done.includes(i+1),open=isUnlocked(i);addPin(s.x,s.y,i+1,s.short,open,done,()=>travel(i));const b=document.createElement('button');b.type='button';b.className='story-map-card '+(done?'complete':open?'available':'locked');b.disabled=!open;b.onclick=()=>travel(i);const num=document.createElement('span');num.className='story-map-number';num.style.backgroundImage='url(frost/'+['court','case','key','tv'][i]+'.png)';const copy=document.createElement('span');const name=document.createElement('b');name.textContent=s.name;const desc=document.createElement('small');desc.textContent=done?'Пройдено · повторить':open?s.description:'Закрыто';copy.append(name,desc);b.append(num,copy);list.append(b)});
 if(all){const b=document.createElement('button');b.className='story-action final-action';b.type='button';b.textContent=state.ending?'Посмотреть финал снова':'Вернуться к Деду Морозу';b.onclick=()=>finale(0);list.append(b)}
}
function baseVisit(){showStory();talkBase({people:[['hero','idle',35,7],['santa','point',65,9],['elf','idle',83,7]],who:'santa',emotion:'happy',name:'Дед Мороз',text:'Продолжай путь! На карте отмечены все места, где могли остаться следы. Уже пройдено '+state.done.length+' из 4 испытаний.',label:'К карте',next:showMap})}
function animateBar(ms){const bar=$('storyTravelBar');bar.style.transition='none';bar.style.width='0%';void bar.offsetWidth;bar.style.transition='width '+ms+'ms linear';bar.style.width='100%'}
function travel(i){if(!isUnlocked(i))return;showStory();scene='travel';const stage=stages[i];let pos=0;const token=generation;const launch=()=>{if(token!==generation||scene!=='travel')return;kill();scene='game';root.hidden=true;document.body.classList.remove('in-story');stage.launch();};function step(){if(token!==generation)return;if(pos>=stage.steps.length){launch();return}const data=stage.steps[pos++];$('storyChapter').textContent='В ПУТИ · '+String(i+1).padStart(2,'0');picture(data.bg,data.weather,data.motion||'');sprite('hero',data.hero,data.motion==='fall'?50:data.motion==='approach'?28:44,data.motion==='fall'?35:5,data.motion==='fall'?'falling-hero':data.motion==='approach'?'approach-hero':data.hero==='walk'?'walking-hero':'running-hero');dlg.hidden=true;mapPanel.hidden=true;loading.hidden=false;$('storyTravelLabel').textContent=data.label;animateBar(data.ms);$('storySkip').onclick=launch;timer=setTimeout(step,data.ms)}step()}
function finale(i){showStory();const next=()=>finale(i+1);const people=[['hero','idle',25,7],['villain','recoil',50,7],['santa','point',76,9],['elf','idle',88,7]];
 if(i===0)talkBase({chapter:'ФИНАЛ',people,who:'villain',emotion:'surprised',name:'Похититель подарков',text:'Что?! Ты прошёл и суд, и расследование, и комнату страха, и даже футбольное шоу? Ладно. Сдаюсь!',label:'Вернуть подарок',next});
 else if(i===1)talkBase({chapter:'ФИНАЛ',people:[['hero','interact',25,7],['villain','return_gift',49,7],['santa','victory',75,9],['elf','clap',88,7]],who:'villain',emotion:'embarrassed',name:'Похититель подарков',text:'Держи свой подарок. С Новым годом… И больше не буду спорить с тобой на футбольные темы.',next});
 else {state.ending=true;save();talkBase({chapter:'МИССИЯ ВЫПОЛНЕНА',people:[['hero','gift',35,7],['santa','give_gift',66,9],['elf','clap',85,7]],who:'santa',emotion:'happy',name:'Дед Мороз',heading:'Подарок возвращён!',text:'Ты спас Новый год! Все четыре испытания позади. Пусть 2027-й принесёт тебе столько же ярких приключений — только без украденных подарков. С Новым годом!',label:'К карте',next:showMap})}
}
window.storyReturnMap=()=>showMap();
window.storyStageComplete=n=>{if(Number.isInteger(n)&&n>=1&&n<=4&&!state.done.includes(n)){state.done.push(n);save()}showMap()};
const cancelReset=$('resetCancel');
function cancelRestart(){
  if(cancelReset.hidden)return;
  cancelReset.hidden=true;
  showMap();
  $('storyReset').focus?.();
}
$('storyReset').onclick=()=>{
  if(scene!=='map')return;
  dialogue({chapter:'НОВАЯ ИГРА',background:'world_map',name:'Карта путешествия',
    heading:'Начать заново?',text:'Все четыре испытания и открытые точки сбросятся. Ты вернёшься в спальню в начале истории.',
    label:'Сбросить и начать',next:()=>{
      if(cancelReset.hidden)return;
      cancelReset.hidden=true;
      state={intro:false,done:[],ending:false};
      try{localStorage.removeItem(saveKey)}catch{save()}
      window.dispatchEvent(new Event('questreset'));
      prologue(0);
      $('storyNext').focus?.({preventScroll:true});
    }});
  cancelReset.hidden=false;
  cancelReset.focus?.();
};
cancelReset.onclick=cancelRestart;
document.addEventListener('keydown',e=>{if(e.key==='Escape')cancelRestart()});
const title=$('winterMenu');
function menu(){
  kill();
  root.hidden=true;title.hidden=false;document.body.classList.add('at-title');
  $('beginQuest').textContent=state.intro?'Продолжить':'Начать игру';
  $('beginQuest').onclick=()=>{
    title.hidden=true;document.body.classList.remove('at-title');
    if(state.intro)showMap();else prologue();
  };
}
$('toMenu').onclick=menu;
menu();
})();
