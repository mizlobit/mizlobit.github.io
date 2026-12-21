const featured=[0,5,7,9,13,6,4,8]
const drafts={
1:['#ff8955','Пожарная безопасность','Содержание инструкции','Материалы|Смолы и отвердители|Растворители|Хранение материалов','Рабочая зона|Участок формования|Шлифовка|Склад','Персонал|Вводный инструктаж|Ответственные|Журнал ознакомления'],
2:['#68b8ff','Easy Rent','Прокат · Паттайя','Парк|Honda Click · свободен|Yamaha NMAX · в аренде|Honda PCX · сервис','Брони|10:00 · Выдача Click|14:30 · Возврат NMAX|17:00 · Осмотр','Сервис|Пробег · 3 420 км|Смена масла|История ремонта'],
3:['#52d895','Easy Cafe','Зал · Смена 01','Столы|01 · 2 гостя|02 · свободен|03 · ждут счёт','Заказ|Капучино × 2 · 160 ฿|Круассан · 95 ฿|Итого · 255 ฿','Кухня|Новые · 3|Готовятся · 2|К выдаче · 1'],
10:['#64d5fe','Битрикс24','Разбор предложения','Письмо|Siemens · 3 шт.|6ES7405-0KA02-0AA0|390 USD за штуку','Поля CRM|Код · 6ES7405-0KA02-0AA0|Количество · 3|Сумма · 1 170 USD','Проверка|Артикул распознан|Валюта · USD|1 позиция к импорту'],
11:['#40dbb4','Журнал визитов','Импорт в CRM','Журнал|15:30 · Визит 012|Услуга · Стрижка|Мастер 02','Сверка|Код услуги · 018|Клиент · 012|Мастер · 02','Импорт|Формат CSV|3 поля сверены|1 запись готова'],
12:['#edbf73','Ужин на двоих','Бюджет · 5 000 ฿','Меню|Стейк × 2 · 2 600 ฿|Тартар · 490 ฿|Напитки · 900 ฿','Счёт|Заказ · 3 990 ฿|Сервис и налог · 706,23 ฿|Остаток · 303,77 ฿'],
14:['#bf94ff','VIBELAB','Лаборатория проектов','Кейсы|CRM и продажи|Виртуальные помощники|Обработка данных','Демо|Разбор предложения|Импорт визитов|Запись контакта'],
15:['#a9e87a','Практика с ИИ','Программа курса','Уроки|01 · Первые запросы|02 · Работа с файлами|03 · Свой помощник','Практика|Разобрать прайс|Собрать таблицу|Сделать презентацию'],
16:['#e8be85','Таиланд','Торговый представитель','Услуги|Поиск поставщика|Переговоры|Сопровождение сделки','Запрос|Наименование товара|Объём партии|Город доставки'],
17:['#ff97be','Visual Creator','Студия изображений','Формат|Обложка · 4:5|История · 9:16|Афиша · А4','Стиль|Кино|Предметная съёмка|Сюрреализм','Настройки|Фон|Освещение|Текст на фото'],
18:['#5ce2d4','Tai News','Лента новостей','Регион|Паттайя|Бангкок|Пхукет','Темы|Транспорт|События|Туризм'],
19:['#bb9df9','NL Diary','Записная книжка','Сегодня|10:30 · Звонок|12:00 · Встреча|16:15 · Напоминание','Контакты|Новые|В работе|Архив'],
20:['#fa82ba','NL Motion','Сценарий ролика','Сцены|01 · Заставка|02 · Продукт|03 · Приглашение','Слои|Типографика|Графика|Переходы'],
21:['#ceb2f8','NL International','Кабинет партнёра','Подборки|Уход за волосами|Подарочные наборы|Уход за кожей','Команда|Личный объём|Объём группы|Квалификации'],
22:['#e6d3ad','Threads Assistant','Помощник по обращениям','Лента|Поиск по теме|Сохранённые|Черновики','Ответ|Контекст|Текст ответа|Ручная проверка'],
23:['#67c6ff','Pattaya Immigration','План визита','Календарь|Выбор месяца|Праздничные дни|Мои даты','Визит|Отделение|Список документов|Напоминание'],
24:['#66e1b1','Консультации','Личный кабинет','Запись|Выбор специалиста|Дата и время|Подтверждение','Кабинет|Мои встречи|Видеозвонок|Оплата'],
25:['#feb0aa','NL · Поиск','Подбор партнёров','Критерии|Сфера деятельности|География|Темы публикаций','Подборка|Новые профили|Избранное|Заметки']
}
let current=0
const tag=i=>i===0?'PME · обезличенное демо':drafts[i]?'Эскиз меню':'Превью интерфейса'
function menu(i,tab=0){
let [color,name,note,...pages]=drafts[i],rows=pages[tab].split('|')
return '<div class="mock" style="--tone:'+color+'"><small>ЭСКИЗ &nbsp; / &nbsp; '+String(i+1).padStart(2,'0')+'</small><strong>'+name+'</strong><em>'+note+'</em><nav>'+pages.map((p,j)=>'<button data-tab="'+j+'" aria-pressed="'+(j===tab)+'">'+p.split('|')[0]+'</button>').join('')+'</nav><div class="mocklist">'+rows.slice(1).map((r,j)=>'<div><b>0'+(j+1)+'</b>'+r+'</div>').join('')+'</div><div class="stripes"></div></div>'
}
function paint(el,i){
let n=featured.indexOf(i)
el.innerHTML=drafts[i]?menu(i):n?'<iframe sandbox="allow-same-origin" loading="lazy" title="Превью '+data[i][1]+'" tabindex="-1" src="'+n+'.html"></iframe>':document.getElementById('pme').innerHTML
if(el!==big&&drafts[i])el.querySelector('.mock').inert=true;let frame=el.querySelector('iframe')
if(frame)frame.style.transform='scale('+el.clientWidth/390+')'
if(el===big)el.onclick=e=>{if(e.target.dataset.tab!==undefined)el.innerHTML=menu(i,+e.target.dataset.tab)}
el.classList.remove('enter');void el.offsetWidth;el.classList.add('enter')
}
const sequence=[0,4,5,1,2,3,7,9,13,6,8,...Object.keys(drafts).map(Number).filter(x=>x>3)]
function slide(step){
let len=sequence.length
preview.style.setProperty('--from',step<0?'-20px':'20px');current=(current+step+len)%len
let i=sequence[current];paint(preview,i)
counter.innerHTML=String(current+1).padStart(2,'0')+'<small>из '+len+'</small>'
dial.style.setProperty('--progress',(current+1)*100/len+'%')
captionName.textContent=data[i][1];kind.textContent=tag(i)
}
function enlarge(i=sequence[current]){zoomTitle.textContent=data[i][1]+' · '+tag(i);zoom.showModal();paint(big,i)}
const ro=new ResizeObserver(entries=>entries.forEach(({target})=>{let f=target.querySelector('iframe');if(f)f.style.transform='scale('+target.clientWidth/390+')'}))
ro.observe(preview);ro.observe(big)
let startX
preview.ontouchstart=e=>startX=e.touches[0].clientX
preview.ontouchend=e=>{let d=startX-e.changedTouches[0].clientX;if(Math.abs(d)>45)slide(Math.sign(d))}

const motionOK=matchMedia('(prefers-reduced-motion: no-preference)')
const reveal='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){
   reveal.unobserve(e.target)
   if(motionOK.matches&&e.target.animate)e.target.animate([{opacity:0,transform:'translateY(42px) scale(.96)'},{opacity:1,transform:'none'}],{duration:680,easing:'cubic-bezier(.18,.8,.28,1)',delay:Math.round(e.target.offsetLeft/innerWidth*180),fill:'backwards'})
 }
},{rootMargin:'0px 0px 35px'}):null
function renderGrid(){
 reveal?.disconnect()
 for(const row of list.querySelectorAll('.row'))reveal?.observe(row)

for(let el of list.querySelectorAll('.thumb')){let i=+el.dataset.id;paint(el,i);ro.observe(el)}
}
filter(0);slide(0)
function unfold(){list.classList.remove('brief');allCases.hidden=true}
function examples(k){filter(k);document.querySelector('#work').scrollIntoView()}
const panel=document.querySelector('#converter .demoBar')
const stages=[...panel.querySelectorAll('.flow button')]
const messages=['Письмо поставщика\nКабель КГ-10, 20 м по 150 ₽','Разбор строки\nАртикул КГ-10 · 20 м × 150 ₽','Готово к импорту\nКГ-10   /   20 м   /   3 000 ₽']
let timers=[], auto
function stopDemo(){timers.forEach(clearTimeout);timers=[];auto?.disconnect()}
function step(i){
 stages.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 panel.style.setProperty('--done',((i+1)*100/3)+'%')
 panel.querySelector('#progressNum').textContent='0'+(i+1)
 const text=panel.querySelector('#example')
 text.textContent=messages[i]
 if(motionOK.matches)text.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:380})
}
function playDemo(){
 stopDemo();step(0)
 timers=[setTimeout(()=>step(1),1900),setTimeout(()=>step(2),4100)]
}
stages.forEach((button,i)=>button.onclick=()=>{stopDemo();step(i)})
panel.querySelector('#replay').onclick=playDemo
detail.addEventListener('close',stopDemo)
const tasksList=[
[0,'Кто ответит клиенту после смены?','Соберу обращения в CRM. У каждой заявки будут статус, ответственный и следующий шаг.','Менеджер открывает смену и сразу видит, кто ждёт ответа или выдачи.','наладить учёт заявок'],
[4,'Каждый день спрашивают цены?','Соберу сайт с фото, ценами и вариантами заказа. Для кафе добавлю меню по QR-коду на нескольких языках.','Гость сам выбирает блюда на своём языке. Команде остаётся принять заказ.','показать цены и упростить заказ на сайте'],
[10,'Переносите прайсы вручную?','Настрою разбор писем поставщиков. Конвертер разнесёт артикулы, цены и количество по столбцам.','Менеджер проверяет спорные строки и загружает готовую таблицу в CRM.','автоматизировать обработку документов'],
[17,'На каждый баннер пишете новое задание?','Настрою ИИ-помощника под ваш стиль. Он предложит варианты оформления по фото товара и подготовит описание для генерации.','Вы выбираете идею и получаете готовое задание для создания изображения.','внедрить ИИ для подготовки рекламных материалов']
]
const choices=[...document.querySelectorAll('#tasks .flow button')]
const answer=document.querySelector('.scenarioBody')
const caseBtn=document.getElementById('caseLink')
function chooseTask(n){
 const [id,q,solution,result,intent]=tasksList[n]
 choices.forEach((el,k)=>el.setAttribute('aria-pressed',String(n===k)))
 answer.querySelector('h3').textContent=q
 answer.querySelector('p').textContent=solution
 answer.querySelector('span').textContent=result
 caseBtn.textContent='Посмотреть пример · '+data[id][1]+' ↗︎'
 caseBtn.onclick=()=>show(id)
 document.getElementById('consult').href='https://t.me/demakovmikhail'+'?text='+encodeURIComponent('Михаил, здравствуйте! Хочу '+intent+'. Подскажите, с чего начать, сколько времени это займёт и сколько будет стоить?')
 current=sequence.indexOf(id);slide(0)
 if(motionOK.matches)answer.animate?.([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260})
}
choices.forEach((el,i)=>el.onclick=()=>chooseTask(i))
chooseTask(0)
if(motionOK.matches && 'IntersectionObserver' in window){
 const panels=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting){
  panels.unobserve(target)
  target.animate?.([{opacity:.25,transform:'perspective(900px) translateY(30px) rotateX(6deg)'},{opacity:1,transform:'none'}],{duration:600,delay:Math.floor(target.offsetLeft/innerWidth*200),easing:'cubic-bezier(.18,.79,.24,1)',fill:'backwards'})
 }
 },{threshold:.06})
 document.querySelectorAll('.offers article,.steps>div,#process details,.contact-panel').forEach(el=>panels.observe(el))
}

const effortFields=[...document.querySelectorAll('#effort input')]
function calculateEffort(){
 const [count,minutes,days]=effortFields.map(input=>{
  input.previousElementSibling.value=input.value
  return Number(input.value)
 })
 const total=count*minutes*days
 const duration=[Math.floor(total/60)?Math.floor(total/60)+' ч':'',total%60?total%60+' мин':''].filter(Boolean).join(' ')
 document.getElementById('hoursOp').textContent=duration
 document.getElementById('estimate').href='https://t.me/demakovmikhail' + '?text=' + encodeURIComponent('Михаил, здравствуйте! На повторяющуюся задачу уходит '+duration+' в месяц ('+count+' × '+minutes+' мин × '+days+' дн.). Хочу понять, что можно автоматизировать и сколько это будет стоить.')
}
effortFields.forEach(field=>field.addEventListener('input',calculateEffort))
calculateEffort()
