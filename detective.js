(() => {
  const $=id=>document.getElementById(id);
  const el={root:$('detective'),board:$('detectBoard'),cards:$('detectCards'),profile:$('detectProfile'),wires:$('detectWires'),count:$('detectCount'),meter:$('detectMeter'),score:$('detectScore'),dots:$('detectScoreDots'),result:$('detectResult'),rank:$('detectRank'),summary:$('detectSummary'),hint:$('detectSideHint'),dialog:$('detectDialog'),category:$('detectDialogCategory'),title:$('detectQuestionTitle'),text:$('detectQuestionText'),options:$('detectOptions'),reveal:$('detectReveal'),verdict:$('detectRevealVerdict'),fact:$('detectRevealFact'),comment:$('detectRevealComment'),return:$('detectReturn')};
  const boyFacts=[
    {"id":"taste","topic":"Гастрономический профиль","symbol":"◉","question":"Что я выберу, если на столе?","answers":["Огурцы","Помидоры","Одинаково люблю и то, и другое","Бутылочку алкоголя"],"correct":1,"fact":"Я люблю помидоры больше, чем огурцы, а с алкоголем это вообще я так то спортсмен.","comment":"Предпочтения установлены. Помидоры побеждают в этом деле."},
    {"id":"identity","topic":"Двойная жизнь","symbol":"?","question":"Под какой маской я скрываю свою тайную личность?","answers":["Бэтмен","Бог фейсита","Человек-паук","Месси"],"correct":2,"fact":"Я — Человек-паук!","comment":"Доказательство: у меня действительно есть костюм Человека-паука. Тайная личность раскрыта."},
    {"id":"sofa","topic":"Инцидент в гостиной","symbol":"!","question":"Какой компромат о тебе мне уже известен?","answers":["Ты пролил водку на диван подруги","Ты одевался как женщина что бы выйти на разборки","Ты выгонял меня из комнаты для записи РОБОТА","Ты смурф на фейсите"],"correct":0,"fact":"Ты пролил водку на диван одной подруги.","comment":"Особо секретное дело. Оказывается, этот инцидент не остался незамеченным."},
    {"id":"football","topic":"Футбольное досье","symbol":"⚽","question":"Какой единственный футбольный финт я знаю?","answers":["Финт Зидана без финта","Финт Зидана","Ножницы","Радуга"],"correct":3,"fact":"Единственный финт, который я знаю, — радуга.","comment":"Личное футбольное досье раскрыто."},
    {id:'future',topic:'Запись из будущего',symbol:'✦',question:'Если будет возможность, как бы я назвал сына?',answers:['Глеб','Игнат','Марк','Даниил'],correct:1,fact:'Если будет возможность, я назову сына Игнат.',comment:'Планы на будущее рассекречены. Запомни это имя.'}
  ];
  const girlFacts=[
    {id:'fear',topic:'Главный страх',question:'Чего я больше всего боюсь?',answers:['Остаться в темноте','Увидеть паука','Когда за мной бегут','Застрять в лифте'],correct:2,fact:'Больше всего я боюсь, когда за мной бегут.',comment:'Если хочешь меня догнать, лучше позови по имени.'},
    {id:'chocolate',topic:'Сладкая улика',question:'Какой шоколад я люблю больше всего?',answers:['Белый пористый','Молочный с орехами','Тёмный с апельсином','Белый с кокосом'],correct:0,fact:'Мой любимый шоколад — белый пористый.',comment:'Важная деталь для новогоднего подарка — пузырьки!'},
    {id:'eyes',topic:'Особая примета',question:'Какого цвета у меня глаза?',answers:['Карие','Голубые','Серые','Зелёные'],correct:3,fact:'У меня зелёные глаза.',comment:'В следующий раз можешь проверить сам.'},
    {id:'season',topic:'Время года',question:'Какое у меня любимое время года?',answers:['Осень','Зима','Весна','Лето'],correct:1,fact:'Моё любимое время года — зима.',comment:'Пожалуй, на базе Деда Мороза я бы задержалась.'},
    {id:'favorite',topic:'Два фаворита',question:'Кого я люблю больше — Шермана или Юки?',answers:['Шермана','Юки'],correct:0,fact:'Естественно, Шермана!',comment:'Юки, надеюсь, ты это не читаешь.'}
  ];
  const files=[boyFacts,girlFacts],items=files.flat(),tabs=[$('folderBoy'),$('folderGirl')];
  let file=0;
  const count=i=>files[i].filter(q=>answers.has(q.id)).length;
  function selectFile(i){
    file=i;
    el.profile.dataset.file=i?'girl':'boy';
    el.profile.querySelector('h3').textContent=i?'Досье девушки':'Досье друга';
    tabs.forEach((tab,k)=>tab.setAttribute('aria-pressed',String(i===k)));
    renderCards();updateScore();
  }
  tabs.forEach((tab,i)=>tab.addEventListener('click',()=>selectFile(i)));
  $('switchFile').addEventListener('click',()=>{selectFile(1-file);el.board.scrollIntoView({block:'nearest'})});
  let active=null,answers=new Map(),initialised=false,lastCard=null;
  const make=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node};
  function renderCards(){el.cards.replaceChildren();files[file].forEach((item,index)=>{const answer=answers.get(item.id);const card=make('button','detect-card'+(answer===undefined?'':answer===item.correct?' solved':' missed'));card.type='button';card.dataset.slot=index;card.dataset.fact=item.id;card.setAttribute('aria-label',item.topic+(answer===undefined?' — открыть улику':' — просмотреть результат'));card.append(make('span','detect-pin'));const top=make('span','detect-card-top');top.append(make('span','','УЛИКА '+String(index+1).padStart(2,'0')),make('span','detect-card-symbol',answer===undefined?item.symbol:answer===item.correct?'✓':'×'));if(answer===undefined){const icon=top.lastElementChild;icon.textContent='';icon.style.backgroundImage='url(frost/'+({taste:'food',identity:'eye',sofa:'case',football:'ball',future:'note',fear:'case',chocolate:'bar',eyes:'eye',season:'season',favorite:'heart'}[item.id])+'.png)'}card.append(top,make('h3','',item.topic));const status=make('span','detect-card-status');status.append(make('span','',answer===undefined?'Открыть':answer===item.correct?'Раскрыто верно':'Раскрыто'),make('span','',answer===undefined?'+':'✓'));card.append(status);card.addEventListener('click',()=>open(item.id,card));el.cards.append(card)});requestAnimationFrame(drawWires)}
  function drawWires(){if(el.root.hidden)return;const rect=el.board.getBoundingClientRect(),origin=el.profile.querySelector('.detect-pin').getBoundingClientRect();const ox=origin.left+origin.width/2-rect.left-el.board.clientLeft,oy=origin.top+origin.height/2-rect.top-el.board.clientTop;el.wires.replaceChildren();el.cards.querySelectorAll('.detect-card').forEach(card=>{const pin=card.querySelector('.detect-pin').getBoundingClientRect();const x=pin.left+pin.width/2-rect.left-el.board.clientLeft,y=pin.top+pin.height/2-rect.top-el.board.clientTop,dx=x-ox,dy=y-oy;const line=make('div','detect-wire'+(answers.has(card.dataset.fact)?' solved':''));line.style.left=ox+'px';line.style.top=oy+'px';line.style.width=Math.hypot(dx,dy)+'px';line.style.transform='rotate('+Math.atan2(dy,dx)+'rad)';el.wires.append(line)})}
  function updateScore(){const score=items.reduce((sum,item)=>sum+(answers.get(item.id)===item.correct?1:0),0);el.count.textContent=answers.size+' / '+items.length;el.meter.style.width=(answers.size/items.length*100)+'%';el.score.replaceChildren(document.createTextNode(String(score)),make('span','',' / '+items.length));el.dots.replaceChildren();for(const item of items){const a=answers.get(item.id);el.dots.append(make('span',a===undefined?'':a===item.correct?'good':'bad'))}tabs.forEach((tab,i)=>tab.querySelector('span').textContent=count(i)+'/5');
    el.profile.querySelector('.detect-profile-note').textContent=count(file)+' из 5 улик';
    const done=answers.size===items.length;
    $('switchFile').textContent=file?'Досье друга':'Досье девушки';
    $('switchFile').hidden=done;
    el.result.hidden=!done;el.hint.hidden=done;
    el.hint.textContent=count(file)===5?'Это досье раскрыто. Осталось проверить второе.':'Открой по пять улик в каждом досье и выбери свою версию.';
    if(done){
      el.rank.textContent=score===10?'Детектив высшей категории':score>=8?'Лучший друг года':score>=6?'Уверенный следователь':score>=1?'Детектив-стажёр':'Свидетель со стороны';
      el.summary.textContent='Оба досье раскрыты! Верных ответов: '+score+' из 10.';
    }
  }
  function renderQuestion(item){el.category.textContent=file?'ДОСЬЕ ДЕВУШКИ':'ДОСЬЕ ДРУГА';el.title.textContent=item.topic;el.text.textContent=item.question;el.options.replaceChildren();item.answers.forEach((a,i)=>{const b=make('button','detect-choice');b.type='button';b.append(make('span','',String(i+1)),make('span','',a));b.addEventListener('click',()=>choose(i));el.options.append(b)});el.reveal.hidden=true;el.return.hidden=true;if(answers.has(item.id))showReveal(item,answers.get(item.id))}
  function open(id,card){active=items.find(i=>i.id===id);if(!active)return;lastCard=card;renderQuestion(active);if(typeof el.dialog.showModal==='function'){if(!el.dialog.open)el.dialog.showModal();el.dialog.scrollTop=0}else el.dialog.setAttribute('open','');}
  function choose(index){if(!active||answers.has(active.id)||index<0||index>=active.answers.length)return;answers.set(active.id,index);showReveal(active,index);renderCards();updateScore();}
  function showReveal(item,index){[...el.options.querySelectorAll('button')].forEach((b,i)=>{b.disabled=true;if(i===item.correct)b.classList.add('correct');else if(i===index)b.classList.add('wrong')});const good=index===item.correct;el.reveal.classList.toggle('good',good);el.reveal.hidden=false;el.verdict.textContent=good?'ВЕРСИЯ ПОДТВЕРЖДЕНА':'ВЕРСИЯ НЕ ПОДТВЕРДИЛАСЬ';el.fact.textContent=item.fact;el.comment.textContent=item.comment;el.return.hidden=false;
    el.return.textContent=answers.size===10?'Посмотреть итог':count(file)===5?'Открыть второе досье':'Вернуться к доске';
    el.return.focus({preventScroll:true});el.reveal.scrollIntoView({block:'nearest'});}
  function close(){if(el.dialog.open&&el.dialog.close)el.dialog.close();else el.dialog.removeAttribute('open');active=null;const card=lastCard&&el.cards.querySelector('[data-fact="'+lastCard.dataset.fact+'"]');card?.focus({preventScroll:true});}
  function enter(){const court=$('mission');court.hidden=true;el.root.hidden=false;document.body.classList.remove('in-court');document.body.classList.add('in-detective');if(!initialised){initialised=true;selectFile(0)}else requestAnimationFrame(drawWires);window.scrollTo({top:0,behavior:'instant'});}
  function back(){close();el.root.hidden=true;$('mission').hidden=false;document.body.classList.remove('in-detective');document.body.classList.add('in-court');window.scrollTo({top:0,behavior:'instant'});}
  function replay(){close();answers.clear();selectFile(0);el.board.scrollIntoView({block:'start',behavior:'smooth'})}
  $('detectBack').addEventListener('click',()=>{close();window.storyReturnMap()});$('detectClose').addEventListener('click',close);el.return.addEventListener('click',()=>{
    close();
    if(answers.size===10){el.result.scrollIntoView({block:'center'});$('detectNext').focus({preventScroll:true})}
    else if(count(file)===5){selectFile(1-file);el.board.scrollIntoView({block:'nearest'})}
  });$('detectReplay').addEventListener('click',replay);el.dialog.addEventListener('click',e=>{if(e.target===el.dialog)close()});el.dialog.addEventListener('cancel',()=>{active=null});window.addEventListener('questlayout',drawWires);window.addEventListener('resize',()=>requestAnimationFrame(drawWires));if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>requestAnimationFrame(drawWires)).observe(el.board);
  document.addEventListener('keydown',e=>{if(!el.dialog.open||!active||e.repeat||e.altKey||e.ctrlKey||e.metaKey||!/^[1-4]$/.test(e.key))return;const b=el.options.querySelectorAll('button')[Number(e.key)-1];if(b&&!b.disabled)b.click()});
  window.addEventListener('questreset',()=>{active=null;lastCard=null;answers.clear();initialised=false;});
  window.startDetective=enter;
})();
