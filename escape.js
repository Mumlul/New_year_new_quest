(() => {
  const $=id=>document.getElementById(id);
  const el={intro:$('escapeIntro'),video:$('escapeVideo'),videoStatus:$('escapeVideoStatus'),sound:$('escapeSound'),enter:$('escapeEnter'),game:$('escapeGame'),room:$('escapeRoomView'),view:$('escapeViewport'),panorama:$('escapePanorama'),roomStatus:$('escapeRoomStatus'),progress:$('escapeProgress'),lights:$('escapeLights'),attempts:$('escapeAttempts'),inspect:$('escapeInspectView'),image:$('escapeCloseupImage'),rebus:$('escapeRebus'),readable:$('escapeReadableRebus'),inspectLabel:$('escapeInspectLabel'),question:$('escapeQuestion'),description:$('escapeDescription'),form:$('escapeAnswerForm'),answer:$('escapeAnswer'),answerLabel:$('escapeAnswerLabel'),submit:$('escapeSubmit'),hint:$('escapeHint'),feedback:$('escapeFeedback'),returnRoom:$('escapeReturnRoom'),open:$('escapeOpenView'),next:$('footballGame')};
  const puzzles={
  "tv": {
    "name": "Телевизор",
    "image": "tv.png",
    "lines": [
      "📞 👻 🔪 😱"
    ],
    "answer": "Крик",
    "accept": [
      "крик",
      "scream"
    ],
    "hint": "«Какой твой любимый фильм ужасов?»",
    "desc": "На экране телевизора появилась странная последовательность символов.",
    "success": "Верно: Крик. Один из замков открыт."
  },
  "mirror": {
    "name": "Зеркало",
    "image": "mirror.png",
    "lines": [
      "🧸 👦🏻 🔪 🩸"
    ],
    "answer": "Чаки",
    "accept": [
      "чаки",
      "chucky",
      "детские игры",
      "childs play",
      "child’s play",
      "игрушка чаки"
    ],
    "hint": "Не все детские игрушки одинаково безопасны. Особенно рыжеволосые.",
    "desc": "На треснувшем зеркале проступило странное послание.",
    "success": "Верно: Чаки. Один из замков открыт."
  },
  "desk": {
    "name": "Письменный стол",
    "image": "desk.png",
    "lines": [
      "😴 💭 🎩 🧤 🔪"
    ],
    "answer": "Кошмар на улице Вязов",
    "accept": [
      "кошмар на улице вязов",
      "nightmare on elm street",
      "a nightmare on elm street",
      "фредди крюгер"
    ],
    "hint": "Если уснёшь, он придёт за тобой. У него очень необычная перчатка.",
    "desc": "Внутри старого конверта лежит записка с загадочными символами.",
    "success": "Верно: Кошмар на улице Вязов. Один из замков открыт."
  },
  "box": {
    "name": "Шкатулка",
    "image": "box.png",
    "lines": [
      "🤡 🚲 🧩 ⛓️ 🪚"
    ],
    "answer": "Пила",
    "accept": [
      "пила",
      "saw"
    ],
    "hint": "Кто-то очень хочет сыграть с тобой в одну игру.",
    "desc": "Внутри шкатулки находится последнее послание.",
    "success": "Верно: Пила. Один из замков открыт."
  },
  "door": {
    "name": "Центральная дверь",
    "image": "room.png",
    "lines": [
      "🐒 + 🔫 + 🦹‍♂️"
    ],
    "answer": "FACEIT",
    "accept": [
      "faceit",
      "фейсит",
      "фэйсит",
      "фейс ит",
      "фэйс ит"
    ],
    "hint": "Здесь ты встречаешь обезьян в своей команде иногда и жуликов и пятерых подозрительно талантливых игроков в противоположной.",
    "desc": "Ты справился со всеми фильмами ужасов. Но впереди тебя ждёт нечто гораздо страшнее...",
    "success": "Верно: FACEIT! Поздравляем! Ты пережил самый страшный хоррор из всех существующих. −25 ELO."
  }
};
  const order=['tv','mirror','desk','box'];
  const solved=new Set();
  let active=null,mistakes=0,watched=false,entered=false,lastRoomScroll=.5,drag=null,ignoreClick=false;
  const make=(tag,cls,text)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(text!==undefined)a.textContent=text;return a};
  const normalized=s=>s.toLowerCase().trim().replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/g,'');
  const allFour=()=>order.every(id=>solved.has(id));
  function page(which){for(const node of [$('detective'),el.intro,el.game,el.next])node.hidden=node!==which;document.body.classList.remove('in-court','in-detective');document.body.classList.add('in-escape');window.scrollTo({top:0,behavior:'instant'})}
  function backToDetective(){el.video.pause();el.intro.hidden=true;el.game.hidden=true;el.next.hidden=true;$('detective').hidden=false;document.body.classList.remove('in-escape');document.body.classList.add('in-detective');window.dispatchEvent(new Event('resize'));window.scrollTo({top:0,behavior:'instant'});}
  function soundLabel(){el.sound.textContent=el.video.muted?'Включить звук':'Выключить звук'}
  async function playIntro(reset=false){if(reset)el.video.currentTime=0;el.video.muted=false;soundLabel();try{await el.video.play()}catch(e){try{el.video.muted=true;soundLabel();await el.video.play()}catch(err){el.videoStatus.textContent='Нажми ▶ на видео для воспроизведения.'}}}
  function start(){if(entered){page(el.game);showRoom(false);return}page(el.intro);el.enter.disabled=!watched;el.videoStatus.textContent=watched?'Сообщение просмотрено. Можно входить.':'Просмотри ролик до конца';if(!watched)playIntro(true)}
  el.video.addEventListener('ended',()=>{watched=true;el.enter.disabled=false;el.videoStatus.textContent='Сообщение просмотрено. Можно входить.'});
  el.video.addEventListener('playing',()=>{if(!watched)el.videoStatus.textContent='Воспроизведение сообщения…'});
  el.video.addEventListener('error',()=>{el.videoStatus.textContent='Видео не загрузилось. Проверь подключение и перезагрузи страницу.'});
  el.video.addEventListener('volumechange',soundLabel);
  el.sound.addEventListener('click',()=>{if(el.video.muted){el.video.muted=false;if(!watched){el.video.currentTime=0;el.video.play().catch(()=>{})}}else el.video.muted=true;soundLabel()});
  function update(){const n=order.filter(x=>solved.has(x)).length;el.progress.textContent=n+' / 4 улик'+(solved.has('door')?' · выход открыт':allFour()?' · пароль двери':'');el.lights.replaceChildren();for(const id of order)el.lights.append(make('i',solved.has(id)?'green':''));el.lights.append(make('i','final'+(solved.has('door')?' green':allFour()?' ready':'')));el.attempts.textContent='Ошибки: '+mistakes;[...el.panorama.querySelectorAll('.escape-hotspot')].forEach(b=>{const id=b.dataset.room;b.classList.toggle('solved',solved.has(id));b.classList.toggle('ready',id==='door'&&allFour()&&!solved.has('door'));const marker=b.querySelector('span');marker.textContent=solved.has(id)?'✓':id==='door'?(allFour()?'?':'⌑'):'+'});[...el.panorama.querySelectorAll('.escape-room-lamps i')].forEach((lamp,i)=>lamp.classList.toggle('green',solved.has(order[i])));el.roomStatus.textContent=solved.has('door')?'−25 ELO':allFour()?'Четыре замка открыты. На двери появился последний пароль.':'Осмотри предметы. Четыре ребуса откроют замки двери.';}
  function showRoom(center=false){el.room.hidden=false;el.inspect.hidden=true;el.open.hidden=true;active=null;update();requestAnimationFrame(()=>{if(center)lastRoomScroll=.5;restoreRoom()})}
  function enter(){if(!watched)return;entered=true;el.video.pause();page(el.game);showRoom(true)}
  function showFeedback(text,kind){el.feedback.hidden=!text;el.feedback.className='escape-feedback'+(kind?' '+kind:'');el.feedback.textContent=text}
  function fillLines(node,lines){node.replaceChildren(...lines.map(line=>make('span','emoji-clue',line)))}
  function inspect(id){if(!puzzles[id])return;rememberRoom();if(id==='door'&&!allFour()){el.roomStatus.textContent='Дверь заперта. Осталось открыть замков: '+(4-order.filter(x=>solved.has(x)).length)+'.';return}if(id==='door'&&solved.has(id)){showOpen();return}
    active=id;const puzzle=puzzles[id];el.room.hidden=true;el.inspect.hidden=false;el.open.hidden=true;el.image.src='escape/'+puzzle.image;el.image.alt=puzzle.name;el.rebus.dataset.type=id;fillLines(el.rebus,puzzle.lines);fillLines(el.readable,puzzle.lines);el.inspectLabel.textContent=puzzle.name.toUpperCase();el.question.textContent=id==='door'?'Последний пароль':'Какой это фильм?';el.description.textContent=puzzle.desc;el.answerLabel.textContent=id==='door'?'Название платформы':'Название фильма';el.answer.placeholder=id==='door'?'Введи пароль':'Введи название фильма';el.answer.value='';el.form.hidden=false;el.hint.hidden=false;el.returnRoom.hidden=true;showFeedback('',null);if(solved.has(id))reveal(puzzle);window.scrollTo({top:0,behavior:'instant'})}
  function reveal(puzzle){el.form.hidden=true;el.hint.hidden=true;el.returnRoom.hidden=false;el.returnRoom.textContent=active==='door'?'Открыть дверь':'Вернуться в комнату';showFeedback(puzzle.success,'good')}
  function submit(e){e.preventDefault();if(!active||solved.has(active))return;const puzzle=puzzles[active],value=normalized(el.answer.value);if(!value)return;if(puzzle.accept.some(a=>normalized(a)===value)){solved.add(active);reveal(puzzle);update();}else{mistakes++;update();showFeedback('Неверно. Попробуй другую версию или возьми подсказку.','');el.answer.select()}}
  function showOpen(){el.room.hidden=true;el.inspect.hidden=true;el.open.hidden=false;active=null;update();window.scrollTo({top:0,behavior:'instant'})}
  function reset(){solved.clear();mistakes=0;lastRoomScroll=0;page(el.game);showRoom(true)}
  function next(){if(!solved.has('door'))return;window.storyStageComplete(3);}
  let previousRange=-1;
  function rememberRoom(){
    const range=el.view.scrollWidth-el.view.clientWidth;
    if(range>0&&range===previousRange)lastRoomScroll=Math.max(0,Math.min(1,el.view.scrollLeft/range));
  }
  function restoreRoom(){
    if(el.game.hidden||el.room.hidden)return;
    previousRange=Math.max(0,el.view.scrollWidth-el.view.clientWidth);
    el.view.scrollLeft=previousRange*lastRoomScroll;
    updatePan();
  }
  function updatePan(){const max=el.view.scrollWidth-el.view.clientWidth;$('escapeLeft').disabled=el.view.scrollLeft<=2;$('escapeRight').disabled=el.view.scrollLeft>=max-2}
  function shift(n){el.view.scrollBy({left:n*el.view.clientWidth*.55,behavior:'smooth'})}
  function startDrag(e){if(e.pointerType==='touch'||e.button!==0||e.target.closest('button'))return;drag={x:e.clientX,scroll:el.view.scrollLeft};el.view.classList.add('dragging');el.view.setPointerCapture?.(e.pointerId)}
  function moveDrag(e){if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>5)ignoreClick=true;el.view.scrollLeft=drag.scroll-dx}
  function stopDrag(){if(!drag)return;drag=null;el.view.classList.remove('dragging');setTimeout(()=>ignoreClick=false,0)}
  $('detectNext').addEventListener('click',()=>window.storyStageComplete(2));$('escapeIntroBack').addEventListener('click',()=>window.storyReturnMap());$('escapeBack').addEventListener('click',()=>window.storyReturnMap());el.enter.addEventListener('click',enter);el.form.addEventListener('submit',submit);el.hint.addEventListener('click',()=>{if(active)showFeedback(puzzles[active].hint,'hint')});$('escapeInspectBack').addEventListener('click',()=>showRoom(false));el.returnRoom.addEventListener('click',()=>{if(active==='door'&&solved.has('door'))showOpen();else showRoom(false)});$('escapeContinue').addEventListener('click',next);$('escapeReplay').addEventListener('click',reset);
  el.panorama.querySelectorAll('.escape-hotspot').forEach(b=>b.addEventListener('click',()=>{if(!ignoreClick)inspect(b.dataset.room)}));$('escapeLeft').addEventListener('click',()=>shift(-1));$('escapeRight').addEventListener('click',()=>shift(1));el.view.addEventListener('scroll',()=>{rememberRoom();updatePan()});el.view.addEventListener('pointerdown',startDrag);el.view.addEventListener('pointermove',moveDrag);el.view.addEventListener('pointerup',stopDrag);el.view.addEventListener('pointercancel',stopDrag);el.view.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();shift(e.key==='ArrowLeft'?-1:1)}});window.addEventListener('resize',restoreRoom);window.addEventListener('questlayout',restoreRoom);
  window.addEventListener('questreset',()=>{solved.clear();entered=false;watched=false;active=null;mistakes=0;lastRoomScroll=.5;previousRange=-1;el.video.pause();el.video.currentTime=0;el.enter.disabled=true;});
  window.startEscape=start;window.returnToEscape=()=>{el.next.hidden=true;document.body.classList.remove('in-football');page(el.game);showOpen()};
})();
