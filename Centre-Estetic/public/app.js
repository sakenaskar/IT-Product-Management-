'use strict';
const $=(q,root=document)=>root.querySelector(q), $$=(q,root=document)=>[...root.querySelectorAll(q)];
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
 tooth:'<path d="M12 5.5C9 3 4 2.8 3.2 7.5c-.5 3.5 1.2 6.2 2 10 .5 2.5 2 3.3 3 .7l1.5-4.5c.5-1.5 4-1.5 4.5 0l1.5 4.5c1 2.7 2.5 1.7 3-.7.8-3.8 2.6-6.5 2-10C20 3 15 3 12 5.5Z"/><path d="M9 6.8c2 1 4 1 6 0"/>',
 spark:'<path d="M12 2 9 9 2 12l7 3 3 7 3-7 7-3-7-3-3-7Z"/><path d="M19 3v4M17 5h4"/>',
 shield:'<path d="m12 3 8 3v6c0 4.5-4 7.7-8 9-4-1.3-8-4.5-8-9V6l8-3Z"/><path d="m8.5 12 2.3 2.3 4.7-5"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18M8 15h2M14 15h2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
 users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14c2 .5 3 2 3 4v2"/>',
 pin:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 heart:'<path d="M20 5c-2-2-5-1-8 2-3-3-6-4-8-2-5 5 0 11 8 16 8-5 13-11 8-16Z"/>',
 braces:'<path d="M4 6v12m16-12v12M4 12h16M8 9h3v6H8zm5 0h3v6h-3z"/>',
 implant:'<path d="M6 4c0-1 2-2 6-2s6 1 6 2v5c0 1-1 2-3 2v7l-3 4-3-4v-7c-2 0-3-1-3-2V4ZM9 14l6 2m-6 1 6 2"/>',
 child:'<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M8 14c2 3 6 3 8 0"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 chat:'<path d="M21 11a8 8 0 0 1-8 8H8l-5 3 1-6a8 8 0 0 1 8-13h1a8 8 0 0 1 8 8Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 list:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 17h.01"/>',
 logout:'<path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5M14 8l4 4-4 4M8 12h10"/>',
 chevron:'<path d="m9 18 6-6-6-6"/>',
 left:'<path d="m15 18-6-6 6-6"/>',
 alert:'<path d="M12 3 2 20h20L12 3ZM12 9v4M12 16h.01"/>',
 phone:'<path d="M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c-1 5-9 0-12-3S1 4 5 3Z"/>',
 refresh:'<path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7"/>',
 edit:'<path d="m16 3 5 5-12 12H4v-5L16 3Zm-2 2 5 5"/>',
 send:'<path d="m3 4 18 8-18 8 4-8-4-8Zm4 8h14"/>'
};
const icon=(k,cls='')=>'<svg class="icon '+cls+'" viewBox="0 0 24 24" aria-hidden="true">'+(paths[k]||paths.tooth)+'</svg>';
const brand=()=>'<a href="#home" data-act="home" class="brand" aria-label="Centre Estetic — главная"><div class="brand-mark">'+icon('tooth')+'</div><span>Центр Естетик</span></a>';
const SERVICES=[
 {id:'consult',name:'Консультация',desc:'Осмотр, диагностика и обсуждение плана лечения.',price:0,icon:'user',doc:'d1'},
 {id:'therapy',name:'Лечение кариеса',desc:'Восстановление здоровья и естественной формы зуба.',price:8000,icon:'tooth',doc:'d1'},
 {id:'clean',name:'Профессиональная чистка',desc:'Удаление налёта и зубного камня, полировка.',price:12000,icon:'spark',doc:'d1'},
 {id:'ortho',name:'Ортодонтия',desc:'Консультация по брекетам и элайнерам.',price:250000,icon:'braces',doc:'d3'},
 {id:'implant',name:'Имплантация',desc:'Консультация по восстановлению утраченных зубов.',price:180000,icon:'implant',doc:'d2'},
 {id:'surgery',name:'Хирургия',desc:'Консультация и планирование удаления зубов.',price:10000,icon:'shield',doc:'d2'},
 {id:'prost',name:'Протезирование',desc:'Консультация по коронкам и винирам.',price:60000,icon:'tooth',doc:'d4'},
 {id:'kids',name:'Детская стоматология',desc:'Знакомство с врачом и забота о детской улыбке.',price:7000,icon:'child',doc:'d5'},
 {id:'white',name:'Отбеливание',desc:'Консультация по эстетике и осветлению эмали.',price:45000,icon:'spark',doc:'d1'}
];
const DOCS=[
  {
    "id": "d1",
    "name": "Иванова Анна Сергеевна",
    "specialty": "Терапевт-стоматолог",
    "exp": "Стаж 12 лет",
    "img": "doctor-1.png"
  },
  {
    "id": "d2",
    "name": "Петров Дмитрий Олегович",
    "specialty": "Хирург-имплантолог",
    "exp": "Стаж 15 лет",
    "img": "doctor-2.png"
  },
  {
    "id": "d3",
    "name": "Ким Александр Викторович",
    "specialty": "Ортодонт",
    "exp": "Стаж 9 лет",
    "img": "doctor-3.png"
  },
  {
    "id": "d4",
    "name": "Сидорова Мария Ивановна",
    "specialty": "Ортопед",
    "exp": "Стаж 11 лет",
    "img": "doctor-4.png"
  },
  {
    "id": "d5",
    "name": "Смирнова Елена Павловна",
    "specialty": "Детский стоматолог",
    "exp": "Стаж 8 лет",
    "img": "doctor-5.webp"
  }
];
const FAQ=[
 {q:'Как записаться на приём?',a:'Выберите услугу, врача, дату и свободное время. После отправки заявки вы получите номер для отслеживания статуса.',keys:'запис записаться запись как бронь прием приём'},
 {q:'Как узнать статус заявки?',a:'Нажмите «Статус записи» и введите номер CE-…. После решения менеджера статус обновится автоматически.',keys:'статус номер проверить подтвержд отслеж'},
 {q:'Можно ли перенести запись?',a:'Да. Менеджер предложит другое свободное время. Вы увидите новый вариант в карточке записи и сможете принять его или отменить заявку.',keys:'перенос переносить перенести поменять изменить перенес другое время'},
 {q:'Как отменить запись?',a:'Откройте «Статус записи», найдите заявку по номеру и нажмите «Отменить запись». Освободившееся время снова станет доступным.',keys:'отмен отменить отказаться'},
 {q:'Сколько длится приём?',a:'Для записи выделен один час. Точную продолжительность процедуры уточняйте у врача.',keys:'длит сколько продолжительность минут час'},
 {q:'Как посмотреть цены?',a:'Ориентировочные цены указаны в разделе услуг. Точная стоимость определяется после консультации.',keys:'цен стоимост оплат прайс тенге стоимость'},
 {q:'Когда работает клиника?',a:'Приём с понедельника по субботу с 09:00 до 19:00. Воскресенье — выходной.',keys:'режим работает открыто график часы воскресенье'},
 {q:'Можно ли выбрать врача?',a:'Да, в форме записи отображаются специалисты, которые оказывают выбранную услугу.',keys:'врач специалист выбрать'},
 {q:'Что делать, если моё время заняли?',a:'Если другой пациент уже подтвердил это время, менеджер предложит новый слот. Проверьте статус заявки.',keys:'занят конфликт слот'},
 {q:'Нужна ли регистрация для записи?',a:'Можно записаться без регистрации и сохранить номер заявки. В личном кабинете доступны все записи, оформленные после входа.',keys:'регистрац аккаунт вход'},
 {q:'Что значит «Ожидает»?',a:'Заявка принята и ждёт решения менеджера. Это ещё не подтверждённая запись.',keys:'ожида pending'},
 {q:'Что значит «Подтверждена»?',a:'Менеджер подтвердил время приёма. Оно больше недоступно для других пациентов.',keys:'confirmed подтверждена'},
 {q:'Есть ли запись в тот же день?',a:'Вы можете выбрать только доступный будущий слот в календаре.',keys:'сегодня ближайш ближайший'},
 {q:'Могу ли я оплатить онлайн?',a:'Онлайн-оплата недоступна. Вопрос об оплате можно передать менеджеру.',keys:'оплата онлайн оплатить картой'},
 {q:'Какие данные нужны для записи?',a:'Укажите имя и телефон. Медицинские сведения для записи не нужны.',keys:'данные телефон имя безопасность'}
];
const TIMES=['09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'];
const STATUS={Pending:'Ожидает',Confirmed:'Подтверждена',Cancelled:'Отменена',Rescheduled:'Перенос предложен',Conflict:'Требуется перенос'};
const fmtPrice=n=>n===0?'Бесплатно':'от '+n.toLocaleString('ru-RU')+' ₸';
const svc=id=>SERVICES.find(s=>s.id===id)||SERVICES[0], doc=id=>DOCS.find(d=>d.id===id)||DOCS[0];
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const parse=d=>new Date(d+'T12:00:00');
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const today=()=>iso(clinicNow());
const dateLabel=(d,opts={day:'numeric',month:'short'})=>parse(d).toLocaleDateString('ru-RU',opts);
const fullDate=d=>dateLabel(d,{weekday:'long',day:'numeric',month:'long'});
const openDay=(start=0)=>{let date=addDays(clinicNow(),start);while(date.getDay()===0)date=addDays(date,1);return iso(date)};
const nowStamp=()=>new Date().toISOString();
const stamp=t=>new Date(t).toLocaleString('ru-RU',{timeZone:'Asia/Almaty',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
let profile=null,staff=false,page='home',staffTab='overview',filter='all',search='',weekOffset=0,calendarDoctor='all';
let booking=null,tracking='',current=null,modal='',chatOpen=false,chats=[{from:'bot',text:'Здравствуйте! Подскажу, как записаться, перенести приём или узнать статус заявки.'}],currentQuestionIds=[];
const faqDefaults=FAQ.map((f,i)=>({...f,id:i+1}));
let db={bookings:[],faq:faqDefaults,questions:[]};
function mixFaq(updates){return Array.from(new Map([...faqDefaults,...updates].map(x=>[x.id,x])).values())}
function persistChat(){try{sessionStorage.setItem('ce-conversation',JSON.stringify({chats,currentQuestionIds}))}catch{}}
try{const remembered=JSON.parse(sessionStorage.getItem('ce-conversation'));if(remembered){chats=remembered.chats;currentQuestionIds=remembered.currentQuestionIds}}catch{}
const cleanPhone=value=>{let digits=value.replace(/\D/g,'');if(digits.length===11&&/^[78]/.test(digits))digits=digits.slice(1);return '+7'+digits};
const formatPhone=p=>p.replace(/^\+7(\d{3})(\d{3})(\d{2})(\d{2})$/,'+7 ($1) $2-$3-$4');
const clinicNow=()=>new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Almaty'}));
async function api(action,params={}){
 let r,body;
 try{
  r=await fetch('/api/clinic',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...params,action}),credentials:'same-origin',signal:AbortSignal.timeout(12000)});
  body=await r.json();
 }catch{throw Error('Нет связи с сервером. Проверьте интернет и повторите попытку.')}
 if(!r.ok)throw Object.assign(Error(body.error||'Не удалось выполнить действие.'),{status:r.status});
 return body;
}
function setProfile(p){profile=p;staff=p?.role==='manager'}
async function loadData(kind='schedule'){
 const data=await api(kind);
 if(kind==='schedule'&&page!=='staff')setProfile(data.profile);
 if(kind==='schedule'&&page==='staff')return;if(kind==='dashboard'&&!staff)return;
 db={...data,faq:mixFaq(data.faq)};
}
function failure(e){
 let error=$('#error-msg')||$('#book-error');
 if(error)error.textContent=e.message;else notice(e.message);
 if(e.status===401&&modal!=='login'){setProfile(null);db={bookings:[],faq:faqDefaults,questions:[]};closeModal();publicHome();showLogin()}
}
function guarded(fn){return async e=>{const button=e.submitter||e.target.closest('button');if(e.type==='submit')e.preventDefault();if(e.type==='click'&&button?.type==='submit'&&button.form)return;if(button?.dataset.busy)return;
 try{if(button)button.dataset.busy='1';await fn(e)}catch(e){failure(e)}finally{if(button)delete button.dataset.busy}
}}
function showLogin(mode='login',role='patient'){
 modal='login';const reg=mode==='register',manager=role==='manager';
 showModal(reg?'Создать аккаунт':'Вход в личный кабинет','',`
 <form id="staff-login" data-mode="${mode}" data-role="${role}" autocomplete="off">
 ${reg?`<div class="role-choice"><button type="button" class="${manager?'':'pick'}" data-act="register" data-role="patient">Пациент</button><button type="button" class="${manager?'pick':''}" data-act="register" data-role="manager">Менеджер</button></div>
 <div class="form-grid"><label class="field"><span>Имя и фамилия</span><input name="name" placeholder="Ваше имя" required minlength="2" maxlength="70"></label>
 ${manager?'<label class="field"><span>Код приглашения</span><input type="password" name="invite" required placeholder="От администратора"></label>':'<label class="field"><span>Телефон</span><input type="tel" name="phone" required maxlength="20" placeholder="+7 (___) ___-__-__"></label>'}</div>`:''}
 <label class="field"><span>Логин</span><input name="user" placeholder="${reg?'От 3 символов, латиница':'Введите логин'}" autocomplete="username" minlength="3" maxlength="32" required></label>
 <label class="field"><span>Пароль</span><input type="password" name="password" maxlength="128" autocomplete="${reg?'new-password':'current-password'}" placeholder="${reg?'Минимум 10 символов':'Введите пароль'}" required ${reg?'minlength="10"':''}></label>
 ${reg?'<label class="checkbox"><input type="checkbox" name="consent" required>Согласен на обработку данных для создания аккаунта.</label><div class="muted">Учебная версия. Используйте тестовые данные.</div>':''}
 <div id="error-msg" class="error" role="alert"></div><button type="submit" class="btn wide">${reg?'Зарегистрироваться':'Войти'}</button>
 <button type="button" class="text-btn auth-switch" data-act="${reg?'sign-in':'register'}" data-role="${role}">${reg?'Уже есть аккаунт? Войти':'Создать аккаунт'}</button>
 </form>`)
}
async function authenticate(f){
 const p=Object.fromEntries(new FormData(f));
 const result=await api(f.dataset.mode,{...p,role:f.dataset.role,phone:cleanPhone(p.phone||''),consent:!!p.consent});
 setProfile(result.profile);closeModal();await loadData(staff?'dashboard':'schedule');
 if(staff){staffTab='overview';history.replaceState(null,'','#staff');renderStaff();window.scrollTo(0,0)}
 else{publicHome();await account()}
}
async function account(){
 if(!profile)return showLogin();
 if(staff){await loadData('dashboard');history.replaceState(null,'','#staff');renderStaff();window.scrollTo(0,0);return}
 modal='mine';showModal('Мои записи',profile.name+' · '+formatPhone(profile.phone),'<div id="mine-list">Загружаем записи…</div><div class="dialog-actions"><button class="btn secondary" data-act="logout">Выйти</button><button class="btn" data-act="book">Записаться</button></div>');
 await mineList()
}
async function mineList(){
 const data=await api('mine'),list=$('#mine-list');if(!list)return;
 const signature=JSON.stringify(data.bookings);if(list.dataset.signature===signature)return;list.dataset.signature=signature;list.innerHTML=data.bookings.map(b=>`<article class="mine-item"><div>${pill(b)}<h3>${svc(b.service).name}</h3><p>${doc(b.doctor).name}</p><b>${fullDate(b.date)}, ${b.time}</b></div><button class="btn secondary small" data-act="track" data-id="${b.id}">Подробнее</button></article>`).join('')||'<p class="empty">У вас пока нет записей.</p>';
}
async function logout(){await api('logout');setProfile(null);modal='';page='home';db={bookings:[],questions:[],faq:faqDefaults};tracking='';current=null;chats=[];currentQuestionIds=[];persistChat();closeModal();history.replaceState(null,'','#home');publicHome();await loadData()}
async function lookup(code){
 const id=code.toUpperCase().trim();current=null;tracking=id;
 if(!id)return updateTrack();
 const r=await api('track',{id});
 if(tracking===id){current=r.booking;updateTrack();const e=$('#error-msg');if(e)e.textContent=''}
}
function startBook(service='',doctor=''){
 const p=profile?.role==='patient'?profile:null;
 booking={service:service||SERVICES.find(s=>s.doc===doctor)?.id||'consult',doctor:doctor||svc(service).doc,date:openDay(1),time:'',name:p?.name||'',phone:formatPhone(p?.phone||''),consent:false,requestId:crypto.randomUUID()};
 modal='booking';renderBooking();
 if(page==='home')loadData().then(()=>{if(modal==='booking')drawTimes()}).catch(failure)
}
function validDoctors(){return DOCS.filter(d=>booking.service==='consult'||d.id===svc(booking.service).doc)}
function renderBooking(){
 const b=booking;
 showModal('Запись на приём','',`<form id="booking-form">
 <div class="booking-layout"><div class="booking-left">
 <label class="field"><span>Услуга</span><select name="service" data-book="service">${SERVICES.map(s=>`<option value="${s.id}" ${s.id===b.service?'selected':''}>${s.name}</option>`).join('')}</select></label>
 <label class="field"><span>Врач</span><select name="doctor" data-book="doctor" id="doctor-selection"></select></label>
 <div class="doctor-brief" id="doctor-brief"></div>
 <label class="field"><span>Дата приёма</span><input type="date" data-book="date" name="date" required value="${b.date}" min="${today()}" max="${iso(addDays(clinicNow(),90))}"></label>
 <div class="field"><span>Свободное время · Алматы</span><div id="booking-times" class="times"></div></div></div>
 <div class="contact-column"><h3>Ваши контакты</h3>
 <label class="field"><span>Имя</span><input name="name" data-book="name" required minlength="2" maxlength="70" placeholder="Как к вам обращаться?" value="${E(b.name)}"></label>
 <label class="field"><span>Телефон</span><input type="tel" data-book="phone" name="phone" required maxlength="20" placeholder="+7 (___) ___-__-__" value="${E(b.phone)}"></label>
 <div id="visit-summary"></div><label class="checkbox"><input type="checkbox" name="consent" required>Согласен на обработку имени и телефона для записи на приём.</label>
 <p class="test-note">Учебная версия. Используйте тестовые данные. Клиника не принимает эти заявки.</p>
 <div id="book-error" class="error" role="alert"></div><button class="btn wide" type="submit">Отправить заявку</button></div></div></form>`,true);
 drawDoctorSelect();drawTimes()
}
function drawDoctorSelect(){
 const ds=validDoctors();if(!ds.some(d=>d.id===booking.doctor))booking.doctor=ds[0].id;
 $('#doctor-selection').innerHTML=ds.map(d=>`<option value="${d.id}" ${d.id===booking.doctor?'selected':''}>${d.name}</option>`).join('')
}
function drawTimes(){
 const b=booking,d=doc(b.doctor);if(!$('#booking-times'))return;
 $('#doctor-brief').innerHTML=`<img src="assets/${d.img}" alt=""><div><b>${d.specialty}</b><small>${d.exp}</small></div>`;
 const ok=b.date&&b.date>=today()&&parse(b.date).getDay()!==0;
 const usable=t=>ok&&!reserved(b.doctor,b.date,t)&&!past(b.date,t);
 if(b.time&&!usable(b.time))b.time='';
 $('#booking-times').innerHTML=ok?TIMES.map(t=>`<button type="button" class="time ${t===b.time?'selected':''}" data-act="pick-time" data-time="${t}" aria-pressed="${t===b.time}" ${usable(t)?'':'disabled'}>${t}</button>`).join(''):'<p class="muted" style="grid-column:1/-1">Выберите дату с понедельника по субботу.</p>';
 $('#visit-summary').innerHTML=`<div><span>Приём</span><b>${ok?dateLabel(b.date):'Выберите дату'}${b.time?', '+b.time:''}</b></div><div><span>Стоимость</span><b>${fmtPrice(svc(b.service).price)}</b></div>`;
 $('#book-error').textContent=''
}
async function submitBooking(f){
 const b=booking,p=Object.fromEntries(new FormData(f));
 if(!b.time)throw Error('Выберите время приёма.');
 const phone=cleanPhone(p.phone);
 if(!/^\+7[67]\d{9}$/.test(phone))throw Error('Укажите номер Казахстана в формате +7 (700) 123-45-67.');
 const button=f.querySelector('[type="submit"]');button.disabled=true;button.textContent='Отправляем…';
 try{
  const r=await api('create',{...b,name:p.name.trim(),phone,consent:!!p.consent});
  const a=r.booking;current=a;tracking=a.id;modal='success';
  showModal('Заявка отправлена','',`<div class="success"><div class="circle">${icon('check')}</div><h3>${fullDate(a.date)}, ${a.time}</h3><p>${svc(a.service).name} · ${doc(a.doctor).name}</p><div class="ref">${a.id}<button data-act="copy" data-id="${a.id}" aria-label="Копировать номер">${icon('copy')}</button></div><p>Сохраните номер заявки. По нему можно проверить статус и отменить приём. Не передавайте его другим людям.</p><br><button class="btn wide" data-act="track" data-id="${a.id}">Проверить статус</button></div>`);
  if(page==='staff'){await loadData('dashboard');renderStaffView()}
 }catch(e){if(e.status===409){await loadData(page==='staff'?'dashboard':'schedule');drawTimes()}throw e}
 finally{button.disabled=false;button.textContent='Отправить заявку'}
}
async function decide(action,id,status,params={}){
 const b=action==='patient'?current:db.bookings.find(b=>b.id===id);
 const result=await api(action,{id,status,revision:b.history.length,...params});
 if(action==='patient'){current=result.booking;updateTrack();if(page==='staff')await loadData('dashboard')}
 else{await loadData('dashboard');closeModal();renderStaff();notice(action==='move'?'Предложено новое время':'Статус заявки обновлён')}
}
async function refresh(){
 if(document.hidden)return;
 if(modal==='track'&&tracking&&current){const r=await api('track',{id:tracking});if(r.booking.id===tracking&&current?.history.length!==r.booking.history.length){current=r.booking;updateTrack()}}
 if(modal==='mine')await mineList();
 if(page==='staff'&&!modal&&!document.activeElement?.matches('input,textarea,select')){
  const before=JSON.stringify(db);await loadData('dashboard');
  if(before!==JSON.stringify(db))refreshLive()
 }
 if(chatOpen&&currentQuestionIds.length&&page==='home'){
  const r=await api('answers',{ids:currentQuestionIds.slice(-30)});
  if(JSON.stringify(r.questions)!==JSON.stringify(db.questions)){db.questions=r.questions;renderChat()}
 }
}
let polling=false;
setInterval(async()=>{if(polling)return;polling=true;try{await refresh()}catch(e){if(e.status===401)failure(e)}finally{polling=false}},3200);

function notice(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(notice.timer);notice.timer=setTimeout(()=>el.classList.remove('show'),3800)}
const pill=b=>'<span class="pill '+E(b.status)+'">'+E(STATUS[b.status]||b.status)+'</span>';
const slotMatch=(b,doctor,date,time)=>b.doctor===doctor&&b.date===date&&b.time===time;
const reserved=(doctor,date,time,except='')=>db.bookings.some(b=>b.id!==except&&slotMatch(b,doctor,date,time)&&['Confirmed','Rescheduled'].includes(b.status));
const pending=(doctor,date,time,except='')=>db.bookings.some(b=>b.id!==except&&slotMatch(b,doctor,date,time)&&b.status==='Pending');
const past=(date,time)=>new Date(date+'T'+time+':00+05:00')<=new Date();
const cardSvc=s=>'<article class="service-card"><div class="icbox">'+icon(s.icon)+'</div><h3>'+s.name+'</h3><p>'+s.desc+'</p><div class="service-foot"><strong>'+fmtPrice(s.price)+'</strong><button class="text-btn" data-act="book" data-service="'+s.id+'">Записаться</button></div></article>';
const cardDoc=d=>'<article class="doctor-card"><img class="doctor-image" width="295" height="308" loading="lazy" src="assets/'+d.img+'" alt="'+d.name+'"><div class="doctor-meta"><h3>'+d.name+'</h3><p>'+d.specialty+'</p><div class="doc-foot"><span>'+d.exp+'</span><button class="btn" data-act="book" data-doctor="'+d.id+'">Записаться к врачу</button></div></div></article>';
function publicHome(){
 page='home';
 $('#app').innerHTML=`<header class="header"><div class="wrap head-inner">${brand()}<nav class="nav" id="nav"><a href="#services">Услуги и цены</a><a href="#doctors">Врачи</a><a href="#how">Как записаться</a><a href="#faq">Вопросы</a><button class="text-btn" data-act="track">Статус записи</button><button class="text-btn mobile-staff-link" data-act="account">Личный кабинет</button></nav><div class="nav-actions"><button class="btn secondary account-btn" data-act="account">${icon('user')} <span id="account-label">${profile?(staff?"Управление":"Мои записи"):"Войти"}</span></button><button class="btn" data-act="book">Записаться</button></div><button class="menu-toggle" data-act="menu" aria-label="Открыть меню" aria-expanded="false">${icon('menu')}</button></div></header>
 
 <main id="main"><section class="hero" id="home"><div class="wrap"><div class="hero-grid"><div class="hero-copy"><div class="overline">Стоматология в Алматы</div><h1>Здоровая улыбка<br><em>для всей семьи</em></h1><p>Лечим зубы взрослым и детям. Выберите специалиста и удобное время, а администратор подтвердит приём.</p><div class="hero-actions"><button class="btn" data-act="book">${icon('calendar')} Записаться на приём</button><button class="btn secondary" data-act="track">${icon('list')} Проверить запись</button></div><div class="hero-tag">${icon('clock')} Пн–Сб, 09:00–19:00 · Алматы</div></div><div class="hero-visual"><img width="998" height="806" fetchpriority="high" src="assets/cabinet.webp" alt="Стоматологический кабинет с бирюзовым креслом у окна"></div></div>
 </div></section>
 <section class="section" id="services"><div class="wrap"><div class="section-head"><div><h2>Услуги и цены</h2></div><button class="text-btn" data-act="book" data-service="consult">Записаться на консультацию</button></div><div class="service-grid">${SERVICES.map(cardSvc).join('')}</div><p class="muted" style="margin-top:14px">Окончательная стоимость уточняется после консультации.</p></div></section>
 <section class="section soft" id="doctors"><div class="wrap"><div class="section-head"><div><div class="overline">Команда</div><h2>Наши врачи</h2><p>Выберите врача, чтобы посмотреть расписание и записаться на приём.</p></div></div><div class="doctor-grid">${DOCS.map(cardDoc).join('')}</div></div></section>
 <section class="section" id="how"><div class="wrap"><div class="process"><div><h2>Ваш приём —<br>в три простых шага</h2><p>Никакой лишней переписки. Все заявки и время приёма в одной системе.</p><button class="btn cream" data-act="book">Выбрать время</button></div><div class="steps"><div class="process-row"><div class="icbox">${icon('user')}</div><div><h3>Выберите услугу и врача</h3><p>В форме записи вы увидите подходящих специалистов.</p></div></div><div class="process-row"><div class="icbox">${icon('calendar')}</div><div><h3>Найдите удобное время</h3><p>Свободные слоты видны заранее, занятые недоступны.</p></div></div><div class="process-row"><div class="icbox">${icon('check')}</div><div><h3>Получите подтверждение</h3><p>Отследите решение менеджера по номеру заявки.</p></div></div></div></div></div></section>
 <section class="section soft" id="faq"><div class="wrap faq-grid"><div><div class="overline">Поддержка</div><h2>О чём часто спрашивают</h2><p style="margin:16px 0 22px">Если не нашли ответа, напишите помощнику. Неизвестные вопросы получит менеджер.</p><button class="btn" data-act="chat">${icon('chat')} Задать вопрос</button></div><div class="faq-list">${db.faq.slice(0,7).map(f=>'<details><summary>'+E(f.q)+'</summary><p>'+E(f.a)+'</p></details>').join('')}</div></div></section>
 </main><footer class="footer"><div class="wrap"><div class="footer-grid"><div>${brand()}<p>Стоматология для взрослых и детей в Алматы. Учебный проект. Все профили специалистов условные.</p></div><div><strong>Пациентам</strong><ul><li><a href="#services">Услуги и цены</a></li><li><a href="#doctors">Врачи</a></li><li><button class="text-btn" style="color:#c6d6cf" data-act="track">Статус заявки</button></li></ul></div><div><strong>Клиника</strong><ul><li>Алматы, Казахстан</li><li>Пн–Сб, 09:00–19:00</li><li><button class="text-btn" style="color:#c6d6cf" data-act="staff">Кабинет сотрудника</button></li></ul></div></div><div class="foot-bottom"><span>© 2026 Centre Estetic · Smart Booking</span><span>Алматы, Казахстан</span></div></div></footer><button class="chat-launch" data-act="chat" aria-label="Открыть помощник">${icon('chat')}</button><div id="chat-root"></div>`;
 renderChat();window.scrollTo(0,0);
}
function showModal(title,subtitle,body,large=false){$('#modal-root').innerHTML=`<div class="modal-back" data-act="overlay"><section class="modal ${large?'large':''}" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><div class="modal-header"><div><h2 id="dialog-title">${E(title)}</h2>${subtitle?'<p>'+E(subtitle)+'</p>':''}</div><button class="close" data-act="close" aria-label="Закрыть">${icon('close')}</button></div><div class="modal-body">${body}</div></section></div>`;document.body.style.overflow='hidden'}
function closeModal(){modal='';$('#modal-root').innerHTML='';document.body.style.overflow='';if(page==='staff'&&staff){const nav=$('.side-nav');if(nav)nav.innerHTML=staffNav();renderStaffView()}}
function trackBox(){
 const a=current?.id===tracking?current:null;if(!tracking)return '<p class="muted">Номер указан в подтверждении отправки заявки. Номер начинается с CE-.</p>';
 if(!a)return '<div class="notice warn">Заявка с таким номером не найдена. Проверьте номер.</div>';
 return '<div class="track-card">'+pill(a)+'<h3>'+E(a.id)+'</h3><div class="summary-box"><dl><dt>Услуга</dt><dd>'+svc(a.service).name+'</dd><dt>Врач</dt><dd>'+doc(a.doctor).name+'</dd><dt>Дата и время</dt><dd>'+fullDate(a.date)+', '+a.time+'</dd></dl></div>'+(a.status==='Conflict'?'<div class="notice warn">'+icon('alert')+'<div>Это время подтвердили для другого пациента. Менеджер предложит новое время.</div></div>':a.status==='Rescheduled'?'<div class="notice">'+icon('calendar')+'<div>Менеджер предложил новое время. Подтвердите его или отмените запись.</div></div><button class="btn wide" data-act="accept-move" data-id="'+a.id+'">Принять новое время</button>':a.status==='Confirmed'?'<div class="notice">'+icon('check')+'<div>Ваше время подтверждено и зарезервировано.</div></div>':'')+'<ul class="timeline">'+(a.history||[]).slice().reverse().map(h=>'<li>'+E(STATUS[h.status]||h.status)+' · '+stamp(h.at)+'</li>').join('')+'</ul>'+(a.status!=='Cancelled'?'<div style="margin-top:16px"><button class="btn danger small" data-act="cancel-patient" data-id="'+a.id+'">Отменить запись</button></div>':'')+'<p class="muted" style="margin-top:14px">Статус обновляется автоматически каждые несколько секунд.</p></div>';
}
async function showTrack(id=tracking){modal='track';tracking=id||'';if(current?.id!==tracking)current=null;showModal('Моя запись','Проверяйте статус заявки по её номеру.',`<form id="track-form"><div class="field"><label for="track-id">Номер заявки</label><div style="display:flex;gap:8px"><input id="track-id" value="${E(tracking)}" placeholder="CE-…" autocomplete="off" required><button class="btn" type="submit">Найти</button></div></div></form><div class="error" id="error-msg"></div><div id="track-result">${current||!tracking?trackBox():"Загружаем…"}</div>`);if(tracking)await lookup(tracking)}
function updateTrack(){if(modal==='track'&&$('#track-result'))$('#track-result').innerHTML=trackBox()}
function staffNav(){return [['overview','grid','Обзор'],['requests','list','Заявки'],['calendar','calendar','Календарь'],['questions','chat','Вопросы'],['faq','help','База FAQ']].map(([id,k,t])=>'<button data-act="staff-tab" data-tab="'+id+'" class="'+(staffTab===id?'active':'')+'">'+icon(k)+E(t)+(id==='requests'?'<span class="num">'+db.bookings.filter(b=>['Pending','Conflict'].includes(b.status)).length+'</span>':id==='questions'?'<span class="num">'+db.questions.filter(q=>!q.answer).length+'</span>':'')+'</button>').join('')}
function staffCounts(){return [
 ['Ожидают решения',db.bookings.filter(b=>b.status==='Pending').length,'clock','Новые заявки пациентов'],
 ['Подтверждены',db.bookings.filter(b=>b.status==='Confirmed').length,'check','Занятые слоты приёма'],
 ['Требуется перенос',db.bookings.filter(b=>b.status==='Conflict').length,'alert','Конфликтующие заявки'],
 ['Новые вопросы',db.questions.filter(q=>!q.answer).length,'chat','Требуют ответа менеджера']
].map(([n,v,k,t])=>'<div class="stat"><div class="stat-top">'+n+'<span class="icbox">'+icon(k)+'</span></div><strong>'+v+'</strong><small>'+t+'</small></div>').join('')}
function table(items){return '<div class="table-wrap"><table class="table"><thead><tr><th>Заявка / пациент</th><th>Услуга / врач</th><th>Дата и время</th><th>Статус</th><th>Действие</th></tr></thead><tbody>'+items.map(b=>'<tr><td><b>'+E(b.name)+'</b><small>'+E(b.phone)+'</small><small>'+E(b.id)+'</small></td><td><b>'+svc(b.service).name+'</b><small>'+doc(b.doctor).name+'</small></td><td><b>'+dateLabel(b.date)+'</b><small>'+b.time+'</small></td><td>'+pill(b)+'</td><td><button class="btn secondary small" data-act="request-detail" data-id="'+E(b.id)+'">Открыть</button></td></tr>').join('')+'</tbody></table>'+(items.length?'':'<div class="empty">Нет заявок по выбранным параметрам.</div>')+'</div>'}
function renderStaff(){
 if(!staff){showLogin();return} page='staff';chatOpen=false;
 const titles={overview:['Обзор','Следите за заявками и расписанием клиники.'],requests:['Заявки пациентов','Проверьте заявки, подтвердите время или предложите перенос.'],calendar:['Календарь','Единое расписание врачей и доступные слоты.'],questions:['Вопросы пациентов','Вопросы, на которые помощник не смог ответить.'],faq:['База FAQ','Редактируйте ответы на вопросы пациентов.']};
 const [title,sub]=titles[staffTab];
 $('#app').innerHTML=`<div class="workspace"><aside class="sidebar">${brand()}<div class="side-label">Рабочее пространство</div><nav class="side-nav">${staffNav()}</nav><div class="side-bottom"><div class="staff-profile"><div class="avatar">М</div><div><b>Менеджер</b><small><span class="staff-name">${E(profile.name)}</span></small></div></div><button class="btn secondary wide" data-act="home">${icon('logout')} На сайт</button></div></aside><main id="main" class="dash"><div class="dash-top"><div><h1>${title}</h1><p>${sub}</p></div><div class="dash-actions"><button class="btn secondary small" data-act="track">${icon('list')} Статус заявки</button><button class="btn small" data-act="book">${icon('calendar')} Новая заявка</button><button class="btn secondary small" data-act="logout">Выйти</button></div></div><div id="staff-view"></div></main></div>`;
 renderStaffView();
}
function renderStaffView(){
 const box=$('#staff-view');if(!box)return;
 if(staffTab==='overview'){
 const toReview=db.bookings.filter(b=>['Pending','Conflict','Rescheduled'].includes(b.status)).slice(0,7);
 const coming=db.bookings.filter(b=>b.status==='Confirmed'&&b.date>=today()).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,5);
 box.innerHTML='<div class="dash-cards">'+staffCounts()+'</div><section class="panel"><div class="panel-head"><div><h2>Требуют внимания</h2><p>Заявки, по которым нужно принять решение</p></div><button class="btn secondary small" data-act="staff-tab" data-tab="requests">Все заявки</button></div>'+table(toReview)+'</section><div class="dash-grid"><section class="panel"><div class="panel-head"><div><h2>Предстоящие приёмы</h2><p>Подтверждённые записи</p></div><button class="btn secondary small" data-act="staff-tab" data-tab="calendar">Календарь</button></div><div class="schedule-mini">'+(coming.map(b=>'<div class="schedule-row"><b>'+b.time+'</b><div><b>'+E(b.name)+'</b><small>'+dateLabel(b.date)+' · '+doc(b.doctor).name+'</small></div>'+pill(b)+'</div>').join('')||'<div class="empty">Нет предстоящих приёмов</div>')+'</div></section><section class="panel"><div class="panel-head"><div><h2>Вопросы к менеджеру</h2><p>Переданы FAQ-помощником</p></div></div><div class="questions">'+(db.questions.filter(q=>!q.answer).slice(0,3).map(q=>'<div class="qcard"><div class="qtop"><span class="pill Pending">Ожидает</span><small class="muted">'+E(q.id)+'</small></div><h3>'+E(q.text)+'</h3><button class="text-btn" style="margin-top:10px" data-act="staff-tab" data-tab="questions">Ответить</button></div>').join('')||'<p class="muted">Новых вопросов нет.</p>')+'</div></section></div>';
 }
 if(staffTab==='requests'){
 const filters=[['all','Все'],['Pending','Ожидают'],['Confirmed','Подтверждены'],['Conflict','Конфликты'],['Rescheduled','Перенос'],['Cancelled','Отменены']];
 box.innerHTML='<section class="panel"><div class="panel-head"><h2>Все заявки</h2><span class="muted">'+db.bookings.length+' записей</span></div><div class="filter-row">'+filters.map(([v,n])=>'<button class="filter '+(filter===v?'on':'')+'" data-act="filter" data-filter="'+v+'">'+n+'</button>').join('')+'<input class="search" id="staff-search" placeholder="Поиск по номеру, имени, услуге" value="'+E(search)+'"></div><div id="request-table"></div></section>';updateRequestTable();
 }
 if(staffTab==='calendar')renderCalendar(box);
 if(staffTab==='questions'){
 box.innerHTML='<section class="panel"><div class="panel-head"><div><h2>Очередь вопросов</h2><p>Вместо непроверенного ответа — вопрос менеджеру.</p></div><span class="muted">'+db.questions.filter(q=>!q.answer).length+' новых</span></div><div class="questions">'+(db.questions.map(q=>'<article class="qcard"><div class="qtop"><span class="pill '+(q.answer?'Confirmed':'Pending')+'">'+(q.answer?'Ответ отправлен':'Ожидает ответа')+'</span><small class="muted">'+E(q.id)+' · '+stamp(q.created)+'</small></div><h3>'+E(q.text)+'</h3>'+(q.answer?'<p><b>Ответ менеджера:</b> '+E(q.answer)+'</p>':'<form data-form="answer" data-id="'+E(q.id)+'"><label class="field"><span>Ответ менеджера</span><textarea name="answer" required maxlength="500" placeholder="Введите ответ для пациента"></textarea></label><button class="btn small" type="submit">Отправить ответ</button></form>')+'</article>').join('')||'<div class="empty">Очередь пуста.</div>')+'</div></section>';
 }
 if(staffTab==='faq'){box.innerHTML='<section class="panel"><div class="panel-head"><div><h2>Проверенные FAQ</h2><p>Помощник отвечает только на основе этих текстов.</p></div><button class="btn small" data-act="faq-add">Добавить вопрос</button></div><div class="questions">'+db.faq.map(f=>'<article class="qcard"><div class="qtop"><h3>'+E(f.q)+'</h3><button class="btn secondary small" data-act="faq-edit" data-id="'+f.id+'">'+icon('edit')+' Изменить</button></div><p>'+E(f.a)+'</p></article>').join('')+'</div></section>'}
}
function updateRequestTable(){const x=$('#request-table');if(x)x.innerHTML=table(db.bookings.filter(b=>(filter==='all'||b.status===filter)&&[b.name,b.id,b.phone,svc(b.service).name,doc(b.doctor).name].join(' ').toLowerCase().includes(search.toLowerCase())))}
function renderCalendar(box){
 let base=parse(today());base=addDays(base,-((base.getDay()+6)%7)+weekOffset*7);
 const days=Array.from({length:7},(_,i)=>iso(addDays(base,i)));
 const cells=TIMES.map(t=>'<div class="time-label">'+t+'</div>'+days.map(d=>'<div class="calendar-cell">'+db.bookings.filter(b=>b.date===d&&b.time===t&&b.status!=='Cancelled'&&(calendarDoctor==='all'||b.doctor===calendarDoctor)).map(b=>'<button class="cal-event '+b.status+'" data-act="request-detail" data-id="'+b.id+'"><strong>'+E(b.name)+'</strong>'+E(doc(b.doctor).name.split(' ')[0])+' · '+E(STATUS[b.status])+'</button>').join('')+'</div>').join('')).join('');
 box.innerHTML='<section class="panel"><div class="panel-head"><div><h2>Расписание врачей</h2><p>'+dateLabel(days[0])+' – '+dateLabel(days[6],{day:'numeric',month:'long',year:'numeric'})+'</p></div></div><div class="calendar-tools"><button class="btn secondary small" data-act="cal-week" data-dir="-1" aria-label="Предыдущая неделя">'+icon('left')+'</button><button class="btn secondary small" data-act="cal-today">Текущая неделя</button><button class="btn secondary small" data-act="cal-week" data-dir="1" aria-label="Следующая неделя">'+icon('chevron')+'</button><div class="field"><select data-change="calendar-doctor" aria-label="Фильтр по врачу"><option value="all">Все врачи</option>'+DOCS.map(d=>'<option value="'+d.id+'" '+(calendarDoctor===d.id?'selected':'')+'>'+d.name+'</option>').join('')+'</select></div></div><div class="table-wrap"><div class="weekgrid"><div class="week-head">Время</div>'+days.map(d=>'<div class="week-head">'+dateLabel(d,{weekday:'short'})+'<span>'+dateLabel(d)+(parse(d).getDay()===0?' · Выходной':'')+'</span></div>').join('')+cells+'</div></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:15px">'+['Confirmed','Pending','Conflict','Rescheduled'].map(status=>pill({status})).join('')+'</div></section>';
}
function requestDetail(id){
 if(!staff)return;let b=db.bookings.find(x=>x.id===id);if(!b)return;modal='detail';const canConfirm=b.status==='Pending'&&!reserved(b.doctor,b.date,b.time,b.id)&&!past(b.date,b.time);
 showModal('Заявка '+b.id,'Управление записью пациента',pill(b)+'<div class="summary-box"><dl><dt>Пациент</dt><dd>'+E(b.name)+'</dd><dt>Телефон</dt><dd>'+E(b.phone)+'</dd><dt>Услуга</dt><dd>'+svc(b.service).name+'</dd><dt>Врач</dt><dd>'+doc(b.doctor).name+'</dd><dt>Дата и время</dt><dd>'+fullDate(b.date)+', '+b.time+'</dd></dl></div>'+(b.status==='Conflict'?'<div class="notice warn">'+icon('alert')+' Время занято подтверждённой записью. Предложите другой слот.</div>':'')+(b.status==='Pending'&&pending(b.doctor,b.date,b.time,b.id)?'<div class="notice warn">'+icon('alert')+' Есть конкурирующая заявка. При подтверждении другие будут отмечены для переноса.</div>':'')+'<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:15px">'+(canConfirm?'<button class="btn" data-act="confirm-request" data-id="'+b.id+'">'+icon('check')+' Подтвердить</button>':'')+(b.status!=='Cancelled'?'<button class="btn secondary" data-act="move-request" data-id="'+b.id+'">Предложить новое время</button><button class="btn danger" data-act="decline-request" data-id="'+b.id+'">'+(b.status==='Pending'||b.status==='Conflict'?'Отклонить':'Отменить')+'</button>':'')+'</div><ul class="timeline">'+(b.history||[]).slice().reverse().map(h=>'<li>'+E(STATUS[h.status]||h.status)+' · '+stamp(h.at)+'</li>').join('')+'</ul>');
}
let moveForm=null;
function moveRequest(id){if(!staff)return;const b=db.bookings.find(x=>x.id===id);if(!b)return;moveForm={id,date:openDay(1),time:''};modal='move';renderMove()}
function renderMove(){const m=moveForm,b=db.bookings.find(x=>x.id===m.id);if(!b)return;showModal('Предложить новое время','Заявка '+b.id+' · '+doc(b.doctor).name,'<div class="field"><label for="move-date">Новая дата</label><input id="move-date" type="date" min="'+today()+'" value="'+m.date+'" data-change="move-date"></div><div class="field"><span>Доступные слоты</span><div class="times">'+TIMES.map(t=>'<button class="time '+(m.time===t?'selected':'')+'" data-act="move-time" data-time="'+t+'" '+(reserved(b.doctor,m.date,t,b.id)||past(m.date,t)||parse(m.date).getDay()===0||(m.date===b.date&&t===b.time)?'disabled':'')+'>'+t+'</button>').join('')+'</div></div><div class="notice">'+icon('calendar')+' Новое время будет зарезервировано до решения пациента. Старый слот освободится.</div><div class="dialog-actions"><button class="btn secondary" data-act="request-detail" data-id="'+b.id+'">Назад</button><button class="btn" data-act="move-submit" '+(!m.time?'disabled':'')+'>Предложить</button></div>')}
function editFaq(id){if(!staff)return;const f=db.faq.find(x=>String(x.id)===String(id));modal='faqedit';showModal(f?'Изменить FAQ':'Добавить FAQ','Ответ будет использоваться помощником.',`<form id="faq-form" data-id="${f?f.id:''}"><div class="field"><label for="faq-q">Вопрос</label><input id="faq-q" required maxlength="150" value="${E(f?.q||'')}"></div><div class="field"><label for="faq-a">Проверенный ответ</label><textarea id="faq-a" required maxlength="800" rows="4">${E(f?.a||'')}</textarea></div><div class="field"><label for="faq-k">Ключевые слова (через пробел)</label><input id="faq-k" required maxlength="180" value="${E(f?.keys||'')}"></div><button class="btn wide" type="submit">Сохранить ответ</button></form>`)}
function renderChat(){
 const root=$('#chat-root');if(!root)return;if(!chatOpen){root.innerHTML='';return}
 const relevant=db.questions.filter(q=>currentQuestionIds.includes(q.id)&&q.answer);
 root.innerHTML='<section class="chat-dock" aria-label="FAQ помощник"><header class="chat-header"><div><b>Centre Estetic · помощник</b><p>Вопросы о записи</p></div><button data-act="chat" aria-label="Закрыть помощник">'+icon('close')+'</button></header><div class="messages" id="messages">'+chats.map(m=>'<div class="msg '+(m.from==='user'?'out':'')+'">'+E(m.text)+'</div>').join('')+relevant.map(q=>'<div class="msg"><b>Ответ менеджера · '+E(q.id)+'</b><br>'+E(q.answer)+'</div>').join('')+'</div><div class="chat-quick"><button data-act="faq-quick" data-q="Как записаться?">Как записаться?</button><button data-act="faq-quick" data-q="Как узнать статус?">Статус заявки</button><button data-act="faq-quick" data-q="Как перенести запись?">Перенос записи</button></div><form id="chat-form" class="chat-form"><input maxlength="300" placeholder="Вопрос о записи..." aria-label="Вопрос помощнику" required><button class="btn" aria-label="Отправить">'+icon('send')+'</button></form><div class="chat-note">Не отправляйте медицинские или персональные данные.</div></section>';$('#messages').scrollTop=$('#messages').scrollHeight;
}
async function askQuestion(text){text=text.trim().slice(0,300);if(!text)return;chats.push({from:'user',text});const lower=text.toLowerCase(), words=lower.replace(/[^а-яёa-z0-9 ]/gi,' ').split(/\s+/);
 const exact=db.faq.find(f=>f.q.toLowerCase().replace(/[?!.]/g,'')===lower.replace(/[?!.]/g,''));
 const scored=db.faq.map(f=>({f,score:f.keys.split(/\s+/).filter(k=>k.length>=3&&words.some(w=>w.startsWith(k))).length})).sort((a,b)=>b.score-a.score);
 const intent=/перен(ос|ест|ес)|поменять время/.test(lower)?3:/отмен/.test(lower)?4:/статус|проверить заявку/.test(lower)?2:/как записаться/.test(lower)?1:null;
 const known=exact||db.faq.find(f=>f.id===intent)||(scored[0]?.score>=2&&scored[0].score>(scored[1]?.score||0)?scored[0].f:null);
 // Questions containing medical symptoms or unfamiliar topics are never answered by inference.
 const explicitlyUnknown=/болит|симптом|кров|лекарств|диагноз|температур|беременн|антибиотик|можно ли прийти|лечить|аллерги/i.test(lower);
 if(known&&!explicitlyUnknown){chats.push({from:'bot',text:known.a})}else{const {id}=await api('ask',{text});currentQuestionIds.push(id);chats.push({from:'bot',text:'У меня нет проверенного ответа на этот вопрос. Я передал его менеджеру. Номер вопроса: '+id+'. Ответ появится здесь после обработки.'})}
 persistChat();renderChat();
}
function refreshLive(){updateTrack();if(chatOpen&&page==='home')renderChat();if(page==='staff'){const nav=$('.side-nav');if(nav)nav.innerHTML=staffNav();if(!modal){if(staffTab==='requests')updateRequestTable();else if(staffTab!=='questions'||!document.activeElement?.matches('textarea'))renderStaffView()}}}
document.addEventListener('click',guarded(async e=>{
 const t=e.target.closest('[data-act]');if(e.target.closest('#nav')){$('#nav').classList.remove('open');$('.menu-toggle')?.setAttribute('aria-expanded','false')}if(!t)return;const a=t.dataset.act,id=t.dataset.id;
 if(a==='overlay'){if(e.target===t)closeModal();return}
 switch(a){
 case 'menu':{const n=$('#nav');n.classList.toggle('open');t.setAttribute('aria-expanded',n.classList.contains('open'));break}
 case 'home':e.preventDefault();closeModal();history.replaceState(null,'','#home');page='home';db={bookings:[],faq:db.faq,questions:[]};publicHome();await loadData();break;
 case 'book':startBook(t.dataset.service,t.dataset.doctor);break;
 case 'close':closeModal();break;
 case 'track':await showTrack(id||tracking);break;
 case 'staff':case 'account':await account();break;
 case 'sign-in':showLogin();break;
 case 'register':showLogin('register',t.dataset.role);break;
 case 'logout':await logout();break;
 case 'pick-time':booking.time=t.dataset.time;drawTimes();break;
 
 case 'copy':if(navigator.clipboard)navigator.clipboard.writeText(id).then(()=>notice('Номер скопирован')).catch(()=>notice(id));else notice(id);break;
 case 'staff-tab':staffTab=t.dataset.tab;filter='all';search='';renderStaff();break;
 case 'filter':filter=t.dataset.filter;renderStaffView();break;
 case 'request-detail':requestDetail(id);break;
 case 'confirm-request':await decide('decision',id,'Confirmed');break;
 case 'decline-request':await decide('decision',id,'Cancelled');break;
 case 'move-request':moveRequest(id);break;
 case 'move-time':moveForm.time=t.dataset.time;renderMove();break;
 case 'move-submit':await decide('move',moveForm.id,'Rescheduled',{date:moveForm.date,time:moveForm.time});break;
 case 'accept-move':await decide('patient',id,'Confirmed');break;
 case 'cancel-patient':if(confirm('Отменить запись?'))await decide('patient',id,'Cancelled');break;
 case 'cal-week':weekOffset+=Number(t.dataset.dir);renderStaffView();break;
 case 'cal-today':weekOffset=0;renderStaffView();break;
 case 'chat':chatOpen=!chatOpen;renderChat();break;
 case 'faq-quick':await askQuestion(t.dataset.q);break;
 case 'faq-edit':editFaq(id);break;
 case 'faq-add':editFaq('');break;
 }
}));
document.addEventListener('change',e=>{const t=e.target,k=t.dataset.book;
 if(k&&booking){booking[k]=t.value;if(k==='service'){booking.time='';drawDoctorSelect()}if(['doctor','date','service'].includes(k)){booking.time='';drawTimes()}}
 if(t.name==='phone'){let n=cleanPhone(t.value);if(n.length===12)t.value=formatPhone(n)}
 if(t.dataset.change==='move-date'){moveForm.date=t.value||openDay(1);moveForm.time='';renderMove()}
 if(t.dataset.change==='calendar-doctor'){calendarDoctor=t.value;renderStaffView()}
});
document.addEventListener('input',e=>{if(e.target.id==='staff-search'){search=e.target.value;updateRequestTable()}});
document.addEventListener('submit',guarded(async e=>{
 e.preventDefault();const f=e.target;
 if(f.id==='booking-form')await submitBooking(f);
 if(f.id==='track-form'){current=null;$('#track-result').innerHTML='';await lookup($('#track-id').value)}
 if(f.id==='staff-login')await authenticate(f);
 if(f.id==='chat-form')await askQuestion(f.querySelector('input').value);
 if(f.dataset.form==='answer'&&staff){await api('reply',{id:f.dataset.id,answer:f.querySelector('textarea').value.trim()});await loadData('dashboard');refreshLive();notice('Ответ отправлен')}
 if(f.id==='faq-form'&&staff){await api('faq',{id:Number(f.dataset.id),q:$('#faq-q').value,a:$('#faq-a').value,keys:$('#faq-k').value.toLowerCase()});await loadData('dashboard');closeModal();renderStaffView();notice('Ответ сохранён')}
}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(modal)closeModal();else if(chatOpen){chatOpen=false;renderChat()}}});
addEventListener('hashchange',()=>{if(location.hash==='#staff')account().catch(failure);else if(page==='staff')publicHome()});
publicHome();
loadData().then(()=>{
 const name=$('#account-label');if(name)name.textContent=profile?(staff?'Управление':'Мои записи'):'Войти';
 const faq=$('.faq-list');if(faq)faq.innerHTML=db.faq.slice(0,7).map(f=>'<details><summary>'+E(f.q)+'</summary><p>'+E(f.a)+'</p></details>').join('');
 if(location.hash==='#staff')return account();
}).catch(failure);
