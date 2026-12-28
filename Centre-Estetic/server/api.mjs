import {managerHash,clientHash,inviteHash} from './access.mjs';
import {describe,listCopies,readable,restoreInto,saveCopy} from './backup.mjs';
async function passwordKey(password,salt){
 const enc=new TextEncoder(),k=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);
 const code=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:100000,hash:'SHA-256'},k,256);
 return Array.from(new Uint8Array(code),x=>x.toString(16).padStart(2,'0')).join('');
}
const services={consult:['d1','d2','d3','d4','d5'],clean:['d1'],therapy:['d1'],white:['d1'],surgery:['d2'],implant:['d2'],ortho:['d3'],prost:['d4'],kids:['d5']};
const randomCode=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();
const digest=async value=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),v=>v.toString(16).padStart(2,'0')).join('');
const stamp=()=>new Date().toISOString();
const err=(message,status=400)=>{throw Object.assign(new Error(message),{status})};
const validText=(s,min,max)=>{if(typeof s!=='string'||s.trim().length<min||s.length>max)err('Проверьте заполненные поля.');return s.trim()};
function checkDate(date,time){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!/^(09|1[0-8]):00$/.test(time))err('Выберите дату и время.');
 const d=new Date(date+'T'+time+':00+05:00');
 if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==date||d.getUTCDay()===0||d<=new Date()||+d>Date.now()+91*86400000)err('Выберите рабочий день в ближайшие 90 дней и время в будущем.');
}
const isBusy=b=>['Confirmed','Rescheduled'].includes(b.status);
const overlaps=(b,a)=>b.id!==a.id&&a.doctor===b.doctor&&a.date===b.date&&a.time===b.time;
// Закрытое время: врач (или вся клиника), период дат и часы, конец не включается.
const inClosed=(c,b)=>(c.doctor==='all'||c.doctor===b.doctor)&&c.from<=b.date&&b.date<=c.to&&c.start<=b.time&&b.time<c.end;
const ahead=b=>Date.parse(b.date+'T'+b.time+':00+05:00')>Date.now();
const localDay=(ms=Date.now())=>new Date(ms+5*3600000).toISOString().slice(0,10);
const isDay=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
function checkClosure({doctor,from,to,start,end}){
 if(doctor!=='all'&&!services.consult.includes(doctor))err('Выберите врача.');
 if(!isDay(from)||!isDay(to)||from<localDay()||to<from||to>localDay(Date.now()+366*86400000))err('Проверьте даты: период начинается не раньше сегодняшнего дня и заканчивается в пределах года.');
 if(!/^(09|1[0-8]):00$/.test(start)||!/^1\d:00$/.test(end)||end<=start)err('Проверьте часы: конец должен быть позже начала.');
 const last=String(Number(end.slice(0,2))-1).padStart(2,'0')+':00';
 for(let d=from;d<=to;d=new Date(Date.parse(d)+86400000).toISOString().slice(0,10))if(new Date(d).getUTCDay()&&ahead({date:d,time:last}))return;
 err('В этом периоде нет рабочего времени: оно уже прошло или это воскресенье.');
}
const event=(b,status)=>{b.status=status;b.history.push({status,at:stamp(),date:b.date,time:b.time})};
const json=(data,status=200,cookie='')=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff',...(cookie?{'Set-Cookie':cookie}:{})}});
function onlyPublic(b){const {name,phone,requestId,account,...safe}=b;return safe}
export async function clinic(req,store,ip='unknown',secret=managerHash){
 try{
  if(req.method!=='POST')return json({error:'Метод недоступен'},405);
  const url=new URL(req.url);
  if(req.headers.get('origin')&&req.headers.get('origin')!==url.origin)return json({error:'Запрос отклонён'},403);
  if(req.headers.get('content-type')?.split(';')[0]!=='application/json')return json({error:'Формат запроса'},415);
  const text=await req.text();if(text.length>5000)err('Запрос слишком большой.');
  let p;try{p=JSON.parse(text)}catch{err('Некорректный запрос.')}
  if(!p||typeof p!=='object')err('Некорректный запрос.');
  const token=(req.headers.get('cookie')||'').match(/(?:^|; *)ce_session=([A-F0-9]{64})(?:;|$)/)?.[1];
  const owner=token?await digest(token):'';
  const remote=(await digest('ce:'+ip)).slice(0,24);
  const cookie=(s,max)=>'ce_session='+s+'; HttpOnly; Path=/; SameSite=Strict; Max-Age='+max+(url.protocol==='https:'?'; Secure':'');
  const now=Date.now();
  const started=Date.now();
  for(let tryNo=0;tryNo<8;tryNo++){
   const v=await store.read();
   const db=v?.data||{bookings:[],sessions:[],questions:[],faq:[],limits:[]};
   db.sessions=db.sessions.filter(s=>s.until>now&&s.key===secret.slice(0,12));
   db.limits=db.limits.filter(x=>x.until>now);
   db.bookings=db.bookings.filter(b=>Date.parse(b.date+'T23:59:59+05:00')>now-30*86400000);
   db.questions=db.questions.filter(q=>Date.parse(q.created)>now-30*86400000);
   db.accounts??=[];
   db.closed=(db.closed||[]).filter(c=>Date.parse(c.to+'T23:59:59+05:00')>now-30*86400000);
   const active=owner&&db.sessions.find(s=>s.id===owner);
   const staff=active?.role==='manager';
   const profile=active?{role:active.role,user:active.user,name:active.name,phone:active.phone}:null;
   const startSession=async account=>{
     const s=randomCode(32);
     const {role,user,name,phone}=account;
     db.sessions=db.sessions.filter(x=>x.id!==owner);
     db.sessions.push({id:await digest(s),until:now+28800000,key:secret.slice(0,12),user,role,name,phone});
     setCookie=cookie(s,28800);payload={profile:{role,user,name,phone}};
   };
   let payload={ok:true},status=200,setCookie='';
   const checkStaff=()=>{if(!staff)err('Войдите в кабинет сотрудника.',401)};
   const limit=(name,max)=>{
    let rule=db.limits.find(r=>r.id===remote+name);
    if(!rule){rule={id:remote+name,count:0,until:now+600000};db.limits.push(rule)}
    if(++rule.count>max)err('Слишком много попыток. Попробуйте через 10 минут.',429)
   };
   const reserved=b=>db.bookings.some(x=>isBusy(x)&&overlaps(x,b));
   const closedAt=b=>db.closed.some(c=>inClosed(c,b));
   const shown=b=>({...onlyPublic(b),closed:closedAt(b)});
   const settle=()=>{
    for(const x of db.bookings){
     if(x.status==='Pending'&&(reserved(x)||closedAt(x)&&ahead(x)))event(x,'Conflict');
     else if(x.status==='Conflict'&&ahead(x)&&!reserved(x)&&!closedAt(x))event(x,'Pending')
    }
   };
   const copies=()=>store.copies||err('Резервные копии недоступны.',503);
   const find=()=>db.bookings.find(x=>x.id===p.id)||err('Запись не найдена.',404);
   switch(p.action){
    case 'schedule': return json({profile,faq:db.faq,bookings:db.bookings.filter(b=>b.status!=='Cancelled').map(({date,time,doctor,status})=>({date,time,doctor,status})),closed:db.closed.map(({doctor,from,to,start,end})=>({doctor,from,to,start,end})),questions:[]});
    case 'register':case 'login':{
     limit('login',15);
     const username=validText(p.user,3,32).toLowerCase(), password=p.password;
     if(!/^[a-z0-9_.-]{3,32}$/.test(username)||typeof password!=='string'||password.length>128)err('Для логина используйте от 3 до 32 латинских букв, цифр или знаков . _ -');
     const found=db.accounts.find(a=>a.user===username);
     if(p.action==='register'){
       if(password.length<10||password.trim().length<10)err('Пароль должен содержать от 10 символов.');
       if(found||['manager','patient'].includes(username)){status=409;payload={error:'Логин занят. Выберите другой.'};break}
       const name=validText(p.name,2,70);
       if(!/^[\p{L}][\p{L} .’'-]+$/u.test(name)||p.consent!==true)err('Проверьте имя и согласие.');
       const role=p.role==='manager'?'manager':'patient';
       if(role==='manager'){
        if(db.usedInvite||await digest(String(p.invite))!==inviteHash){status=403;payload={error:'Код приглашения неверен или уже использован.'};break}
        db.usedInvite=true;
       }else if(!/^\+7[67]\d{9}$/.test(p.phone))err('Проверьте телефон.');
       const salt=randomCode(20);
       const account={name,user:username,role,phone:role==='patient'?p.phone:'',salt,proof:await passwordKey(password,salt)};
       db.accounts.push(account);await startSession(account);break;
     }
     const value=await digest(password);
     if(username==='manager'&&value===secret)await startSession({user:username,name:'Администратор',role:'manager'});
     else if(username==='patient'&&value===clientHash)await startSession({user:username,name:'Алина',phone:'+77000000001',role:'patient'});
     else if(found&&await passwordKey(password,found.salt)===found.proof)await startSession(found);
     else {payload={error:'Неверный логин или пароль.'};status=401}
     break
    }
    case 'mine':if(active?.role!=='patient')err('Войдите как пациент.',401);return json({bookings:db.bookings.filter(b=>b.account===active.user).map(shown)});
    case 'logout':db.sessions=db.sessions.filter(s=>s.id!==owner);setCookie=cookie('',0);break;
    case 'dashboard':checkStaff();return json({bookings:db.bookings.map(({requestId,...b})=>b),questions:db.questions,faq:db.faq,closed:db.closed});
    case 'track':return json({booking:shown(find())});
    case 'create':{
     const {doctor,service,date,time,requestId}=p;
     if(!Object.hasOwn(services,service)||!services[service].includes(doctor))err('Врач не принимает по этой услуге.');
     checkDate(date,time);
     if(!/^[0-9a-f-]{36}$/.test(requestId)||p.consent!==true)err('Подтвердите согласие на обработку данных.');
     const name=validText(p.name,2,70),phone=validText(p.phone,12,12);
     if(!/^[\p{L}][\p{L} .’'-]+$/u.test(name)||!/^\+7[67]\d{9}$/.test(phone))err('Проверьте имя и номер телефона.');
     const prev=db.bookings.find(x=>x.requestId===requestId);if(prev)return json({booking:shown(prev)});
     limit('create',20);
     const b={id:'CE-'+randomCode(10),account:active?.role==='patient'?active.user:null,name,phone,doctor,service,date,time,requestId,created:stamp(),history:[]};
     if(reserved(b))err('Это время уже занято. Выберите другое.',409);
     if(closedAt(b))err('Врач не принимает в это время. Выберите другое.',409);
     if(db.bookings.some(x=>x.phone===phone&&overlaps(x,b)&&x.status!=='Cancelled'))err('Заявка на это время уже есть.',409);
     event(b,'Pending');db.bookings.unshift(b);payload={booking:shown(b)};break
    }
    case 'decision':case 'move':case 'patient':{
     if(p.action!=='patient')checkStaff();
     const b=find();
     if(b.status==='Cancelled'||b.history.length!==p.revision)err('Запись уже изменилась. Откройте её заново.',409);
     if(p.action==='move'){
      checkDate(p.date,p.time);
      if(b.date===p.date&&b.time===p.time)err('Укажите другое время.');
      if(reserved({...b,date:p.date,time:p.time}))err('Время уже занято.',409);
      if(closedAt({...b,date:p.date,time:p.time}))err('Врач не принимает в это время.',409);
      b.date=p.date;b.time=p.time;event(b,'Rescheduled');
     }else if(p.status==='Cancelled')event(b,'Cancelled');
     else if(p.status==='Confirmed'&&b.status===(p.action==='decision'?'Pending':'Rescheduled')&&!reserved(b)&&!closedAt(b)){
      checkDate(b.date,b.time);event(b,'Confirmed')
     }else err('Подтвердить эту запись нельзя.',409);
     settle();
     payload={booking:shown(b)};break
    }
    case 'ask':{
     limit('ask',25);const q={id:'Q-'+randomCode(10),text:validText(p.text,1,300),created:stamp(),answer:''};db.questions.unshift(q);payload={id:q.id};break
    }
    case 'answers':return json({questions:db.questions.filter(q=>Array.isArray(p.ids)&&p.ids.includes(q.id)).map(({id,answer})=>({id,answer}))});
    case 'reply':{checkStaff();let q=db.questions.find(q=>q.id===p.id);if(!q||q.answer)err('Этот вопрос уже закрыт.',409);q.answer=validText(p.answer,1,500);break}
    case 'faq':{checkStaff();let f={id:p.id||Date.now(),q:validText(p.q,3,150),a:validText(p.a,1,800),keys:validText(p.keys,1,180)};if(!Number.isSafeInteger(f.id))err('Неверный номер.');db.faq=db.faq.filter(x=>x.id!==f.id).concat(f);break}
    case 'close':{
     checkStaff();
     const {doctor,from,to,start,end}=p;checkClosure(p);
     const note=typeof p.note==='string'&&p.note.trim()?validText(p.note,1,120):'';
     if(db.closed.length>=300)err('Слишком много закрытых периодов. Удалите лишние.',409);
     if(db.closed.some(c=>c.doctor===doctor&&c.from===from&&c.to===to&&c.start===start&&c.end===end))err('Этот период уже закрыт.',409);
     const c={id:'T-'+randomCode(6),doctor,from,to,start,end,note,by:active.name,created:stamp()};
     // Менеджер подтверждает именно то число заявок, которое видел в форме.
     const hit=db.bookings.filter(b=>['Pending','Confirmed','Rescheduled'].includes(b.status)&&ahead(b)&&inClosed(c,b));
     if(hit.length!==p.affected)err('Заявки на это время изменились. Проверьте список и повторите.',409);
     db.closed.push(c);for(const b of hit)event(b,'Conflict');
     settle();payload={closure:c,affected:hit.length};break
    }
    case 'reopen':{
     checkStaff();if(!db.closed.some(c=>c.id===p.id))err('Этот период уже открыт.',409);
     db.closed=db.closed.filter(c=>c.id!==p.id);settle();break
    }
    case 'copies':checkStaff();return json({copies:await listCopies(copies())});
    case 'backup':{
     checkStaff();const target=copies();
     if(!v)err('Копировать пока нечего.',409);
     return json({copy:await saveCopy(target,db,'manual')});
    }
    case 'restore':{
     checkStaff();const source=copies();
     if(typeof p.key!=='string'||!describe(p.key))err('Копия не найдена.',404);
     const copy=await source.get(p.key);
     if(!copy)err('Копия не найдена.',404);
     if(!readable(copy))err('Копия повреждена. Расписание не изменено.',409);
     // Сначала сохраняем текущее состояние: восстановление можно отменить.
     payload={safety:await saveCopy(source,db,'restore',started)};
     restoreInto(db,copy);settle();break
    }
    default:err('Неизвестная операция.',400)
   }
   if(await store.write(db,v?.version))return json(payload,status,setCookie);
  }
  return json({error:'Расписание изменилось. Повторите действие.'},409);
 }catch(e){return json({error:e.status?e.message:'Сервер временно недоступен. Попробуйте ещё раз.'},e.status||503)}
}
