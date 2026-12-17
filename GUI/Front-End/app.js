/* منطق التطبيق وواجهته (يُحمَّل بعد data.js) */
const $=s=>document.querySelector(s);
const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const GR=['C01','C02','C03','C04','C05','C06','C07','C08','C09'],gDep=g=>{const n=+g.slice(1);return n<=3?'CS':n<=5?'AI':n<=7?'IS':'NT'};
const gName=g=>g[0]=='C'?`مجموعة ${g} (${DEP[gDep(g)]})`:g=='L1'?'المستوى الأول':g=='L2'?'المستوى الثاني':'المستوى الرابع - '+DEP[g.slice(2)];
const NAV=[['home','الرئيسية','ads'],['sched','جدولي','sd'],['courses','موادي ومجموعاتي','sd'],['asg','الواجبات','sd'],['att','الحضور','sd'],['gr','الدرجات والنتائج','sd'],['exams','الامتحانات','ads'],['msg','الرسائل','ads'],['ann','Announcements','ads'],['acc','إدارة الحسابات','a'],['browse','الجداول العامة','ads'],['cat','المواد والمتطلبات','ads'],['pw','حسابي','ads']];
const h=s=>{let x=5381;for(const c of s)x=(x*33^c.charCodeAt(0))>>>0;return x.toString(36)};
let db,me,view='home',cx={};
const save=()=>{try{localStorage.setItem('ccs4',JSON.stringify(db))}catch(e){toast('مساحة التخزين ممتلئة: قد لا يُحفظ الملف')}};
function seed(){db={users:[{id:'affairs',role:'admin',name:'شؤون الكلية',pw:h('Aff@2026'),ini:'Aff@2026',must:1}],posts:{},asg:[],att:{},gr:{},msgs:[],ann:[{t:'بدء الفصل الدراسي الأول 2026/2027',b:'تم نشر جداول المستوى الثالث. افتح قائمة جدولي لمراجعة محاضراتك وسكاشنك.',by:'شؤون الكلية',ts:Date.now()}],exams:[{c:'CSM311',ty:'ميدتيرم',d:'2026-12-13',tm:'10:30',r:'R-9001'},{c:'NTM313',ty:'ميدتيرم',d:'2026-12-15',tm:'12:30',r:'R-9202'},{c:'AIM315',ty:'ميدتيرم',d:'2026-12-16',tm:'10:30',r:'R-9201'}]};
Object.entries(ST).forEach(([k,n])=>{const p=rp();db.users.push({id:k,role:'doctor',name:n,pw:h(p),ini:p,must:1})});
db.users.push({id:'20260001',role:'student',name:'محمد أحمد',lv:3,dept:'CS',grp:'C01',pw:h('1234'),ini:'1234',must:1});save()}
try{db=JSON.parse(localStorage.getItem('ccs4'))}catch(e){}if(!db)seed();
const nm=k=>ST[k]||(db.users.find(u=>u.id==k)||{}).name||k,cn=c=>CO[c]?c+' - '+CO[c][0]:c;
const ent=g=>ALL.filter(e=>e.g.includes(g)),mine=()=>me.role=='student'?sEnt(me):me.role=='doctor'?ALL.filter(e=>e.st.includes(me.id)):[];
const myC=()=>[...new Set(mine().map(e=>e.c))],studs=c=>db.users.filter(u=>u.role=='student'&&scs(u).includes(c));
const opt=(a,s)=>a.map(([v,l])=>`<option value="${E(v)}" ${v==s?'selected':''}>${E(l)}</option>`).join('');
const fd=ts=>new Date(ts).toLocaleDateString(lang=='en'?'en-GB':'ar-EG'),v=id=>$('#'+id).value;
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2400)}
const cell=e=>`<div class="cell ${e.t=='S'?'sec':''}"><b>${E(cn(e.c))}</b><small>${e.t=='S'?'سكشن':'محاضرة'} ${e.g.length<4?e.g.join(' '):''} · ${e.r}</small><small>${e.st.map(nm).join(' / ')}</small></div>`;
const tbl=es=>`<div class="pn wrap"><table class="tbl"><tr><th>اليوم</th>${SL.map(s=>`<th>${s}</th>`).join('')}</tr>${DAYS.map((D,d)=>`<tr><th>${D}</th>${SL.map((_,s)=>`<td>${es.filter(e=>e.d==d&&e.s==s).map(cell).join('')}</td>`).join('')}</tr>`).join('')}</table></div>`;
function go(x,c){view=x;if(c)cx=c;$('#side')&&$('#side').classList.remove('open');render()}
function login(){const u=db.users.find(u=>u.id==v('lu').trim()&&u.pw==h(v('lp')));if(!u)return toast('اسم المستخدم أو كلمة المرور غير صحيحة');me=u;view=u.must?'pw':'home';render()}
function render(){
if(!me){$('#root').innerHTML=`<div class="login"><form class="pn f" onsubmit="login();return false"><div class="logo" style="color:var(--ink)"><i>ج</i>نظام تواصل الكلية</div><div class="mu">كلية الحاسبات ونظم المعلومات - جامعة 6 أكتوبر</div><input id="lu" placeholder="اسم المستخدم" autocomplete="username" required><input id="lp" type="password" placeholder="كلمة المرور" autocomplete="current-password" required><button class="btn">تسجيل الدخول</button><div class="mu">نسخة تجريبية: شؤون الكلية <b>affairs</b> / <b>Aff@2026</b>. الدكاترة: اسم المستخدم هو الكود (مثل <b>wa</b>) وكلمة المرور <b>123456</b>. الطالب التجريبي <b>20260001</b> / <b>1234</b>.</div></form></div>`;return}
const nav=NAV.filter(n=>n[2].includes(me.role[0]));
$('#root').innerHTML=`<div class="app"><aside id="side"><div class="logo"><i>ج</i>تواصل الكلية</div><nav>${nav.map(n=>`<button class="${n[0]==view?'on':''}" onclick="go('${n[0]}')">${n[1]}</button>`).join('')}</nav><div class="me"><b>${E(me.name)}</b><br>${{admin:'شؤون الكلية',doctor:'هيئة التدريس',student:'طالب'}[me.role]}<button onclick="me=null;render()">تسجيل الخروج</button></div></aside><main><button class="menu" onclick="$('#side').classList.toggle('open')">☰ القائمة</button>${V[view]()}</main></div>`}
const V={
home(){const es=mine(),t=new Date().getDay(),td=es.filter(e=>e.d==t).sort((a,b)=>a.s-b.s),cs=myC();
const st=me.role=='admin'?[['طلاب',db.users.filter(u=>u.role=='student').length],['أعضاء هيئة تدريس',db.users.filter(u=>u.role=='doctor').length],['إعلانات',db.ann.length]]:[['مواد',cs.length],['حصص اليوم',td.length],['واجبات مفتوحة',db.asg.filter(a=>cs.includes(a.c)&&(me.role=='doctor'||!a.subs[me.id])).length]];
return`<h1>أهلًا ${E(me.name)}</h1><div class="g g4">${st.map(s=>`<div class="pn st"><b>${s[1]}</b><span>${s[0]}</span></div>`).join('')}</div><div class="g g2">${me.role=='admin'?'':`<div class="pn"><h2>حصص اليوم</h2>${td.length?td.map(cell).join(''):'<p class="mu">لا توجد حصص اليوم.</p>'}</div>`}<div class="pn"><h2>آخر الإعلانات</h2>${db.ann.slice(0,3).map(a=>`<div class="item"><b>${E(a.t)}</b><p class="mu" style="margin:0">${E(a.b)}</p></div>`).join('')}</div></div>`},
sched(){return`<h1>جدولي</h1>${me.role=='student'?`<p class="mu">${gName(me.grp)}${me.lv==3?'':' - جدول تجريبي للعرض'}</p>`:''}${tbl(mine())}<p class="mu">الحصة الملوّنة بشريط أصفر هي سكشن.</p>`},
courses(){const cs=myC();if(!cx.c||!cs.includes(cx.c))cx.c=cs[0];if(!cx.c)return'<h1>موادي</h1><p class="mu">لا توجد مواد مسجلة.</p>';
const c=cx.c,P=db.posts[c]||[],tch=[...new Set(ALL.filter(e=>e.c==c).flatMap(e=>e.st))];
return`<h1>موادي ومجموعاتي</h1><div class="row">${cs.map(x=>`<button class="btn ${x==c?'':'gh'}" onclick="go('courses',{c:'${x}'})">${x}</button>`).join('')}</div><div class="g g2"><div class="pn"><h2>${E(cn(c))}</h2><p class="mu">${CO[c]?CO[c][1]+' ساعات - المتطلب: '+CO[c][2]:''}</p>${stf2(tch)}${me.role=='doctor'?`<h2 style="margin-top:14px">الطلاب (${studs(c).length})</h2>${studs(c).map(s=>`<div class="mu">${E(s.name)} - ${s.id}</div>`).join('')||'<p class="mu">لا يوجد طلاب بعد.</p>'}`:''}</div><div class="pn"><h2>مجموعة المادة</h2><form class="f" onsubmit="post('${c}');return false"><textarea id="px" rows="2" placeholder="اكتب منشورًا للمجموعة" required></textarea><button class="btn">نشر</button></form>${P.map(p=>`<div class="item"><b>${E(p.by)}</b> <span class="mu">${fd(p.ts)}</span><div>${E(p.t)}</div></div>`).join('')}</div></div>`},
asg(){const cs=myC();if(me.role=='doctor')return`<h1>الواجبات</h1><div class="g g2"><form class="pn f" onsubmit="addAsg();return false"><h2>واجب جديد</h2><select id="ac">${opt(cs.map(c=>[c,cn(c)]))}</select><input id="at" placeholder="عنوان الواجب" required><input id="ad" type="date" required><button class="btn">نشر الواجب</button></form><div class="pn"><h2>واجباتي</h2>${db.asg.filter(a=>a.by==me.id).map(a=>`<div class="item"><b>${E(a.t)}</b> <span class="tag">${a.c}</span><div class="mu">التسليم: ${a.d} - تم تسليم ${Object.keys(a.subs).length} من ${studs(a.c).length}</div>${Object.entries(a.subs).map(([u,s])=>`<div class="mu">${E(nm(u))}: ${E(s.f||'بدون ملف')} ${E(s.n)}</div>`).join('')}</div>`).join('')||'<p class="mu">لم تنشر واجبات بعد.</p>'}</div></div>`;
return`<h1>الواجبات</h1><div class="g g3">${db.asg.filter(a=>cs.includes(a.c)).map((a,i)=>{const s=a.subs[me.id];return`<div class="pn"><span class="tag">${a.c}</span><h2 style="margin-top:6px">${E(a.t)}</h2><div class="mu">آخر موعد: ${a.d}</div>${s?`<p style="color:var(--ok)">تم التسليم: ${E(s.f||'بدون ملف')}</p>`:`<form class="f" onsubmit="sub(${db.asg.indexOf(a)});return false"><input type="file" id="sf${db.asg.indexOf(a)}"><input id="sn${db.asg.indexOf(a)}" placeholder="ملاحظة (اختياري)"><button class="btn">تسليم الواجب</button></form>`}</div>`}).join('')||'<p class="mu">لا توجد واجبات حاليًا.</p>'}</div>`},
att(){const cs=myC();if(!cx.c||!cs.includes(cx.c))cx.c=cs[0];
if(me.role=='student')return`<h1>متابعة الحضور</h1><div class="pn wrap"><table class="tbl l"><tr><th>المادة</th><th>المحاضرات المسجلة</th><th>الحضور</th><th>النسبة</th></tr>${cs.map(c=>{const D=Object.values(db.att[c]||{}),p=D.filter(x=>x[me.id]).length,pc=D.length?Math.round(p/D.length*100):0;return`<tr><td>${E(cn(c))}</td><td>${D.length}</td><td>${p}</td><td style="min-width:120px">${D.length?pc+'%':'-'}<div class="bar"><i style="width:${pc}%;${pc<75&&D.length?'background:var(--er)':''}"></i></div></td></tr>`}).join('')}</table></div><p class="mu">أقل من 75% يعرّض الطالب للحرمان.</p>`;
const c=cx.c,d=cx.d||new Date().toISOString().slice(0,10),cur=(db.att[c]||{})[d]||{};
return`<h1>تسجيل الحضور</h1><div class="row"><select onchange="go('att',{c:this.value})">${opt(cs.map(x=>[x,cn(x)]),c)}</select><input type="date" id="dt" value="${d}" onchange="go('att',{c:'${c}',d:this.value})"></div><div class="pn">${studs(c).map(s=>`<label style="display:block;padding:6px 0"><input type="checkbox" class="ck" value="${s.id}" ${cur[s.id]?'checked':''}> ${E(s.name)} <span class="mu">${s.id}</span></label>`).join('')||'<p class="mu">لا يوجد طلاب.</p>'}<button class="btn" onclick="saveAtt('${c}','${d}')">حفظ الحضور</button></div>`},
gr(){const cs=myC();if(!cx.c||!cs.includes(cx.c))cx.c=cs[0];
if(me.role=='student')return`<h1>الدرجات والنتائج</h1><div class="pn wrap"><table class="tbl l"><tr><th>المادة</th><th>أعمال السنة (20)</th><th>ميدتيرم (20)</th><th>نهائي (60)</th><th>المجموع</th></tr>${cs.map(c=>{const g=(db.gr[c]||{})[me.id];return`<tr><td>${E(cn(c))}</td>${g?`<td>${g.a}</td><td>${g.m}</td><td>${g.f}</td><td><b>${+g.a+ +g.m+ +g.f}</b></td>`:'<td colspan="4" class="mu">لم تُرصد بعد</td>'}</tr>`}).join('')}</table></div>`;
const c=cx.c;return`<h1>رصد الدرجات</h1><div class="row"><select onchange="go('gr',{c:this.value})">${opt(cs.map(x=>[x,cn(x)]),c)}</select></div><div class="pn wrap"><table class="tbl l"><tr><th>الطالب</th><th>أعمال (20)</th><th>ميدتيرم (20)</th><th>نهائي (60)</th></tr>${studs(c).map(s=>{const g=(db.gr[c]||{})[s.id]||{};return`<tr><td>${E(s.name)}</td>${['a','m','f'].map(k=>`<td><input type="number" min="0" max="${k=='f'?60:20}" style="width:80px" data-u="${s.id}" data-k="${k}" value="${g[k]??''}"></td>`).join('')}</tr>`}).join('')}</table><br><button class="btn" onclick="saveGr('${c}')">حفظ الدرجات</button></div>`},
exams(){const cs=me.role=='admin'?Object.keys(CO):myC(),L=db.exams.filter(e=>(me.role=='admin'||cs.includes(e.c))&&(me.role!='student'||e.st!='pending')).sort((a,b)=>a.d>b.d?1:-1);
return`<h1>جدول الامتحانات</h1><div class="g g2"><div class="pn wrap"><table class="tbl l"><tr><th>المادة</th><th>النوع</th><th>التاريخ</th><th>الوقت</th><th>القاعة</th><th></th></tr>${L.map(e=>`${(()=>{const i=db.exams.indexOf(e);return me.role=='student'?`<tr><td>${E(cn(e.c))}</td><td>${E(e.ty)}</td><td>${e.d}</td><td>${e.tm}</td><td>${e.r}</td><td></td></tr>`:`<tr><td>${E(cn(e.c))}</td><td>${E(e.ty)}${e.st=='pending'?' <span class="tag" style="background:#FFF1D1;color:#8A5B00">بانتظار الموافقة</span>':''}</td><td><input type="date" id="xd${i}" value="${e.d}"></td><td><input type="time" id="xt${i}" value="${e.tm}"></td><td><input id="xr${i}" list="rooms" value="${E(e.r)}" size="8"></td><td>${e.st=='pending'&&me.role=='admin'?`<button class="btn" onclick="apprX(${i})">موافقة</button> `:''}<button class="btn" onclick="saveX(${i})">حفظ</button> <button class="btn rd" onclick="delX(${i},this)">حذف</button></td></tr>`})()}`).join('')||'<tr><td colspan="5" class="mu">لا توجد امتحانات.</td></tr>'}</table></div>${me.role=='student'?'':`<form class="pn f" onsubmit="addEx();return false"><h2>إضافة امتحان</h2><select id="ec">${opt(cs.map(c=>[c,cn(c)]))}</select><select id="et"><option>ميدتيرم</option><option>عملي</option><option>نهائي</option><option>كويز</option></select><input id="ed" type="date" required><input id="etm" type="time" required><select id="er">${opt(ROOMS.map(r=>[r,r]))}</select><button class="btn">إضافة</button></form>`}</div>`},
msg(){const base=me.role=='admin'?db.users.filter(u=>u.id!=me.id):me.role=='student'?[...new Set(myC().flatMap(c=>ALL.filter(e=>e.c==c&&e.g.includes(me.grp)).flatMap(e=>e.st)))].map(k=>db.users.find(u=>u.id==k)).filter(Boolean).concat(db.users.filter(u=>u.role=='admin')):[...new Set(myC().flatMap(studs).map(s=>s.id))].map(i=>db.users.find(u=>u.id==i)).concat(db.users.filter(u=>u.role=='admin'));
const C=base.slice(0,60),p=cx.p||(C[0]||{}).id,T=db.msgs.filter(m=>(m.f==me.id&&m.t==p)||(m.t==me.id&&m.f==p));
return`<h1>الرسائل</h1><div class="pn chat"><div class="cl">${C.map(u=>`<button class="${u.id==p?'on':''}" onclick="go('msg',{p:'${u.id}'})">${E(u.name)}</button>`).join('')||'<p class="mu" style="padding:12px">لا توجد جهات اتصال.</p>'}</div><div class="cv"><div class="ms" id="ms">${T.map(m=>`<div class="m ${m.f==me.id?'me2':''}">${E(m.x)}</div>`).join('')||'<p class="mu">ابدأ المحادثة.</p>'}</div><form class="sd" onsubmit="send('${p}');return false"><input id="mx" placeholder="اكتب رسالتك" autocomplete="off" required><button class="btn">إرسال</button></form></div></div>`},
ann(){return`<h1>الإعلانات</h1><div class="g g2"><div class="pn">${db.ann.map(a=>`<div class="item"><b>${E(a.t)}</b><p style="margin:2px 0">${E(a.b)}</p><span class="mu">${E(a.by)} - ${fd(a.ts)}</span></div>`).join('')}</div>${me.role=='student'?'':`<form class="pn f" onsubmit="addAnn();return false"><h2>نشر إعلان</h2><input id="nt" placeholder="العنوان" required><textarea id="nb" rows="4" placeholder="نص الإعلان" required></textarea><button class="btn">نشر</button></form>`}</div>`},
acc(){const L=db.users.filter(u=>!cx.r||u.role==cx.r);
return`<h1>إدارة الحسابات</h1><div class="g g2"><form class="pn f" onsubmit="addUser();return false"><h2>إنشاء حساب</h2><select id="ur" onchange="">${opt([['student','طالب'],['doctor','عضو هيئة تدريس']])}</select><input id="un" placeholder="الاسم الكامل" required><input id="ui" placeholder="اسم المستخدم (الرقم الجامعي للطالب)" required><input id="up" placeholder="كلمة المرور المبدئية" required><select id="ul">${opt([[1,'المستوى الأول'],[2,'المستوى الثاني'],[3,'المستوى الثالث'],[4,'المستوى الرابع']],3)}</select><select id="ud">${opt(Object.entries(DEP))}</select><select id="ug">${opt(GR.map(g=>[g,g+' - '+DEP[gDep(g)]]))}</select><div class="mu">للمستوى الثالث تُستخدم المجموعة، وللمستويات الأخرى يُستخدم القسم. يغيّر المستخدم كلمة المرور عند أول دخول.</div><button class="btn">إنشاء الحساب</button></form><form class="pn f" onsubmit="setPw();return false"><h2>تعيين كلمة مرور جديدة</h2><select id="sp">${opt(db.users.filter(u=>u.id!=me.id).map(u=>[u.id,u.name+' ('+u.id+')']))}</select><input id="sw" placeholder="كلمة المرور الجديدة" required><button class="btn">تعيين</button></form></div><div class="pn wrap"><div class="row"><select onchange="go('acc',{r:this.value})">${opt([['','كل الحسابات'],['student','الطلاب'],['doctor','هيئة التدريس']],cx.r||'')}</select><span class="mu">${L.length} حساب</span></div><table class="tbl l"><tr><th>الاسم</th><th>اسم المستخدم</th><th>الدور</th><th>المجموعة</th><th></th></tr>${L.map(u=>`<tr><td>${E(u.name)}</td><td>${E(u.id)}</td><td>${{admin:'شؤون',doctor:'هيئة تدريس',student:'طالب'}[u.role]}</td><td>${u.grp?E(u.grp):'-'}</td><td>${u.role=='student'?`<button class="btn rd" onclick="delU('${u.id}')">حذف</button>`:''}</td></tr>`).join('')}</table></div>`},
browse(){const m=cx.m||'g',L={g:[...GR,'L1','L2','L4CS','L4AI','L4IS','L4NT'].map(x=>[x,gName(x)]),d:Object.entries(ST),r:ROOMS.map(r=>[r,r])}[m],x=cx.v&&L.some(a=>a[0]==cx.v)?cx.v:L[0][0];
const es=ALL.filter(e=>m=='g'?e.g.includes(x):m=='d'?e.st.includes(x):e.r==x);
return`<h1>الجداول العامة</h1><div class="row"><select onchange="go('browse',{m:this.value,v:''})">${opt([['g','حسب المجموعة'],['d','حسب الدكتور'],['r','حسب القاعة']],m)}</select><select onchange="go('browse',{m:'${m}',v:this.value})">${opt(L,x)}</select></div>${tbl(es)}<p class="mu">جداول المستوى الثالث مأخوذة من جدول الكلية. جداول المستويات الأول والثاني والرابع تجريبية.</p>`},
cat(){const lv=cx.l||'3',L=Object.entries(CO).filter(a=>a[0][3]==lv);return`<h1>المواد والمتطلبات</h1><div class="row">${[1,2,3,4].map(n=>`<button class="btn ${n==lv?'':'gh'}" onclick="go('cat',{l:'${n}'})">المستوى ${n}</button>`).join('')}</div><div class="pn wrap"><table class="tbl l"><tr><th>الكود</th><th>المادة</th><th>الساعات</th><th>المتطلب السابق</th></tr>${L.map(([c,a])=>`<tr><td>${c}</td><td>${E(a[0])}</td><td>${a[1]}</td><td>${E(pt(c))}</td></tr>`).join('')}</table></div><p class="mu">الفصل الدراسي الأول فقط. حسب لائحة 2 - يحق للطالب التخرج بعد إتمام 103 ساعات معتمدة على الأقل.</p>`},
pw(){return`<h1>حسابي</h1>${me.must?'<div class="pn" style="border-color:var(--wn)">هذا أول دخول لك. غيّر كلمة المرور للمتابعة.</div>':''}<form class="pn f" style="max-width:420px" onsubmit="chPw();return false"><div><b>${E(me.name)}</b><div class="mu">اسم المستخدم: ${E(me.id)}</div></div><input id="o" type="password" placeholder="كلمة المرور الحالية" required><input id="n1" type="password" placeholder="كلمة المرور الجديدة (6 أحرف على الأقل)" required><input id="n2" type="password" placeholder="تأكيد كلمة المرور الجديدة" required><button class="btn">تغيير كلمة المرور</button></form>`}};
function chPw(){if(h(v('o'))!=me.pw)return toast('كلمة المرور الحالية غير صحيحة');if(v('n1').length<6)return toast('كلمة المرور يجب ألا تقل عن 6 أحرف');if(v('n1')!=v('n2'))return toast('كلمة المرور وتأكيدها غير متطابقين');me.pw=h(v('n1'));delete me.must;delete me.ini;save();toast('تم تغيير كلمة المرور');go('home')}
function post(c){(db.posts[c]=db.posts[c]||[]).unshift({by:me.name,t:v('px'),ts:Date.now()});save();render()}
function addAsg(){db.asg.unshift({c:v('ac'),t:v('at'),d:v('ad'),by:me.id,subs:{}});save();toast('تم نشر الواجب');render()}
function sub(i){const f=$('#sf'+i).files[0];db.asg[i].subs[me.id]={f:f?f.name:'',n:v('sn'+i),ts:Date.now()};save();toast('تم تسليم الواجب');render()}
function saveAtt(c,d){const o={};document.querySelectorAll('.ck').forEach(k=>o[k.value]=k.checked);(db.att[c]=db.att[c]||{})[d]=o;save();toast('تم حفظ الحضور')}
function saveGr(c){const g=db.gr[c]=db.gr[c]||{};document.querySelectorAll('[data-u]').forEach(i=>{if(i.value!=='')(g[i.dataset.u]=g[i.dataset.u]||{a:0,m:0,f:0})[i.dataset.k]=+i.value});save();toast('تم حفظ الدرجات')}
function addEx(){db.exams.push({c:v('ec'),ty:v('et'),d:v('ed'),tm:v('etm'),r:v('er')});save();toast('تمت إضافة الامتحان');render()}
function send(p){if(!p)return;db.msgs.push({f:me.id,t:p,x:v('mx'),ts:Date.now()});save();cx.p=p;render();const m=$('#ms');if(m)m.scrollTop=m.scrollHeight}
function addAnn(){db.ann.unshift({t:v('nt'),b:v('nb'),by:me.name,ts:Date.now()});save();toast('تم نشر الإعلان');render()}
function addUser(){const id=v('ui').trim();if(db.users.some(u=>u.id==id))return toast('اسم المستخدم مستخدم بالفعل');if(v('up').length<4)return toast('كلمة المرور قصيرة');const r=v('ur'),lv=+v('ul'),dp=v('ud');
const u={id,role:r,name:v('un').trim(),pw:h(v('up')),must:1};if(r=='student'){u.lv=lv;u.dept=lv==3?gDep(v('ug')):dp;u.grp=lv==3?v('ug'):lv<3?'L'+lv:'L4'+dp}db.users.push(u);save();toast('تم إنشاء الحساب');render()}
function setPw(){const u=db.users.find(u=>u.id==v('sp'));u.pw=h(v('sw'));u.must=1;save();toast('تم تعيين كلمة المرور. سيغيّرها المستخدم عند أول دخول');render()}
function delU(i){if(!confirm('حذف هذا الحساب؟'))return;db.users=db.users.filter(u=>u.id!=i);save();render()}
/* ===== v2: مرفقات، جمهور الإعلانات، تنبيهات، إدارة حسابات جديدة ===== */
function rp(){return Math.random().toString(36).slice(2,8)}
const VG=[...GR,'L1','L2','L4CS','L4AI','L4IS','L4NT'],MAXF=1500000,SM=[525,630,750,855];
function vis(a){if(!a.aud||a.aud=='all'||me.role!='student')return true;return a.aud[0]=='g'?me.grp==a.aud.slice(2):myC().includes(a.aud.slice(2))}
const audL=a=>!a.aud||a.aud=='all'?'للجميع':a.aud[0]=='g'?gName(a.aud.slice(2)):a.aud[0]=='d'?'طلاب قسم '+(DEP[a.aud.slice(2)]||''):a.aud[0]=='l'?'طلاب المستوى '+a.aud.slice(2):a.aud.slice(2);
function rd(id){return new Promise(r=>{const el=$('#'+id),f=el&&el.files[0];if(!f)return r(null);if(f.size>MAXF){toast('الملف أكبر من 1.5 ميجا');return r(false)}const x=new FileReader();x.onload=()=>r({n:f.name,t:f.type,d:x.result});x.readAsDataURL(f)})}
const FR=[],ft1=a=>{FR.push(a);const i=FR.length-1;if(/^image\//.test(a.t||'')||/\.(png|jpe?g|gif|webp)$/i.test(a.n))return`<img ${a.d?`src="${a.d}"`:''} data-fk="${E(a.k||'')}" alt="${E(a.n)}" onclick="vf(${i})" style="max-width:100%;max-height:260px;border-radius:10px;margin-top:6px;display:block;cursor:zoom-in">`;return`<button type="button" class="tag" style="margin-top:6px;border:0;cursor:pointer" onclick="vf(${i})">📎 ${E(a.n)}${a.s?' ('+(a.s>1048576?(a.s/1048576).toFixed(1)+' MB':Math.max(1,Math.round(a.s/1024))+' KB')+')':''}</button>`},ft=a=>!a?'':Array.isArray(a)?a.map(ft1).join(''):ft1(a);
const fi=id=>`<label class="mu">إرفاق حتى 5 ملفات (PDF / DOCX / PPTX / XLSX / PNG / JPG / ZIP) - كل ملف حتى 25 ميجا</label><input type="file" id="${id}" multiple accept=".pdf,.docx,.pptx,.xlsx,.png,.jpg,.jpeg,.zip">`;
const bd=id=>{const s=me.seen||{},n=id=='msg'?db.msgs.filter(m=>m.t==me.id&&!m.rd).length:id=='ann'?db.ann.filter(a=>vis(a)&&a.by!=me.name&&a.ts>(s.a||0)).length:id=='notif'?notifs().filter(x=>!nRead(x)).length:id=='regreq'?db.users.reduce((t,u)=>t+(u.rq||[]).length,0):0;return n?`<span class="bd">${n}</span>`:''};
function go(x,c){view=x;if(c)cx=c;if(x=='msg'||x=='ann'){me.seen=me.seen||{};me.seen[x=='msg'?'m':'a']=Date.now();save()}const s=$('#side');if(s)s.classList.remove('open');render()}
let th='';function tgTheme(){th=th=='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',th)}
function fq(s,t){document.querySelectorAll(s).forEach(e=>e.style.display=e.textContent.includes(t)?'':'none')}
function tgF(){const r=v('ur'),l=v('ul');$('#wl').style.display=r=='student'?'':'none';$('#ug').style.display=l==3?'':'none';$('#ud').style.display=l==3?'none':''}
function nextCls(es){const n=new Date(),dy=n.getDay(),cu=n.getHours()*60+n.getMinutes();let b=null;es.forEach(e=>{let m=((e.d-dy+7)%7)*1440+SM[e.s]-cu;if(m<0)m+=10080;if(!b||m<b.m)b={e,m}});return b}
const fmt=m=>{const d=Math.floor(m/1440),k=Math.floor(m%1440/60);return lang=='en'?(d?d+'d ':'')+(k?k+'h ':'')+(m%60)+'m':(d?d+' يوم ':'')+(k?k+' ساعة ':'')+(m%60)+' دقيقة'};
function render(){FR.length=0;
if(me&&me.must&&view!='pw')view='pw';
if(!me){$('#root').innerHTML=`<div class="login"><form class="pn f" onsubmit="login();return false"><div class="logo" style="color:var(--ink)"><i>ج</i>نظام تواصل الكلية</div><div class="mu">كلية الحاسبات ونظم المعلومات - جامعة 6 أكتوبر</div><input id="lu" placeholder="اسم المستخدم أو الرقم الجامعي" autocomplete="username" required><input id="lp" type="password" placeholder="كلمة المرور" autocomplete="current-password" required><button class="btn">تسجيل الدخول</button><div class="mu">بيانات الدخول تصلك من شؤون الكلية.</div><button type="button" class="btn gh" onclick="lg='fp';render()">نسيت كلمة المرور؟</button><button type="button" class="btn gh" onclick="lg='reg';render()">إنشاء حساب جديد</button><button type="button" class="btn gh" onclick="setLang()">${lang=='en'?'العربية':'English'}</button></form></div>`;return}
const nav=NAV.filter(n=>n[2].includes(me.role[0]));
$('#root').innerHTML=`<div class="app"><aside id="side"><div class="logo"><i>ج</i>تواصل الكلية</div><nav>${nav.map(n=>`<button class="${n[0]==view?'on':''}" onclick="go('${n[0]}')">${n[1]}${bd(n[0])}</button>`).join('')}</nav><div class="me"><b>${E(me.name)}</b><br>${{admin:'شؤون الكلية',doctor:'هيئة التدريس',student:'طالب'}[me.role]}${me.role=='student'?'<br>'+DEP[me.dept]+' - المستوى '+me.lv:''}<button onclick="setLang()">${lang=='en'?'العربية':'English'}</button><button onclick="tgTheme()">🌓 الوضع الليلي / النهاري</button><button onclick="me=null;render()">تسجيل الخروج</button></div></aside><main><button class="menu" onclick="$('#side').classList.toggle('open')">☰ القائمة</button>${V[view]()}</main></div>`}
V.home=function(){const es=mine(),cs=myC(),t=new Date().getDay(),td=es.filter(e=>e.d==t).sort((a,b)=>a.s-b.s),nx=es.length?nextCls(es):null;let al='';
db.ann.filter(a=>a.urgent&&vis(a)).slice(0,2).forEach(a=>al+=`<div class="alert er"><b>عاجل:</b> ${E(a.t)} ${E(a.b)}</div>`);
if(me.role=='student'){cs.forEach(c=>{const D=Object.values(db.att[c]||{});if(D.length){const p=D.filter(x=>x[me.id]).length/D.length*100;if(p<75)al+=`<div class="alert er">حضورك في ${E(cn(c))} ${Math.round(p)}% وهو أقل من الحد الأدنى 75%.</div>`}});
db.asg.filter(a=>cs.includes(a.c)&&!a.subs[me.id]).forEach(a=>{const dl=(new Date(a.d)-Date.now())/864e5;if(dl<3)al+=`<div class="alert">${dl<-1?'فات موعد':'اقترب موعد'} تسليم «${E(a.t)}» (${E(a.c)}) - ${a.d}</div>`})}
const st=me.role=='admin'?[['طلاب',db.users.filter(u=>u.role=='student').length],['هيئة تدريس',db.users.filter(u=>u.role=='doctor').length],['حسابات لم تُفعَّل',db.users.filter(u=>u.must).length],['إعلانات',db.ann.length]]:[['مواد',cs.length],['حصص اليوم',td.length],['واجبات مفتوحة',db.asg.filter(a=>cs.includes(a.c)&&(me.role=='doctor'||!a.subs[me.id])).length]];
return`<h1>أهلًا ${E(me.name)}</h1>${al}${nx?`<div class="hero"><div>الحصة القادمة</div><b>${E(cn(nx.e.c))}</b><div>${nx.e.t=='S'?'سكشن':'محاضرة'} · ${nx.e.r} · ${DAYS[nx.e.d]} ${SL[nx.e.s]}</div><div class="cd">${lang=='en'?'In ':'بعد '}${fmt(nx.m)}</div></div>`:''}${me.role=='admin'?`<div class="row"><button class="btn" onclick="go('acc')">إنشاء حسابات</button><button class="btn gh" onclick="go('ann')">نشر إعلان أو ملف</button><button class="btn gh" onclick="go('exams')">جدول الامتحانات</button></div>`:''}<div class="g g4">${st.map(s=>`<div class="pn st"><b>${s[1]}</b><span>${s[0]}</span></div>`).join('')}</div><div class="g g2">${me.role=='admin'?'':`<div class="pn"><h2>حصص اليوم</h2>${td.length?td.map(cell).join(''):'<p class="mu">لا توجد حصص اليوم.</p>'}</div>`}<div class="pn"><h2>آخر الإعلانات</h2>${db.ann.filter(vis).slice(0,3).map(a=>`<div class="item"><b>${E(a.t)}</b><p class="mu" style="margin:0">${E(a.b)}</p></div>`).join('')}</div></div>`};
V.courses=function(){const cs=myC();if(!cx.c||!cs.includes(cx.c))cx.c=cs[0];if(!cx.c)return'<h1>موادي</h1><p class="mu">لا توجد مواد مسجلة.</p>';
const c=cx.c,P=db.posts[c]||[],tch=[...new Set(ALL.filter(e=>e.c==c).flatMap(e=>e.st))];
return`<h1>موادي ومجموعاتي</h1><div class="row">${cs.map(x=>`<button class="btn ${x==c?'':'gh'}" onclick="go('courses',{c:'${x}'})">${x}</button>`).join('')}</div><div class="g g2"><div class="pn"><h2>${E(cn(c))}</h2><p class="mu">${CO[c]?CO[c][1]+' ساعات - المتطلب: '+CO[c][2]:''}</p>${stf2(tch)}${me.role=='doctor'?`<h2 style="margin-top:14px">الطلاب (${studs(c).length})</h2>${studs(c).map(s=>`<div class="mu">${E(s.name)} - ${s.id}</div>`).join('')||'<p class="mu">لا يوجد طلاب بعد.</p>'}`:''}</div><div class="pn"><h2>مجموعة المادة</h2><form class="f" onsubmit="post('${c}');return false"><textarea id="px" rows="2" placeholder="اكتب منشورًا للمجموعة"></textarea>${fi('pf')}<button class="btn">نشر</button></form>${P.map(p=>`<div class="item"><b>${E(p.by)}</b> <span class="mu">${fd(p.ts)}</span><div>${E(p.t)}</div>${ft(p.a)}</div>`).join('')}</div></div>`};
async function post(c){const f=await rd('pf');if(f===false)return;const x=v('px').trim();if(!x&&!f)return;(db.posts[c]=db.posts[c]||[]).unshift({by:me.name,t:x,a:f,ts:Date.now()});save();render()}
V.ann=function(){const cs=me.role=='admin'?[...new Set(ALL.map(e=>e.c))]:myC(),A=cs.map(c=>['c:'+c,'طلاب '+cn(c)]),O=me.role=='admin'?[['all','للجميع'],...Object.entries(DEP).map(([k,n])=>['d:'+k,'طلاب قسم '+n]),...[1,2,3,4].map(l=>['l:'+l,'طلاب المستوى '+l]),...VG.map(g=>['g:'+g,gName(g)]),...A]:A;
return`<h1>Announcements &amp; Files</h1><div class="g g2"><div class="pn">${db.ann.filter(vis).map(a=>`<div class="item ${a.urgent?'urg':''}">${a.urgent?'<span class="tag" style="background:#FBE3E3;color:var(--er)">عاجل</span> ':''}<b>${E(a.t)}</b><p style="margin:2px 0">${E(a.b)}</p>${ft(a.a)}<div class="mu">${E(a.by)} - ${fd(a.ts)} - ${E(audL(a))}</div>${me.role=='admin'||a.by==me.name?`<button class="btn rd" style="margin-top:6px" onclick="delA(${a.ts},this)">حذف</button>`:''}</div>`).join('')}</div>${me.role=='student'?'':`<form class="pn f" onsubmit="addAnn();return false"><h2>نشر إعلان أو إرسال ملف</h2><input id="nt" placeholder="العنوان" required><textarea id="nb" rows="3" placeholder="نص الإعلان (اختياري)"></textarea><select id="na">${opt(O.map(o=>[o[0],'إلى: '+o[1]]))}</select>${fi('nf')}<label><input type="checkbox" id="nu"> إعلان عاجل</label><button class="btn">نشر</button></form>`}</div>`};
async function addAnn(){const f=await rd('nf');if(f===false)return;const a=v('na');if(!a)return toast('اختر الجمهور المستهدف');db.ann.unshift({t:v('nt'),b:v('nb'),a:f,aud:a,urgent:$('#nu').checked,by:me.name,ts:Date.now()});save();toast('تم النشر');render()}
V.msg=function(){const sd=k=>db.users.find(u=>u.id==k),ad=db.users.filter(u=>u.role=='admin'&&u.id!=me.id);
const base=me.role=='admin'?db.users.filter(u=>u.id!=me.id):me.role=='student'?[...new Set(mine().flatMap(e=>e.st))].map(sd).filter(Boolean).concat(ad):[...new Set(myC().flatMap(studs).map(s=>s.id))].map(sd).concat(ad);
const C=base.slice(0,150),p=cx.p||(C[0]||{}).id,T=db.msgs.filter(m=>(m.f==me.id&&m.t==p)||(m.t==me.id&&m.f==p));
return`<h1>الرسائل</h1><div class="pn chat"><div class="cl"><input placeholder="بحث" style="width:100%;border-radius:0" oninput="fq('.cl button',this.value)">${C.map(u=>`<button class="${u.id==p?'on':''}" onclick="go('msg',{p:'${u.id}'})">${E(u.name)}</button>`).join('')||'<p class="mu" style="padding:12px">لا توجد جهات اتصال.</p>'}</div><div class="cv"><div class="ms" id="ms">${T.map(m=>`<div class="m ${m.f==me.id?'me2':''}">${E(m.x)}${ft(m.a)}</div>`).join('')||'<p class="mu">ابدأ المحادثة.</p>'}</div><form class="sd" style="flex-wrap:wrap" onsubmit="send('${p}');return false"><input id="mx" placeholder="اكتب رسالتك" autocomplete="off"><input type="file" id="mf" style="max-width:150px" accept="image/*,.pdf,.txt,.doc,.docx,.ppt,.pptx,.xls,.xlsx"><button class="btn">إرسال</button></form></div></div>`};
async function send(p){if(!p)return;const f=await rd('mf');if(f===false)return;const x=v('mx').trim();if(!x&&!f)return;db.msgs.push({f:me.id,t:p,x,a:f,ts:Date.now()});save();cx.p=p;render();const m=$('#ms');if(m)m.scrollTop=m.scrollHeight}
V.acc=function(){return`<h1>إدارة الحسابات</h1><div class="g g2"><form class="pn f" onsubmit="addUser();return false"><h2>إنشاء حساب</h2><select id="ur" onchange="tgF()">${opt([['student','طالب'],['doctor','عضو هيئة تدريس / معيد']])}</select><input id="un" placeholder="الاسم الكامل" required><input id="ui" placeholder="اسم المستخدم (الرقم الجامعي للطالب)" required><input id="up" placeholder="كلمة المرور المبدئية (اتركها فارغة للتوليد)"><div id="wl" class="f"><select id="ul" onchange="tgF()">${opt([[1,'المستوى الأول'],[2,'المستوى الثاني'],[3,'المستوى الثالث'],[4,'المستوى الرابع']],3)}</select><select id="ug">${opt(GR.map(g=>[g,g+' - '+DEP[gDep(g)]]))}</select><select id="ud" style="display:none">${opt(Object.entries(DEP))}</select></div><button class="btn">إنشاء الحساب</button></form><div class="g"><form class="pn f" onsubmit="bulk();return false"><h2>إضافة طلاب دفعة واحدة</h2><textarea id="bk" rows="4" placeholder="سطر لكل طالب: الاسم،الرقم الجامعي،المجموعة&#10;مثال: سارة علي،20260002،C03"></textarea><div class="mu">المجموعات: C01 إلى C09، أو L1 / L2 / L4CS / L4AI / L4IS / L4NT. تُولَّد كلمة مرور لكل طالب.</div><button class="btn">إضافة الطلاب</button></form><form class="pn f" onsubmit="setPw();return false"><h2>تعيين كلمة مرور جديدة</h2><select id="sp">${opt(db.users.filter(u=>u.id!=me.id).map(u=>[u.id,u.name+' ('+u.id+')']))}</select><input id="sw" placeholder="كلمة المرور الجديدة" required><button class="btn">تعيين</button></form></div></div><div class="pn wrap"><div class="row"><input placeholder="بحث بالاسم أو الكود" oninput="fq('.rw',this.value)"><select onchange="go('acc',{r:this.value})">${opt([['','كل الحسابات'],['student','الطلاب'],['doctor','هيئة التدريس']],cx.r||'')}</select></div><table class="tbl l"><tr><th>الاسم</th><th>اسم المستخدم</th><th>الدور</th><th>المجموعة</th><th>التخصص</th><th>المواد</th><th>كلمة المرور المبدئية</th><th></th></tr>${db.users.filter(u=>!cx.r||u.role==cx.r).map(u=>`<tr class="rw"><td>${E(u.name)}</td><td>${E(u.id)}<span style="display:none">${E(u.email||'')}</span><input type="email" value="${E(u.email||'')}" onchange="setEm('${u.id}',this)" style="display:block;width:100%;min-width:190px;margin-top:4px"></td><td>${{admin:'شؤون',doctor:'هيئة تدريس',student:'طالب'}[u.role]}</td><td>${u.grp?E(u.grp):'-'}</td><td>${E(spec(u))}</td><td>${crs(u)}</td><td>${u.must&&u.ini?`<code>${E(u.ini)}</code>`:'<span style="color:var(--ok)">تم التغيير ✓</span>'}</td><td>${acts(u)}<button class="btn gh" onclick="cx.eu='${u.id}';render()">تعديل</button> ${u.id!=me.id?`<button class="btn rd" onclick="delU('${u.id}',this)">حذف</button>`:''}</td></tr>`).join('')}</table></div><p class="mu">كلمة المرور المبدئية تظهر هنا حتى يغيّرها المستخدم في أول دخول، وبعدها لا يراها أحد.</p>`};
function addUser(){const id=v('ui').trim(),pw=v('up').trim()||rp();if(db.users.some(u=>u.id==id))return toast('اسم المستخدم مستخدم بالفعل');const r=v('ur'),lv=+v('ul'),dp=v('ud'),u={id,role:r,name:v('un').trim(),pw:h(pw),ini:pw,must:1};if(r=='student'){u.lv=lv;u.dept=lv==3?gDep(v('ug')):dp;u.grp=lv==3?v('ug'):lv<3?'L'+lv:'L4'+dp}db.users.push(u);save();toast('تم إنشاء الحساب. كلمة المرور المبدئية: '+pw);render()}
function bulk(){let n=0;v('bk').split('\n').forEach(l=>{let[a,b,g]=l.split(/[,،\t]/).map(x=>(x||'').trim());g=(g||'').toUpperCase();if(!a||!b||!VG.includes(g)||db.users.some(u=>u.id==b))return;const p=rp();db.users.push({id:b,role:'student',name:a,lv:g[0]=='C'?3:g=='L1'?1:g=='L2'?2:4,dept:g[0]=='C'?gDep(g):g.slice(2)||'CS',grp:g,pw:h(p),ini:p,must:1});n++});save();toast('تم إنشاء '+n+' حساب');render()}
function setPw(){const u=db.users.find(u=>u.id==v('sp')),p=v('sw');u.pw=h(p);u.ini=p;u.must=1;save();toast('تم تعيين كلمة المرور. سيغيّرها المستخدم عند أول دخول');render()}
function delU(i,b){if(!b.dataset.s){b.dataset.s=1;b.textContent='اضغط للتأكيد';return}db.users=db.users.filter(u=>u.id!=i);save();toast('تم حذف الحساب');render()}

/* ===== v3: عارض الملفات + تبديل اللغة ===== */
let lang='ar';try{lang=localStorage.getItem('ccs_lang')||'ar'}catch(e){}
function setLang(){lang=lang=='en'?'ar':'en';try{localStorage.setItem('ccs_lang',lang)}catch(e){}render()}
const LJ={},CDN='https://cdnjs.cloudflare.com/ajax/libs/';
function lj(u){return LJ[u]||(LJ[u]=new Promise((r,j)=>{const s=document.createElement('script');s.src=u;s.onload=r;s.onerror=()=>j(new Error('load'));document.head.appendChild(s)}))}
const u8=a=>{const b=atob(a.d.split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
async function vf(i){const a=FR[i];if(!a)return;let o=$('#vw');if(o)o.remove();o=document.createElement('div');o.id='vw';
o.innerHTML=`<div class="vh"><b>${E(a.n)}</b><span><a class="btn gh" style="text-decoration:none" href="${a.d}" download="${E(a.n)}" target="_blank">تحميل</a> <button class="btn" onclick="$('#vw').remove()">إغلاق</button></span></div><div class="vb" id="vb">جاري التحميل...</div>`;document.body.appendChild(o);trDom();
const b=$('#vb'),n=a.n.toLowerCase();
try{
if(a.t.startsWith('image/'))b.innerHTML=`<img src="${a.d}" alt="" style="max-width:100%">`;
else if(n.endsWith('.pdf')||a.t=='application/pdf'){const W=CDN+'pdf.js/3.11.174/pdf.worker.min.js';await lj(CDN+'pdf.js/3.11.174/pdf.min.js');await lj(W);pdfjsLib.GlobalWorkerOptions.workerSrc=W;const d=await pdfjsLib.getDocument({data:u8(a)}).promise;b.innerHTML='';
for(let p=1;p<=Math.min(d.numPages,40);p++){const pg=await d.getPage(p),vp=pg.getViewport({scale:1.4}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;c.style.cssText='max-width:100%;height:auto;display:block;margin:0 auto 10px;background:#fff';b.appendChild(c);await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise}}
else if(n.endsWith('.txt')||a.t.startsWith('text/'))b.innerHTML='<pre style="white-space:pre-wrap">'+E(new TextDecoder().decode(u8(a)))+'</pre>';
else if(n.endsWith('.docx')){await lj(CDN+'mammoth/1.4.2/mammoth.browser.min.js');const r=await mammoth.convertToHtml({arrayBuffer:u8(a).buffer});b.innerHTML='<div class="doc">'+r.value+'</div>'}
else if(/\.xlsx?$/.test(n)){await lj(CDN+'xlsx/0.18.5/xlsx.full.min.js');const w=XLSX.read(u8(a),{type:'array'});b.innerHTML=w.SheetNames.map(s=>`<h2>${E(s)}</h2><div class="wrap">${XLSX.utils.sheet_to_html(w.Sheets[s])}</div>`).join('')}
else if(n.endsWith('.pptx')){await lj(CDN+'jszip/3.10.1/jszip.min.js');const z=await JSZip.loadAsync(u8(a)),F=Object.keys(z.files).filter(k=>/^ppt\/slides\/slide\d+\.xml$/.test(k)).sort((x,y)=>x.match(/\d+/)[0]-y.match(/\d+/)[0]);let h='';
for(let k=0;k<F.length;k++){const x=await z.file(F[k]).async('string');h+=`<div class="pn"><b>Slide ${k+1}</b>`+[...x.matchAll(/<a:t>([^<]*)<\/a:t>/g)].map(m=>`<div>${m[1]}</div>`).join('')+'</div>'}
b.innerHTML=h+'<p class="mu">معاينة نصية لشرائح PowerPoint. للحفاظ على التصميم الكامل ارفع الملف بصيغة PDF.</p>'}
else b.innerHTML='<p>لا يمكن عرض هذا النوع هنا. جرّب تحميله.</p>';
}catch(e){b.innerHTML='<p>تعذّر فتح الملف داخل الصفحة. جرّب تحميله.</p>'}
trDom()}
const STEN={wa:'Dr. Walaa Abdelaal',hb:'Prof. Hossam Bahiry',me:'Dr. Mohamed Eissa',al:'Dr. Albair Shawky',nm:'Dr. Nashaat Maher',ay:'Dr. Ayatallah Adel',ht:'Dr. Haitham Rizk',am:'Dr. Ahmed Emad',rh:'Dr. Reham Hussein',hn:'Dr. Hala Nabil',jr:'Dr. Germeen Gerges',ng:'Dr. Nagwa Yassin',nh:'Eng. Nada Hamdy',aa:'Eng. Ahmed Abdelmonem',ts:'Eng. Tasnim Gamal',ya:'Eng. Yara Tamer',ma:'Eng. Mohamed Abdelmonem',mg:'Eng. Maggie Makram',kt:'Eng. Karim Thabet',nr:'Eng. Nabi Rashad',sh:'Eng. Shaimaa Anwar',ai:'Eng. Ahmed Ismail',hj:'T.A. Hagar Mohamed',ms:'T.A. Mahmoud Sami',ae:'Eng. Ahmed Ali',do:'Eng. Doaa Ali',ym:'Eng. Yomna Mohamed',rb:'Eng. Rehab Mahmoud',ws:'Eng. Wesam Mahmoud',sb:'T.A. Shady Bedeir',rs:'Eng. Rahma El-Sayed',an:'Eng. Mohamed Abdelnaser',hd:'T.A. Hend Maher',gh:'T.A. Ghada Abdallah',om:'Eng. Omar Mohamed'};
const EX={},DS=[];
`=نشر|Post
=إضافة|Add
=حذف|Delete
=تعيين|Set
=بحث|Search
=إرسال|Send
=الكود|Code
=الاسم|Name
=الدور|Role
=النوع|Type
=التاريخ|Date
=الوقت|Time
=القاعة|Room
=المادة|Course
=الساعات|Hours
=المجموع|Total
=النسبة|Percentage
=الحضور|Attendance
=عاجل|Urgent
=طلاب|Students
=الطلاب|Students
=طالب|Student
=الطالب|Student
=شؤون|Affairs
=تحميل|Download
=إغلاق|Close
=الواجبات|Assignments
=الرسائل|Messages
=الامتحانات|Exams
=حسابي|My Account
=موادي|My Courses
=مواد|Courses
=إعلانات|Announcements
=عملي|Practical
=نهائي|Final
=ميدتيرم|Midterm
=اليوم|Day
=للجميع|Everyone
=العنوان|Title
=المجموعة|Group
=الرئيسية|Home
=جدولي|My Timetable
=القائمة|Menu
نظام تواصل الكلية|College Communication System
كلية الحاسبات ونظم المعلومات - جامعة 6 أكتوبر|Faculty of Computer Science and Information Systems - October 6 University
اسم المستخدم أو الرقم الجامعي|Username or student ID
كلمة المرور الحالية غير صحيحة|Current password is incorrect
كلمة المرور الجديدة (6 أحرف على الأقل)|New password (at least 6 characters)
كلمة المرور المبدئية (اتركها فارغة للتوليد)|Initial password (leave blank to generate)
كلمة المرور المبدئية تظهر هنا حتى يغيّرها المستخدم في أول دخول، وبعدها لا يراها أحد.|The initial password is shown here until the user changes it at first sign-in; after that nobody can see it.
كلمة المرور يجب ألا تقل عن 6 أحرف|Password must be at least 6 characters
كلمة المرور وتأكيدها غير متطابقين|Passwords do not match
تأكيد كلمة المرور الجديدة|Confirm new password
كلمة المرور الجديدة|New password
كلمة المرور الحالية|Current password
كلمة المرور المبدئية|Initial password
تعيين كلمة مرور جديدة|Set a new password
كلمة المرور|Password
تغيير كلمة المرور|Change password
تم تغيير كلمة المرور|Password changed
بيانات الدخول تصلك من شؤون الكلية.|Your login details are issued by College Affairs.
اسم المستخدم أو كلمة المرور غير صحيحة|Incorrect username or password
تسجيل الدخول|Sign in
تسجيل الخروج|Sign out
تواصل الكلية|College Connect
شؤون الكلية|College Affairs
هيئة التدريس|Faculty
الوضع الليلي / النهاري|Dark / Light mode
موادي ومجموعاتي|My Courses & Groups
الدرجات والنتائج|Grades & Results
إدارة الحسابات|Account Management
الجداول العامة|Timetables
المواد والمتطلبات|Courses & Prerequisites
أهلًا |Welcome, 
عاجل:|Urgent:
حضورك في|Your attendance in
وهو أقل من الحد الأدنى 75%.|is below the 75% minimum.
فات موعد تسليم|Deadline passed for
اقترب موعد تسليم|Deadline approaching for
الحصة القادمة|Next class
إنشاء حسابات|Create accounts
نشر إعلان أو إرسال ملف|Post an announcement or send a file
نشر إعلان أو ملف|Post an announcement or file
جدول الامتحانات|Exam Schedule
حسابات لم تُفعَّل|Inactive accounts
هيئة تدريس|Faculty
حصص اليوم|Today's classes
واجبات مفتوحة|Open assignments
لا توجد حصص اليوم.|No classes today.
آخر الإعلانات|Latest announcements
الحصة الملوّنة بشريط أصفر هي سكشن.|Classes marked with a yellow bar are sections.
جدول تجريبي للعرض|demo timetable
مجموعة المادة|Course group
المستوى الأول|Level 1
المستوى الثاني|Level 2
المستوى الثالث|Level 3
المستوى الرابع|Level 4
علوم الحاسب|Computer Science
الذكاء الاصطناعي|Artificial Intelligence
نظم المعلومات|Information Systems
تقنيات الشبكات|Network Technologies
الأحد|Sunday
الاثنين|Monday
الثلاثاء|Tuesday
الأربعاء|Wednesday
الخميس|Thursday
سكشن|Section
محاضرة|Lecture
لا توجد مواد مسجلة.|No registered courses.
ساعات - المتطلب: |credit hours - Prerequisite: 
لا يوجد طلاب بعد.|No students yet.
لا يوجد طلاب.|No students.
اكتب منشورًا للمجموعة|Write a post to the group
إرفاق ملف (صورة / PDF / نص / مستند) - حتى 1.5 ميجا|Attach a file (image / PDF / text / document) - up to 1.5 MB
واجب جديد|New assignment
عنوان الواجب|Assignment title
نشر الواجب|Post assignment
واجباتي|My assignments
التسليم:|Due:
بدون ملف|no file
لم تنشر واجبات بعد.|You haven't posted assignments yet.
آخر موعد:|Deadline:
تم التسليم:|Submitted:
ملاحظة (اختياري)|Note (optional)
تسليم الواجب|Submit assignment
لا توجد واجبات حاليًا.|No assignments right now.
تم نشر الواجب|Assignment posted
تم تسليم الواجب|Assignment submitted
متابعة الحضور|Attendance Tracking
المحاضرات المسجلة|Recorded sessions
أقل من 75% يعرّض الطالب للحرمان.|Below 75% puts the student at risk of being barred.
تسجيل الحضور|Record Attendance
حفظ الحضور|Save attendance
تم حفظ الحضور|Attendance saved
أعمال السنة (20)|Coursework (20)
ميدتيرم (20)|Midterm (20)
نهائي (60)|Final (60)
أعمال (20)|Coursework (20)
لم تُرصد بعد|Not graded yet
رصد الدرجات|Enter Grades
حفظ الدرجات|Save grades
تم حفظ الدرجات|Grades saved
لا توجد امتحانات.|No exams.
إضافة امتحان|Add exam
تمت إضافة الامتحان|Exam added
لا توجد جهات اتصال.|No contacts.
ابدأ المحادثة.|Start the conversation.
اكتب رسالتك|Type your message
نص الإعلان (اختياري)|Announcement text (optional)
إعلان عاجل|Urgent announcement
اختر الجمهور المستهدف|Choose the target audience
تم النشر|Posted
إنشاء الحساب|Create account
إنشاء حساب|Create account
عضو هيئة تدريس / معيد|Faculty member / T.A.
الاسم الكامل|Full name
اسم المستخدم (الرقم الجامعي للطالب)|Username (student ID for students)
إضافة طلاب دفعة واحدة|Add students in bulk
سطر لكل طالب: الاسم،الرقم الجامعي،المجموعة|One line per student: name,student ID,group
مثال: سارة علي،20260002،C03|Example: Sara Ali,20260002,C03
المجموعات: C01 إلى C09، أو L1 / L2 / L4CS / L4AI / L4IS / L4NT. تُولَّد كلمة مرور لكل طالب.|Groups: C01 to C09, or L1 / L2 / L4CS / L4AI / L4IS / L4NT. A password is generated for each student.
إضافة الطلاب|Add students
بحث بالاسم أو الكود|Search by name or code
كل الحسابات|All accounts
اسم المستخدم: |Username: 
اسم المستخدم|Username
اضغط للتأكيد|Click to confirm
تم التغيير ✓|Changed ✓
اسم المستخدم مستخدم بالفعل|Username already exists
تم إنشاء الحساب. كلمة المرور المبدئية: |Account created. Initial password: 
تم تعيين كلمة المرور. سيغيّرها المستخدم عند أول دخول|Password set. The user will change it at first sign-in
تم حذف الحساب|Account deleted
حسب المجموعة|By group
حسب الدكتور|By instructor
حسب القاعة|By room
جداول المستوى الثالث مأخوذة من جدول الكلية. جداول المستويات الأول والثاني والرابع تجريبية.|Level 3 timetables are taken from the official college timetable. Level 1, 2 and 4 timetables are demo data.
المتطلب السابق|Prerequisite
الفصل الدراسي الأول فقط. حسب لائحة 2 - يحق للطالب التخرج بعد إتمام 103 ساعات معتمدة على الأقل.|First semester only. Under Bylaw 2, a student may graduate after completing at least 103 credit hours.
هذا أول دخول لك. غيّر كلمة المرور للمتابعة.|This is your first sign-in. Change your password to continue.
جاري التحميل...|Loading...
لا يمكن عرض هذا النوع هنا. جرّب تحميله.|This file type can't be previewed here. Try downloading it.
تعذّر فتح الملف داخل الصفحة. جرّب تحميله.|Couldn't open the file in the page. Try downloading it.
معاينة نصية لشرائح PowerPoint. للحفاظ على التصميم الكامل ارفع الملف بصيغة PDF.|Text preview of the PowerPoint slides. To keep the full design, upload the file as PDF.
الملف أكبر من 1.5 ميجا|File is larger than 1.5 MB
مساحة التخزين ممتلئة: قد لا يُحفظ الملف|Storage is full: the file may not be saved
بدء الفصل الدراسي الأول 2026/2027|First semester 2026/2027 begins
تم نشر جداول المستوى الثالث. افتح قائمة جدولي لمراجعة محاضراتك وسكاشنك.|Level 3 timetables are published. Open My Timetable to review your lectures and sections.
محمد أحمد|Mohamed Ahmed
إلى: |To: `.split('\n').forEach(l=>{if(l[0]=='='){const a=l.slice(1).split('|');EX[a[0]]=a[1]}else{const a=l.split('|');DS.push(a)}});
Object.keys(STEN).forEach(k=>DS.push([ST[k],STEN[k]]));DS.sort((a,b)=>b[0].length-a[0].length);
const RX=[[/تم تسليم (\d+) من (\d+)/,'Submitted $1 of $2'],[/تم إنشاء (\d+) حساب/,'Created $1 accounts'],[/طلاب (?=[A-Z]{3}\d)/g,'Students of '],[/مجموعة (?=C0\d)/g,'Group '],[/المستوى (\d)/g,'Level $1']];
function trs(s){const t=s.trim();if(EX[t]!==undefined)return s.replace(t,EX[t]);RX.forEach(([r,x])=>s=s.replace(r,x));for(const [a,b] of DS)if(s.includes(a))s=s.split(a).join(b);return s}
function trDom(){const H=document.documentElement;H.lang=lang;H.dir=lang=='en'?'ltr':'rtl';document.title=lang=='en'?'College Communication System':'نظام تواصل كلية الحاسبات والمعلومات';if(lang!='en')return;
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),L=[];let n;while(n=w.nextNode())if(/[\u0600-\u06FF]/.test(n.nodeValue))L.push(n);L.forEach(n=>n.nodeValue=trs(n.nodeValue));
document.querySelectorAll('[placeholder]').forEach(e=>e.placeholder=trs(e.placeholder))}
const rawRender=render;render=function(){rawRender();trDom()};
const rawToast=toast;toast=function(t){rawToast(lang=='en'?trs(t):t)};

/* ===== v4: التخصص والمواد لكل طالب ودكتور ===== */
const dDepts=id=>[...new Set(ALL.filter(e=>e.st.includes(id)).flatMap(e=>e.g).map(g=>g[0]=='C'?DEP[gDep(g)]:g.startsWith('L4')?DEP[g.slice(2)]:'مواد عامة'))];
const spec=u=>u.role=='student'?(DEP[u.dept]||'-'):u.role=='doctor'?(dDepts(u.id).join('، ')||'-'):'-';
const ucs=u=>u.role=='student'?scs(u):u.role=='doctor'?[...new Set(ALL.filter(e=>e.st.includes(u.id)).map(e=>e.c))]:[];
const crs=u=>ucs(u).map(c=>`<span class="tag">${c}</span>`).join(' ')||'-';
function prof(){if(me.role=='admin')return'';const stu=me.role=='student';
const info=stu?[['التخصص',DEP[me.dept]],['المستوى','المستوى '+me.lv],['المجموعة',gName(me.grp)],['الرقم الجامعي',me.id]]:[['القسم / التخصص',spec(me)],['الكود',me.id],['عدد المواد',ucs(me).length]];
const rows=ucs(me).map(c=>{const es=(stu?sEnt(me):ALL).filter(e=>e.c==c&&(stu||e.st.includes(me.id))),ks=[...new Set(es.flatMap(e=>e.st))],tch=ks.filter(isDr).map(nm).join('، '),tas=ks.filter(k=>!isDr(k)).map(nm).join('، '),gs=[...new Set(es.flatMap(e=>e.g))].join(' ');return`<tr><td>${E(cn(c))}</td>${stu?`<td>${E(tch)}</td><td>${E(tas)}</td>`:`<td>${E(gs)}</td>`}<td>${CO[c]?CO[c][1]:''}</td>${stu?'':`<td>${studs(c).length}</td>`}</tr>`}).join('');
return`<div class="pn"><h2>بياناتي الأكاديمية</h2><div class="g g4">${info.map(([k,x])=>`<div><div class="mu">${k}</div><b>${E(x)}</b></div>`).join('')}</div><div class="wrap" style="margin-top:12px"><table class="tbl l"><tr><th>المادة</th>${stu?'<th>الدكتور</th><th>المعيدون</th>':'<th>المجموعات</th>'}<th>الساعات</th>${stu?'':'<th>عدد الطلاب</th>'}</tr>${rows}</table></div></div>`}
{const h0=V.home,p0=V.pw;V.home=()=>h0().replace('</h1>','</h1>'+prof());V.pw=()=>p0().replace('</h1>','</h1>'+prof())}
['التخصص|Department','المستوى|Level','الرقم الجامعي|Student ID','عدد المواد|Number of courses','المجموعات|Groups','عدد الطلاب|Students','المواد|Courses'].forEach(l=>{const a=l.split('|');EX[a[0]]=a[1]});
['بياناتي الأكاديمية|My Academic Info','القسم / التخصص|Department / Specialization','المدرّس / المعيد|Instructor / T.A.','مواد عامة|General courses'].forEach(l=>DS.push(l.split('|')));DS.sort((a,b)=>b[0].length-a[0].length);

/* ===== v5: نسيت كلمة المرور + طلبات فقدان الوصول ===== */
let lg='in';
const em=u=>(u.email||'').toLowerCase();
function fillEm(){db.users.forEach(u=>{if(u.email===undefined)u.email=u.id+'@college.edu.eg'});db.resets=db.resets||{};db.mail=db.mail||[];db.tix=db.tix||[];save()}
fillEm();
{const a=addUser,b=bulk;addUser=function(){a();fillEm();render()};bulk=function(){b();fillEm();render()}}
function fpSend(){const e=v('fe').trim().toLowerCase(),u=db.users.find(u=>em(u)==e);
if(u){const c=String(Math.floor(100000+Math.random()*900000));db.resets[e]={c,exp:Date.now()+9e5,t:0};db.mail.unshift({to:e,s:'رمز إعادة تعيين كلمة المرور',b:'رمزك هو '+c+' - ينتهي خلال 15 دقيقة.',ts:Date.now()});save()}
cx.em=e;toast('إذا كان البريد مسجلًا لدينا فقد أُرسل إليه رمز إعادة التعيين.');lg='rs';render()}
function fpReset(){const e=cx.em,r=db.resets[e];if(!r||Date.now()>r.exp||r.t>=5)return toast('الرمز غير صحيح أو منتهي');
if(v('fc').trim()!=r.c){r.t++;save();return toast('الرمز غير صحيح أو منتهي')}
const p=v('fn1');if(p.length<6)return toast('كلمة المرور يجب ألا تقل عن 6 أحرف');if(p!=v('fn2'))return toast('كلمة المرور وتأكيدها غير متطابقين');
const u=db.users.find(u=>em(u)==e);u.pw=h(p);delete u.must;delete u.ini;delete db.resets[e];save();toast('تم تعيين كلمة المرور الجديدة. سجّل الدخول الآن.');lg='in';render()}
function fpLost(){const id=v('fl').trim(),u=db.users.find(u=>u.id==id);if(!u)return toast('اسم المستخدم غير موجود');db.tix.unshift({id:Date.now(),u:u.id,n:u.name,x:v('fx'),ts:Date.now()});save();toast('تم إرسال طلبك إلى شؤون الكلية.');lg='in';render()}
function fpUI(){const lb=`<button type="button" class="btn gh" onclick="setLang()">${lang=='en'?'العربية':'English'}</button>`,bk=`<button type="button" class="btn gh" onclick="lg='in';render()">العودة لتسجيل الدخول</button>`;
if(lg=='fp')return`<div class="login"><form class="pn f" onsubmit="fpSend();return false"><h2>استعادة كلمة المرور</h2><div class="mu">أدخل بريدك الأكاديمي وسنرسل لك رمز إعادة التعيين.</div><input id="fe" type="email" placeholder="name@college.edu.eg" required><button class="btn">إرسال رمز إعادة التعيين</button><button type="button" class="btn gh" onclick="lg='lost';render()">ليس لدي بريد أو فقدت الوصول إليه</button>${bk}${lb}</form></div>`;
if(lg=='lost')return`<div class="login"><form class="pn f" onsubmit="fpLost();return false"><h2>فقدت الوصول إلى البريد؟</h2><div class="mu">اكتب اسم المستخدم أو الرقم الجامعي وسيقوم شؤون الكلية بإعادة تعيين بريدك وكلمة المرور.</div><input id="fl" placeholder="اسم المستخدم أو الرقم الجامعي" required><textarea id="fx" rows="2" placeholder="ملاحظة (اختياري)"></textarea><button class="btn">إرسال الطلب إلى شؤون الكلية</button>${bk}${lb}</form></div>`;
const M=db.mail.filter(m=>m.to==cx.em);
return`<div class="login"><form class="pn f" onsubmit="fpReset();return false"><h2>استعادة كلمة المرور</h2><div class="mu">${E(cx.em)}</div><input id="fc" inputmode="numeric" placeholder="الرمز المكوّن من 6 أرقام" required><input id="fn1" type="password" placeholder="كلمة المرور الجديدة (6 أحرف على الأقل)" required><input id="fn2" type="password" placeholder="تأكيد كلمة المرور الجديدة" required><button class="btn">تعيين كلمة المرور</button>${bk}${lb}<div class="mu">نسخة تجريبية: لا يوجد خادم بريد حقيقي، لذلك تظهر الرسالة في صندوق البريد التجريبي أدناه. في النظام الفعلي يصل الرمز إلى البريد فقط.</div><div class="pn" style="margin:0"><b>صندوق البريد التجريبي</b>${M.map(m=>`<div class="item"><b>${E(m.s)}</b><div>${E(m.b)}</div></div>`).join('')||'<div class="mu">-</div>'}</div></form></div>`}
{const r5=render;render=function(){if(!me&&lg!='in'){$('#root').innerHTML=fpUI();trDom();return}r5()}}
function doReset(u,m,p){const e=m.trim().toLowerCase();if(db.users.some(x=>x!==u&&em(x)==e)){toast('البريد مستخدم بالفعل');return false}u.email=e;u.pw=h(p);u.ini=p;u.must=1;delete db.resets[e];return true}
function rsT(id){const t=db.tix.find(x=>x.id==id),u=db.users.find(x=>x.id==t.u),p=v('tp'+id)||rp();if(!u||!doReset(u,v('tm'+id),p))return;t.d=1;save();toast('تمت إعادة التعيين: كلمة المرور المؤقتة '+p);render()}
function rsU(){const u=db.users.find(x=>x.id==v('ru')),p=v('rpw')||rp();if(!doReset(u,v('rm'),p))return;save();toast('تمت إعادة التعيين: كلمة المرور المؤقتة '+p);render()}
function tixUI(){const T=db.tix.filter(t=>!t.d),U=db.users.filter(u=>u.id!=me.id);
return`<div class="g g2"><div class="pn"><h2>طلبات فقدان الوصول</h2>${T.map(t=>{const u=db.users.find(x=>x.id==t.u)||{};return`<div class="item"><b>${E(t.n)}</b> <span class="mu">${E(t.u)} - ${fd(t.ts)}</span><div class="mu">${E(t.x)}</div><div class="row"><input id="tm${t.id}" type="email" value="${E(u.email||'')}" placeholder="البريد الجديد"><input id="tp${t.id}" value="${rp()}"><button class="btn" onclick="rsT(${t.id})">إعادة التعيين</button></div></div>`}).join('')||'<p class="mu">لا توجد طلبات.</p>'}</div><form class="pn f" onsubmit="rsU();return false"><h2>إعادة تعيين البريد وكلمة المرور</h2><select id="ru">${opt(U.map(u=>[u.id,u.name+' ('+u.id+')']))}</select><input id="rm" type="email" placeholder="البريد الجديد" required><input id="rpw" placeholder="كلمة المرور المؤقتة (اتركها فارغة للتوليد)"><button class="btn">إعادة التعيين</button></form></div>`}
{const a0=V.acc,h0=V.home,p0=V.pw;
V.acc=()=>a0().replace('</h1>','</h1>'+tixUI());
V.home=()=>{let x=h0();const n=db.tix.filter(t=>!t.d).length;return me.role=='admin'&&n?x.replace('</h1>','</h1><div class="alert er">يوجد طلبات فقدان وصول معلّقة: '+n+' <button class="btn" onclick="go(\'acc\')">فتح</button></div>'):x};
V.pw=()=>p0().replace('</h1>','</h1><div class="pn"><span class="mu">البريد الأكاديمي</span> <b>'+E(me.email||'-')+'</b></div>')}
['نسيت كلمة المرور؟|Forgot password?','البريد الأكاديمي|Academic email','إعادة التعيين|Reset','العودة لتسجيل الدخول|Back to sign in','البريد الجديد|New email'].forEach(l=>{const a=l.split('|');EX[a[0]]=a[1]});
`استعادة كلمة المرور|Reset password
أدخل بريدك الأكاديمي وسنرسل لك رمز إعادة التعيين.|Enter your academic email and we'll send you a reset code.
إرسال رمز إعادة التعيين|Send reset code
ليس لدي بريد أو فقدت الوصول إليه|I don't have an email or lost access to it
إذا كان البريد مسجلًا لدينا فقد أُرسل إليه رمز إعادة التعيين.|If the email is registered, a reset code has been sent to it.
نسخة تجريبية: لا يوجد خادم بريد حقيقي، لذلك تظهر الرسالة في صندوق البريد التجريبي أدناه. في النظام الفعلي يصل الرمز إلى البريد فقط.|Demo: there is no real mail server, so the message appears in the demo mailbox below. In a real system the code reaches the email only.
صندوق البريد التجريبي|Demo mailbox
رمز إعادة تعيين كلمة المرور|Password reset code
رمزك هو |Your code is 
ينتهي خلال 15 دقيقة.|It expires in 15 minutes.
الرمز المكوّن من 6 أرقام|6-digit code
تعيين كلمة المرور|Set password
الرمز غير صحيح أو منتهي|Invalid or expired code
تم تعيين كلمة المرور الجديدة. سجّل الدخول الآن.|New password set. Sign in now.
فقدت الوصول إلى البريد؟|Lost access to your email?
اكتب اسم المستخدم أو الرقم الجامعي وسيقوم شؤون الكلية بإعادة تعيين بريدك وكلمة المرور.|Enter your username or student ID and College Affairs will reset your email access and password.
إرسال الطلب إلى شؤون الكلية|Send request to College Affairs
تم إرسال طلبك إلى شؤون الكلية.|Your request was sent to College Affairs.
اسم المستخدم غير موجود|Username not found
طلبات فقدان الوصول|Lost-access requests
لا توجد طلبات.|No requests.
إعادة تعيين البريد وكلمة المرور|Reset email and password
كلمة المرور المؤقتة (اتركها فارغة للتوليد)|Temporary password (leave blank to generate)
تمت إعادة التعيين: كلمة المرور المؤقتة |Reset done. Temporary password: 
البريد مستخدم بالفعل|Email already in use
يوجد طلبات فقدان وصول معلّقة: |Pending lost-access requests: `.split('\n').forEach(l=>DS.push(l.split('|')));DS.sort((a,b)=>b[0].length-a[0].length);

/* ===== v6: تعديل الجداول والمواد وهيئة التدريس والحسابات ===== */
(function(){if(!db.tt)db.tt=ALL.map(e=>({...e,g:[...e.g],st:[...e.st]}));ALL.splice(0,ALL.length,...db.tt);
if(db.co){Object.keys(CO).forEach(k=>delete CO[k]);Object.assign(CO,db.co)}db.co=CO;
if(db.st){Object.keys(ST).forEach(k=>delete ST[k]);Object.assign(ST,db.st)}db.st=ST;save()})();
document.body.insertAdjacentHTML('beforeend',`<datalist id="rooms">${ROOMS.map(r=>`<option value="${r}">`).join('')}</datalist>`);
NAV.splice(NAV.length-1,0,['ttedit','تعديل الجداول','a'],['fac','هيئة التدريس والمواد','a']);
const syncTT=()=>{ALL.splice(0,ALL.length,...db.tt);save()};
const two=(b,f)=>{if(!b.dataset.s){b.dataset.s=1;b.textContent='اضغط للتأكيد';return}f()};
const CL=()=>Object.keys(CO).sort().map(c=>[c,cn(c)]),CA=()=>Object.keys(CO).sort();
const stfK=()=>Object.keys(ST).concat(db.users.filter(u=>u.role=='doctor'&&!ST[u.id]).map(u=>u.id));
const TL=m=>({g:VG.map(x=>[x,gName(x)]),d:stfK().map(k=>[k,nm(k)]),r:ROOMS.map(r=>[r,r])})[m];
function conflicts(e,i){const o=[];db.tt.forEach((x,j)=>{if(j==i||x.d!=e.d||x.s!=e.s)return;if(x.r==e.r)o.push('تعارض قاعة: '+e.r+' - '+x.c);const sd=x.st.filter(k=>e.st.includes(k));if(sd.length)o.push('تعارض مدرّس: '+nm(sd[0])+' - '+x.c);if(e.t=='L'&&x.t=='L'){const g=x.g.filter(q=>e.g.includes(q));if(g.length)o.push('تعارض مجموعة: '+g[0]+' - '+x.c)}});return[...new Set(o)]}
function rowE(e,i,nw){const w=nw?[]:conflicts(e,i);return`<tr class="rw"><td><select id="ed${i}">${opt(DAYS.map((d,k)=>[k,d]),e.d)}</select></td><td><select id="es${i}">${opt(SL.map((d,k)=>[k,d]),e.s)}</select></td><td><select id="ec${i}" style="max-width:190px">${opt(CL(),e.c)}</select></td><td><select id="et${i}">${opt([['L','محاضرة'],['S','سكشن']],e.t)}</select></td><td><input id="eg${i}" value="${E(e.g.join(','))}" size="10"></td><td><input id="er${i}" list="rooms" value="${E(e.r)}" size="8"></td><td><input id="ek${i}" list="stf" value="${E(e.st.join(','))}" size="10"><div class="mu">${E(e.st.map(nm).join(' / '))}</div></td><td>${nw?'<button class="btn" onclick="addE()">إضافة</button>':`<button class="btn" onclick="saveE(${i})">حفظ</button> <button class="btn rd" onclick="delE(${i},this)">حذف</button>`}${w.length?`<div class="mu" style="color:var(--er)">${w.map(E).join('<br>')}</div>`:''}</td></tr>`}
function readE(i){const f=x=>v('e'+x+i),g=f('g').split(/[,،\s]+/).map(x=>x.trim().toUpperCase()).filter(Boolean),k=f('k').split(/[,،\s]+/).filter(Boolean),r=f('r').trim();
if(!g.length||g.some(x=>!VG.includes(x))){toast('مجموعات غير صالحة');return null}
if(k.some(x=>!stfK().includes(x))){toast('كود مدرّس غير معروف');return null}
if(!r){toast('اكتب القاعة');return null}
return{d:+f('d'),s:+f('s'),c:f('c'),t:f('t'),g,r,st:k}}
function saveE(i){const e=readE(i);if(!e)return;Object.assign(db.tt[i],e);syncTT();const w=conflicts(e,i);toast(w.length?'تحذير تعارض: '+w[0]:'تم الحفظ');render()}
function addE(){const e=readE('N');if(!e)return;db.tt.push(e);syncTT();const w=conflicts(e,db.tt.length-1);toast(w.length?'تحذير تعارض: '+w[0]:'تمت الإضافة');render()}
function delE(i,b){two(b,()=>{db.tt.splice(i,1);syncTT();toast('تم الحذف');render()})}
V.ttedit=function(){const m=cx.tm||'g',L=TL(m),x=cx.tv&&L.some(a=>a[0]==cx.tv)?cx.tv:(L[0]||[''])[0],es=db.tt.filter(e=>m=='g'?e.g.includes(x):m=='d'?e.st.includes(x):e.r==x).sort((a,b)=>a.d-b.d||a.s-b.s);
const N={d:0,s:0,c:CA()[0],t:'L',g:m=='g'?[x]:[],r:m=='r'?x:'',st:m=='d'?[x]:[]},th='<tr><th>اليوم</th><th>الفترة</th><th>المادة</th><th>النوع</th><th>المجموعات</th><th>القاعة</th><th>المدرّسون</th><th></th></tr>';
return`<h1>تعديل الجداول</h1><datalist id="stf">${stfK().map(k=>`<option value="${k}">${E(nm(k))}</option>`).join('')}</datalist><div class="row"><select onchange="go('ttedit',{tm:this.value,tv:''})">${opt([['g','حسب المجموعة'],['d','حسب الدكتور'],['r','حسب القاعة']],m)}</select><select onchange="go('ttedit',{tm:'${m}',tv:this.value})">${opt(L,x)}</select></div><div class="pn wrap"><table class="tbl l">${th}${es.map(e=>rowE(e,db.tt.indexOf(e))).join('')||'<tr><td colspan="8" class="mu">لا توجد حصص.</td></tr>'}</table></div><div class="pn wrap"><h2>إضافة حصة</h2><table class="tbl l">${th}${rowE(N,'N',1)}</table><div class="mu">اكتب أكواد المدرّسين مفصولة بفاصلة (مثال: aa,ts). الأكواد في صفحة هيئة التدريس والمواد.</div></div>`};
V.fac=function(){const D=db.users.filter(u=>u.role=='doctor');
return`<h1>هيئة التدريس والمواد</h1><div class="pn wrap"><div class="row"><input placeholder="بحث بالاسم أو الكود" oninput="fq('.rw',this.value)"></div><table class="tbl l"><tr><th>الاسم</th><th>الكود</th><th>الدرجة الوظيفية</th><th>المواد</th><th>عدد الحصص</th><th>إسناد مادة</th></tr>${D.map((u,i)=>`<tr class="rw"><td><input id="fn${i}" value="${E(u.name)}" size="18"> <button class="btn gh" onclick="saveFN(${i})">حفظ</button></td><td>${E(u.id)}</td><td><select onchange="setRank('${u.id}',this.value)">${opt([['dr','دكتور'],['ta','معيد']],isDr(u.id)?'dr':'ta')}</select></td><td>${ucs(u).map(c=>`<button class="tag" style="border:0;cursor:pointer;margin:2px" onclick="unas('${u.id}','${c}',this)">${c} ✕</button>`).join('')||'-'}</td><td>${ALL.filter(e=>e.st.includes(u.id)).length}</td><td><select id="fa${i}" style="max-width:170px">${opt(CL())}</select> <button class="btn" onclick="asgC(${i})">إسناد</button> <button class="btn gh" onclick="go('ttedit',{tm:'d',tv:'${u.id}'})">تعديل الجدول</button></td></tr>`).join('')}</table></div><p class="mu">الإسناد: يُضاف الدكتور إلى محاضرات المادة، والمعيد إلى سكاشنها. لتحديد الأيام والقاعات والمجموعات استخدم تعديل الجداول.</p>`};
function saveFN(i){const u=db.users.filter(u=>u.role=='doctor')[i],n=v('fn'+i).trim();if(!n)return;u.name=n;if(ST[u.id])ST[u.id]=n;save();toast('تم الحفظ');render()}
function unas(k,c,b){two(b,()=>{db.tt.forEach(e=>{if(e.c==c)e.st=e.st.filter(x=>x!=k)});syncTT();toast('تم إلغاء الإسناد');render()})}
function asgC(i){const u=db.users.filter(u=>u.role=='doctor')[i],c=v('fa'+i),t=/^(د\.|أ\.د\.)/.test(u.name)?'L':'S',es=db.tt.filter(e=>e.c==c&&e.t==t);
if(!es.length)return toast('لا توجد حصص من هذا النوع لهذه المادة. أضفها من تعديل الجداول.');es.forEach(e=>{if(!e.st.includes(u.id))e.st.push(u.id)});syncTT();toast('تم الإسناد');render()}
function catEd(){return`<h1>تعديل المواد</h1><form class="pn row" onsubmit="addC();return false"><h2 style="width:100%">إضافة مادة</h2><input id="ncc" placeholder="الكود" size="8" required><input id="ncn" placeholder="اسم المادة" required><input id="nch" type="number" min="1" max="6" placeholder="الساعات" style="width:90px" required><input id="ncp" placeholder="المتطلب السابق"><button class="btn">إضافة</button></form><div class="pn wrap"><input placeholder="بحث" oninput="fq('.rw',this.value)" style="margin-bottom:10px"><table class="tbl l"><tr><th>الكود</th><th>اسم المادة</th><th>الساعات</th><th>المتطلب السابق</th><th>الفصل</th><th>الدكتور</th><th></th></tr>${CA().map((c,i)=>`<tr class="rw"><td>${c}</td><td><input id="cn${i}" value="${E(CO[c][0])}"></td><td><input id="ch${i}" type="number" value="${CO[c][1]}" style="width:70px"></td><td><input id="cp${i}" value="${E(CO[c][2])}"></td><td>${+c[4]==2?2:1}</td><td>${E([...new Set(ALL.filter(e=>e.c==c).flatMap(e=>e.st).filter(isDr))].map(nm).join('، ')||'-')}</td><td><button class="btn" onclick="saveC(${i})">حفظ</button> <button class="btn rd" onclick="delC(${i},this)">حذف</button> <button class="btn gh" onclick="archC(${i})">${db.arch[c]?'استعادة':'أرشفة'}</button></td></tr>`).join('')}</table></div>`}
function saveC(i){const c=CA()[i];CO[c]=[v('cn'+i).trim(),+v('ch'+i)||3,v('cp'+i).trim()||'-'];save();toast('تم الحفظ');render()}
function delC(i,b){const c=CA()[i];if(db.tt.some(e=>e.c==c))return toast('لا يمكن حذف مادة مستخدمة في الجداول');two(b,()=>{delete CO[c];save();toast('تم الحذف');render()})}
function addC(){const c=v('ncc').trim().toUpperCase();if(CO[c])return toast('كود المادة مستخدم بالفعل');CO[c]=[v('ncn').trim(),+v('nch')||3,v('ncp').trim()||'-'];save();toast('تمت الإضافة');render()}
function editPanel(){const u=cx.eu&&db.users.find(x=>x.id==cx.eu);if(!u)return'';const s=u.role=='student';
return`<form class="pn f" onsubmit="saveU();return false"><h2>تعديل الحساب: ${E(u.id)}</h2><input id="eun" value="${E(u.name)}" required><input id="eue" type="email" value="${E(u.email||'')}" required>${s?`<select id="eul">${opt([[1,'المستوى الأول'],[2,'المستوى الثاني'],[3,'المستوى الثالث'],[4,'المستوى الرابع']],u.lv)}</select><select id="eug">${opt(GR.map(g=>[g,g+' - '+DEP[gDep(g)]]),u.grp)}</select><select id="eud">${opt(Object.entries(DEP),u.dept)}</select><div class="mu">المجموعة للمستوى الثالث، والقسم للمستويات الأخرى.</div>`:''}<div class="row"><button class="btn">حفظ التعديلات</button><button type="button" class="btn gh" onclick="cx.eu=null;render()">إلغاء</button></div></form>`}
function saveU(){const u=db.users.find(x=>x.id==cx.eu),e=v('eue').trim().toLowerCase();if(db.users.some(x=>x!==u&&em(x)==e))return toast('البريد مستخدم بالفعل');u.name=v('eun').trim();u.email=e;if(ST[u.id])ST[u.id]=u.name;
if(u.role=='student'){const lv=+v('eul'),dp=v('eud');u.lv=lv;u.dept=lv==3?gDep(v('eug')):dp;u.grp=lv==3?v('eug'):lv<3?'L'+lv:'L4'+dp}cx.eu=null;save();toast('تم تحديث الحساب');render()}
function saveX(i){const e=db.exams[i];e.d=v('xd'+i);e.tm=v('xt'+i);e.r=v('xr'+i).trim()||e.r;save();toast('تم تحديث الامتحان');render()}
function delX(i,b){two(b,()=>{db.exams.splice(i,1);save();toast('تم حذف الامتحان');render()})}
function delA(ts,b){two(b,()=>{db.ann=db.ann.filter(a=>a.ts!=ts);save();toast('تم حذف الإعلان');render()})}
{const c0=V.cat,a1=V.acc;V.cat=()=>me.role=='admin'?catEd():c0();V.acc=()=>a1().replace('</h1>','</h1>'+editPanel())}
['حفظ|Save','تعديل|Edit','إلغاء|Cancel','إسناد|Assign','الفترة|Slot','المدرّسون|Instructors','عدد الحصص|Classes'].forEach(l=>{const a=l.split('|');EX[a[0]]=a[1]});
`تعديل الجداول|Edit Timetables
هيئة التدريس والمواد|Faculty & Courses
إضافة حصة|Add class
اكتب أكواد المدرّسين مفصولة بفاصلة (مثال: aa,ts). الأكواد في صفحة هيئة التدريس والمواد.|Type instructor codes separated by commas (e.g. aa,ts). Codes are on the Faculty & Courses page.
لا توجد حصص.|No classes.
مجموعات غير صالحة|Invalid groups
كود مدرّس غير معروف|Unknown instructor code
اكتب القاعة|Enter the room
تحذير تعارض: |Conflict warning: 
تعارض قاعة: |Room conflict: 
تعارض مدرّس: |Instructor conflict: 
تعارض مجموعة: |Group conflict: 
تم الحفظ|Saved
تمت الإضافة|Added
تم الحذف|Deleted
إسناد مادة|Assign a course
تعديل الجدول|Edit schedule
تم إلغاء الإسناد|Unassigned
تم الإسناد|Assigned
لا توجد حصص من هذا النوع لهذه المادة. أضفها من تعديل الجداول.|There are no classes of this type for this course. Add them from Edit Timetables.
الإسناد: يُضاف الدكتور إلى محاضرات المادة، والمعيد إلى سكاشنها. لتحديد الأيام والقاعات والمجموعات استخدم تعديل الجداول.|Assigning: a doctor is added to the course lectures, a T.A. to its sections. To set days, rooms and groups use Edit Timetables.
تعديل المواد|Edit Courses
إضافة مادة|Add course
اسم المادة|Course name
لا يمكن حذف مادة مستخدمة في الجداول|Can't delete a course used in timetables
كود المادة مستخدم بالفعل|Course code already exists
تعديل الحساب: |Edit account: 
حفظ التعديلات|Save changes
المجموعة للمستوى الثالث، والقسم للمستويات الأخرى.|Group applies to Level 3; department applies to other levels.
تم تحديث الحساب|Account updated
تم تحديث الامتحان|Exam updated
تم حذف الامتحان|Exam deleted
تم حذف الإعلان|Announcement deleted`.split('\n').forEach(l=>DS.push(l.split('|')));DS.sort((a,b)=>b[0].length-a[0].length);

/* ===== v7: تسجيل المواد + تعديل البريد مباشرة ===== */
function scs(u){return u.cs||[...new Set(ent(u.grp).map(e=>e.c))]}
function sEnt(u){const own=ent(u.grp);if(!u.cs)return own;const o=own.filter(e=>u.cs.includes(e.c)),have=new Set(o.map(e=>e.c)),seen=new Set();
return o.concat(ALL.filter(e=>u.cs.includes(e.c)&&!have.has(e.c)&&e.t=='L').filter(e=>{const k=e.c+e.d+e.s+e.r;if(seen.has(k))return false;seen.add(k);return true}))}
function cDeps(c){return new Set(ALL.filter(e=>e.c==c).flatMap(e=>e.g).map(g=>g[0]=='C'?gDep(g):g.startsWith('L4')?g.slice(2):'*'))}
function elig(c,u){if(db.open&&!db.open.includes(c))return false;const l=+c[3];if(l&&l>u.lv)return false;const d=cDeps(c);return !d.size||d.has('*')||d.has(u.dept)}
NAV.splice(NAV.length-1,0,['reg','تسجيل المواد','s'],['regset','إعدادات التسجيل','a']);
V.reg=function(){const cur=scs(me),tot=cur.reduce((s,c)=>s+(CO[c]?CO[c][1]:0),0),mx=db.maxH||18,L=[...new Set(Object.keys(CO).sort().filter(c=>elig(c,me)).concat(cur))].filter(c=>CO[c]);
return`<h1>تسجيل المواد</h1>${db.regOpen===false?'<div class="alert er">باب التسجيل مغلق حاليًا.</div>':''}<div class="g g2"><div class="pn"><h2>المواد المتاحة</h2>${L.map(c=>{const on=cur.includes(c);return`<div class="item row" style="margin:0"><div style="flex:1"><b>${E(cn(c))}</b><div class="mu">${CO[c][1]} ساعات - المتطلب السابق: ${E(CO[c][2])}</div></div><button class="btn ${on?'rd':''}" onclick="enr('${c}')">${on?'إلغاء التسجيل':'تسجيل'}</button></div>`}).join('')||'<p class="mu">لا توجد مواد متاحة.</p>'}</div><div class="pn"><h2>ملخص التسجيل</h2><div style="font-size:26px;font-weight:700">${tot} / ${mx}</div><div class="bar"><i style="width:${Math.min(100,tot/mx*100)}%"></i></div>${cur.map(c=>`<div class="item">${E(cn(c))}</div>`).join('')}<p class="mu">المتطلبات السابقة معروضة للإرشاد، ولا يتحقق النظام منها تلقائيًا.</p></div></div>`};
function enr(c){if(db.regOpen===false)return toast('باب التسجيل مغلق حاليًا.');const cur=scs(me);
if(cur.includes(c)){me.cs=cur.filter(x=>x!=c);save();toast('تم إلغاء التسجيل');return render()}
if(cur.reduce((s,x)=>s+(CO[x]?CO[x][1]:0),0)+CO[c][1]>(db.maxH||18))return toast('تجاوز الحد الأقصى للساعات');
const cu=sEnt(me),bad=ALL.filter(e=>e.c==c&&e.t=='L').find(a=>cu.some(b=>b.t=='L'&&b.d==a.d&&b.s==a.s));
if(bad)return toast('تعارض في موعد المحاضرة مع مادة مسجلة');me.cs=cur.concat(c);save();toast('تم التسجيل');render()}
V.regset=function(){const A=CA(),op=db.open||A;
return`<h1>إعدادات التسجيل</h1><div class="pn row"><label><input type="checkbox" id="rg" ${db.regOpen===false?'':'checked'}> باب التسجيل مفتوح</label><label>الحد الأقصى للساعات <input id="rmx" type="number" min="1" max="30" value="${db.maxH||18}" style="width:80px"></label><button class="btn" onclick="saveReg()">حفظ</button></div><div class="pn"><h2>المواد المتاحة للتسجيل</h2><div class="row"><button class="btn gh" onclick="chk('.oc',true)">تحديد الكل</button><button class="btn gh" onclick="chk('.oc',false)">إلغاء الكل</button></div>${[1,2,3,4].map(l=>`<h2 style="margin-top:12px">المستوى ${l}</h2><div class="g g3">${A.filter(c=>c[3]==l).map(c=>`<label><input type="checkbox" class="oc" value="${c}" ${op.includes(c)?'checked':''}> ${E(cn(c))}</label>`).join('')}</div>`).join('')}<p class="mu">الطالب يرى فقط المواد المفتوحة لمستواه وقسمه.</p></div>`};
function chk(s,x){document.querySelectorAll(s).forEach(i=>i.checked=x)}
function saveReg(){db.open=[...document.querySelectorAll('.oc')].filter(i=>i.checked).map(i=>i.value);db.regOpen=$('#rg').checked;db.maxH=+v('rmx')||18;save();toast('تم حفظ إعدادات التسجيل')}
{const ep=editPanel;editPanel=function(){const u=cx.eu&&db.users.find(x=>x.id==cx.eu),x=ep();if(!u||u.role!='student')return x;const cur=scs(u);
return x+`<div class="pn"><h2>مواد الطالب: ${E(u.name)}</h2><div class="mu">إذا لم تُحدَّد مواد خاصة، يسجَّل الطالب تلقائيًا في مواد مجموعته.</div>${[1,2,3,4].map(l=>`<div class="g g3" style="margin:8px 0">${CA().filter(c=>c[3]==l).map(c=>`<label><input type="checkbox" class="ec" value="${c}" ${cur.includes(c)?'checked':''}> ${E(cn(c))}</label>`).join('')}</div>`).join('')}<div class="row"><button class="btn" onclick="saveEnr()">حفظ المواد</button><button class="btn gh" onclick="resetEnr()">إعادة إلى مواد المجموعة</button></div></div>`}}
function saveEnr(){const u=db.users.find(x=>x.id==cx.eu);u.cs=[...document.querySelectorAll('.ec')].filter(i=>i.checked).map(i=>i.value);save();toast('تم حفظ مواد الطالب');render()}
function resetEnr(){const u=db.users.find(x=>x.id==cx.eu);delete u.cs;save();toast('تم حفظ مواد الطالب');render()}
function setEm(id,i){const u=db.users.find(x=>x.id==id),e=i.value.trim().toLowerCase();if(!/^\S+@\S+\.\S+$/.test(e)){toast('بريد غير صالح');return render()}if(db.users.some(x=>x!==u&&em(x)==e)){toast('البريد مستخدم بالفعل');return render()}u.email=e;save();toast('تم تحديث البريد')}
['تسجيل|Enroll'].forEach(l=>{const a=l.split('|');EX[a[0]]=a[1]});
`تسجيل المواد|Course Registration
إعدادات التسجيل|Registration Settings
باب التسجيل مغلق حاليًا.|Registration is currently closed.
المواد المتاحة للتسجيل|Courses open for registration
المواد المتاحة|Available courses
ساعات - المتطلب السابق: |credit hours - Prerequisite: 
إلغاء التسجيل|Drop
ملخص التسجيل|Registration summary
المتطلبات السابقة معروضة للإرشاد، ولا يتحقق النظام منها تلقائيًا.|Prerequisites are shown for guidance; the system does not check them automatically.
لا توجد مواد متاحة.|No courses available.
تجاوز الحد الأقصى للساعات|Exceeds the maximum credit hours
تعارض في موعد المحاضرة مع مادة مسجلة|Lecture time conflicts with an enrolled course
تم التسجيل|Enrolled
تم إلغاء التسجيل|Enrollment cancelled
باب التسجيل مفتوح|Registration is open
الحد الأقصى للساعات|Maximum credit hours
تحديد الكل|Select all
إلغاء الكل|Clear all
الطالب يرى فقط المواد المفتوحة لمستواه وقسمه.|Students only see courses open for their level and department.
تم حفظ إعدادات التسجيل|Registration settings saved
مواد الطالب: |Student courses: 
إذا لم تُحدَّد مواد خاصة، يسجَّل الطالب تلقائيًا في مواد مجموعته.|If no custom courses are set, the student is enrolled in the courses of their group.
حفظ المواد|Save courses
إعادة إلى مواد المجموعة|Reset to group courses
تم حفظ مواد الطالب|Student courses saved
تم تحديث البريد|Email updated
بريد غير صالح|Invalid email`.split('\n').forEach(l=>DS.push(l.split('|')));DS.sort((a,b)=>b[0].length-a[0].length);

/* ===== v8: متطلبات سابقة، فترة تسجيل، حضور بالمحاضرات، نتائج، موافقة امتحانات، صلاحيات ===== */
const TERM={n:'الفصل الدراسي الأول 2026/2027',f:'2026-10-01',t:'2026-12-15'};
const CAT=`URM111|Human Rights|1|-
URM112|Intro. to Computers|3|-
BSM113|English Language 1|2|-
BSM114|Physics|3|-
BSM115|Fund. of Management & Economics|3|-
BSM116|Math 1|2|-
CSM117|Intro. to Programming|4|-
URM121|Entrepreneurship & Innovation|2|-
URM122|Marketing & Digital Strategy|2|-
BSM123|Discrete Math & Graph|3|-
BSM124|English Language 2|2|-
BSM125|Digital Systems|3|-
BSM126|Math 2|2|-
CSM127|Object Oriented Programming|4|CSM117
URM211|Natural Res. & Sustainability|1|-
BSM212|Electronics|3|BSM114
BSM213|Project Management Professional|3|BSM115
BSM214|Probability & Statistics|3|BSM126
CSM215|Microprocessors|4|BSM125
CSM216|Data Structures|4|CSM127,BSM123
URM221|Creative & Scientific Thinking|2|-
BSM222|Math 3|2|BSM116
CSM223|Visual Programming|3|CSM127
CSM224|Computer Architecture|4|CSM215
CSM225|Computer Security|3|CSM216
ISM226|DBMS 1|4|CSM216
CSM311|Operating Systems|3|CSM224,CSM225
ISM312|Operations Research 1|3|CSM216,BSM214
NTM313|Computer Networks|3|BSM222
CSM314|Software Engineering 1|3|CSM216
AIM315|Artificial Intelligence|3|CSM216,BSM214
CSE316|Elective 1: Software Quality Assurance|3|CSM216
AIE316|Elective 1: Storage Technologies|3|CSM216
ISE316|Elective 1: Storage Technologies|3|CSM216
NTE316|Elective 1: Storage Technologies|3|CSM216
ISM314|System Analysis & Design|3|CSM223,ISM226
ISM315|Information Systems|3|ISM226
NTM315|Fundamentals of Fiber Optics|3|BSM222,BSM114
URM321|Research Methods & Ethics|2|-
CSM322|Theory of Compilers|3|CSM224
CSM323|Distributed Comp. Systems|3|NTM313,CSM311
CSM324|Computer Graphics|3|CSM216,BSM222
CSM325|Theory of Algorithms|4|CSM314
CSE326|Elective 2 (CS)|3|CSM216,BSM222
AIE326|Elective 2 (AI)|3|AIM315,CSM314
ISE326|Elective 2 (IS)|3|ISM315
NTE326|Elective 2 (NT)|3|NTM313,CSM216
ISM322|Operations Research 2|3|ISM312
ISM324|Information Retrieval|3|ISM226,CSM216
ISM325|Modeling & Simulation|4|ISM312,ISM314
NTM322|Network Automation|3|NTM313
NTM324|Cybersecurity|3|NTM313,CSM225
NTM325|Routing & Switching|4|NTM313
AIM322|Image Proc. & Pattern Recognition|3|CSM223
AIM323|Programming for AI|3|AIM315
AIM325|Fund. of Data Science|4|AIM315
ISM411|Web App Development|3|ISM226,NTM313
NTM412|Cloud Computing|3|ISM226,NTM313
ISM413|DBMS 2|3|ISM226
CSM414|Software Engineering 2|3|CSM314
CSE415|Elective 3 (CS)|3|CSM127,CSM324
FRM416|Project 1|3|-
URM421|Communication Skills|2|-
NTM422|Internet of Things|3|NTM313
CSM423|Human Comp. Interaction|4|CSM324
CSM424|Parallel Programming|3|NTM313
CSE425|Elective 4 (CS)|3|AIM315
FRM426|Project 2|3|FRM416
ISM412|Business Intelligence|3|ISM315
ISM414|E-Commerce|3|ISM315
ISE415|Elective 3 (IS)|3|ISM315,ISM325
ISM422|Information Security|3|CSM225,NTM313
ISM423|Big Data|4|ISM315,NTM313
ISM424|Knowledge Management|3|ISM315
ISE425|Elective 4 (IS)|3|ISM412
NTM413|System Administration 1|3|NTM325
NTM414|Wireless System Administration|3|NTM325
NTE415|Elective 3 (NT)|3|CSM323
NTM423|System Administration 2|3|NTM413
NTM424|Mobile Networks|4|NTM414
NTE425|Elective 4 (NT)|3|NTM324
AIM411|Data Mining & Analytics|3|AIM325
AIM412|Machine Learning|3|AIM315
AIM413|Embedded Systems|3|NTM313,CSM314
AIM414|Intelligent Autonomous Systems|3|AIM315
AIE415|Elective 3 (AI)|3|CSM216,AIM315
AIM422|Natural Language Processing|3|AIM315
AIM423|Deep Learning|4|AIM323
AIE425|Elective 4 (AI)|3|AIM411,AIM414`;
const GP={'A+':4,'A':4,'A-':3.7,'B+':3.3,'B':3,'B-':2.7,'C+':2.3,'C':2,'C-':1.7,'D+':1.3,'D':1,'F':0},GL=Object.keys(GP);
const lt=t=>t>=97?'A+':t>=93?'A':t>=90?'A-':t>=87?'B+':t>=83?'B':t>=80?'B-':t>=77?'C+':t>=73?'C':t>=70?'C-':t>=67?'D+':t>=60?'D':'F';
const pre=c=>!CO[c]||!CO[c][2]||CO[c][2]=='-'?[]:CO[c][2].split(',').filter(Boolean);
const pt=c=>pre(c).map(p=>p+' '+(CO[p]?CO[p][0]:'')).join(' + ')||'-';
const resOf=(c,u)=>(db.res[c]||{})[u.id];
const passedS=u=>new Set(Object.keys(db.res).filter(c=>{const r=resOf(c,u);return r&&r.l!='F'}));
function gpa(u){let q=0,h=0,ph=0,n=0;Object.keys(db.res).forEach(c=>{const r=resOf(c,u);if(r&&CO[c]){q+=GP[r.l]*CO[c][1];h+=CO[c][1];if(r.l!='F'){ph+=CO[c][1];n++}}});return{gpa:h?q/h:0,ph,n}}
function lowerPassU(u){CA().filter(c=>+c[3]<u.lv).forEach(c=>{(db.res[c]=db.res[c]||{})[u.id]={l:'B'}})}
(function(){db.res=db.res||{};db.bonus=db.bonus||{};db.sess=db.sess||{};if(!db.attV2){db.att={};db.attV2=1}
if(!db.coV2){CAT.split('\n').forEach(l=>{const[c,n,h,p]=l.split('|');if(CO[c])CO[c][2]=p;else CO[c]=[n,+h,p]});db.coV2=1}
if(!db.resV2){db.users.filter(u=>u.id=='20260001').forEach(lowerPassU);db.resV2=1}
db.exams.forEach(e=>{if(!e.st)e.st='ok'});if(!db.term)db.term=TERM;save()})();
const sessN=c=>db.sess[c]||12,isDr=k=>{const u=db.users.find(x=>x.id==k);return u&&u.rank?u.rank=='dr':/^(د\.|أ\.د\.)/.test(nm(k))};
const fdt=t=>new Date(t).toLocaleString(lang=='en'?'en-GB':'ar-EG',{dateStyle:'short',timeStyle:'short'});
function cDeps(c){const e=ALL.filter(x=>x.c==c);if(e.length)return new Set(e.flatMap(x=>x.g).map(g=>g[0]=='C'?gDep(g):g.startsWith('L4')?g.slice(2):'*'));const p=c.slice(0,2);return new Set([{AI:'AI',NT:'NT',IS:'IS',CS:'CS'}[p]||'*'])}
function regState(){const m=db.regMode||(db.regOpen===false?'closed':'open');if(m!='window')return{o:m=='open'};const n=Date.now(),f=db.regF?new Date(db.regF).getTime():0,t=db.regT?new Date(db.regT).getTime():Infinity;return{o:n>=f&&n<=t}}
NAV.find(n=>n[0]=='cat')[2]='as';
{const i=NAV.findIndex(n=>n[0]=='exams'),e=NAV.splice(i,1)[0];NAV.splice(NAV.findIndex(n=>n[0]=='sched')+1,0,e)}
NAV.splice(NAV.length-1,0,['results','نتائج الكلية','a']);
function vis(a){if(!a.aud||a.aud=='all'||me.role!='student')return true;const k=a.aud.slice(2);return a.aud[0]=='g'?me.grp==k:a.aud[0]=='d'?me.dept==k:a.aud[0]=='l'?me.lv==k:myC().includes(k)}
function stf2(t){const f=k=>`<span class="tag">${E(nm(k))}</span> `;return`<div><span class="mu">الدكاترة:</span> ${t.filter(isDr).map(f).join('')||'-'}</div><div style="margin-top:4px"><span class="mu">المعيدون:</span> ${t.filter(k=>!isDr(k)).map(f).join('')||'-'}</div>`}
/* ---- تسجيل المواد ---- */
V.reg=function(){const cur=scs(me),ps=passedS(me),st=regState(),tot=cur.reduce((s,c)=>s+(CO[c]?CO[c][1]:0),0),mx=db.maxH||18,L=[...new Set(CA().filter(c=>elig(c,me)).concat(cur))].filter(c=>CO[c]);
const ban=st.o?`<div class="alert" style="background:#D9F3E7;color:#14573d;border-color:var(--ok)">${db.regMode=='window'&&db.regT?'التسجيل مفتوح حتى '+fdt(db.regT):'التسجيل مفتوح'}</div>`:`<div class="alert er">التسجيل مغلق حاليًا. لا يمكن التسجيل أو الإلغاء.${db.regMode=='window'&&db.regF&&new Date(db.regF)>new Date()?' يفتح التسجيل في '+fdt(db.regF):''}</div>`;
return`<h1>تسجيل المواد</h1>${ban}<div class="g g2"><div class="pn"><h2>المواد المتاحة</h2>${L.map(c=>{const on=cur.includes(c),pa=ps.has(c),ms=pre(c).filter(p=>!ps.has(p));
const rt=pa?`<span class="tag" style="background:#D9F3E7;color:var(--ok)">ناجح ${resOf(c,me).l}</span>`:on?`<button class="btn rd" ${st.o?'':'disabled'} onclick="enr('${c}')">إلغاء التسجيل</button>`:ms.length?'<span class="tag" style="background:#FBE3E3;color:var(--er)">🔒 مغلقة</span>':`<button class="btn" ${st.o?'':'disabled'} onclick="enr('${c}')">تسجيل</button>`;
return`<div class="item row" style="margin:0"><div style="flex:1"><b>${E(cn(c))}</b><div class="mu">${CO[c][1]} ساعات</div><div class="mu">${pre(c).length?'المتطلب السابق: '+pre(c).map(p=>(ps.has(p)?'✓ ':'✗ ')+p+' '+(CO[p]?CO[p][0]:'')).join(' · '):'لا يوجد متطلب سابق'}</div></div>${rt}</div>`}).join('')||'<p class="mu">لا توجد مواد متاحة.</p>'}</div><div class="pn"><h2>ملخص التسجيل</h2><div style="font-size:26px;font-weight:700">${tot} / ${mx}</div><div class="bar"><i style="width:${Math.min(100,tot/mx*100)}%"></i></div>${cur.map(c=>`<div class="item">${E(cn(c))}</div>`).join('')}<p class="mu">لا يمكن تسجيل مادة إلا بعد اجتياز متطلبها السابق. النتائج تُعلنها شؤون الكلية.</p></div></div>`};
function enr(c){if(!regState().o)return toast('التسجيل مغلق حاليًا');const cur=scs(me),ps=passedS(me);
if(cur.includes(c)){me.cs=cur.filter(x=>x!=c);save();toast('تم إلغاء التسجيل');return render()}
if(ps.has(c))return toast('اجتزت هذه المادة بالفعل');
const ms=pre(c).filter(p=>!ps.has(p));if(ms.length)return toast('تعذر التسجيل: لم تجتز '+ms.map(p=>CO[p]?CO[p][0]:p).join('، '));
if(cur.reduce((s,x)=>s+(CO[x]?CO[x][1]:0),0)+CO[c][1]>(db.maxH||18))return toast('تجاوز الحد الأقصى للساعات');
const cu=sEnt(me),bad=ALL.filter(e=>e.c==c&&e.t=='L').find(a=>cu.some(b=>b.t=='L'&&b.d==a.d&&b.s==a.s));
if(bad)return toast('تعارض في موعد المحاضرة مع مادة مسجلة');me.cs=cur.concat(c);save();toast('تم التسجيل');render()}
V.regset=function(){const A=CA(),op=db.open||A,m=db.regMode||(db.regOpen===false?'closed':'open'),T=db.term||TERM;
return`<h1>إعدادات التسجيل</h1><div class="pn f"><h2>حالة التسجيل: ${regState().o?'مفتوح':'مغلق'}</h2><select id="rmode">${opt([['open','مفتوح (يدويًا)'],['closed','مغلق (يدويًا)'],['window','حسب الفترة الزمنية']],m)}</select><div class="row"><label>بداية التسجيل <input type="datetime-local" id="rf" value="${db.regF||''}"></label><label>نهاية التسجيل <input type="datetime-local" id="rt" value="${db.regT||''}"></label></div><label>الحد الأقصى للساعات <input id="rmx" type="number" min="1" max="30" value="${db.maxH||18}" style="width:80px"></label><h2 style="margin-top:8px">الفصل الدراسي</h2><input id="tn" value="${E(T.n)}"><div class="row"><label>بداية الفصل <input type="date" id="tf" value="${T.f}"></label><label>نهاية الفصل <input type="date" id="tt" value="${T.t}"></label></div><button class="btn" onclick="saveReg()">حفظ</button><div class="mu">يمكنك فتح التسجيل أو إغلاقه يدويًا في أي وقت. وضع «حسب الفترة» يفتح ويغلق تلقائيًا. تسجيل الطالب يدويًا من صفحة الحسابات لا يتأثر بحالة التسجيل.</div></div><div class="pn"><h2>المواد المتاحة للتسجيل</h2><div class="row"><button class="btn gh" onclick="chk('.oc',true)">تحديد الكل</button><button class="btn gh" onclick="chk('.oc',false)">إلغاء الكل</button></div>${[1,2,3,4].map(l=>`<h2 style="margin-top:12px">المستوى ${l}</h2><div class="g g3">${A.filter(c=>c[3]==l).map(c=>`<label><input type="checkbox" class="oc" value="${c}" ${op.includes(c)?'checked':''}> ${E(cn(c))}</label>`).join('')}</div>`).join('')}<p class="mu">الطالب يرى فقط المواد المفتوحة لمستواه وقسمه.</p></div>`};
function saveReg(){db.open=[...document.querySelectorAll('.oc')].filter(i=>i.checked).map(i=>i.value);db.regMode=v('rmode');db.regOpen=db.regMode!='closed';db.regF=v('rf');db.regT=v('rt');db.maxH=+v('rmx')||18;db.term={n:v('tn'),f:v('tf'),t:v('tt')};save();toast('تم حفظ إعدادات التسجيل');render()}
/* ---- الحضور ---- */
V.att=function(){const cs=myC();if(!cx.c||!cs.includes(cx.c))cx.c=cs[0];const T=db.term||TERM,hd=`<div class="pn"><b>${E(T.n)}</b> <span class="mu">${T.f} → ${T.t}</span></div>`;
if(me.role=='student')return`<h1>متابعة الحضور</h1>${hd}${cs.map(c=>{const A=db.att[c]||{},ks=Object.keys(A),N=sessN(c),p=ks.filter(k=>A[k][me.id]).length,pc=ks.length?Math.round(p/ks.length*100):0;
return`<div class="pn"><div class="row"><b style="flex:1">${E(cn(c))}</b>${(db.bonus[c]||{})[me.id]?'<span class="tag" style="background:#FFF1D1;color:#8A5B00">بونص ⭐</span>':''}<span>${ks.length?pc+'%':'-'}</span></div><div class="bar"><i style="width:${pc}%;${ks.length&&pc<75?'background:var(--er)':''}"></i></div><div class="row" style="margin-top:10px">${Array.from({length:N},(_,i)=>{const r=A[i+1];return`<span class="tag" style="${r?(r[me.id]?'background:#D9F3E7;color:var(--ok)':'background:#FBE3E3;color:var(--er)'):''}">${i+1} ${r?(r[me.id]?'✓':'✗'):'-'}</span>`}).join('')}</div><div class="mu">حضرت ${p} من ${ks.length} محاضرة مسجلة (إجمالي ${N} محاضرة في الفصل)</div></div>`}).join('')}<p class="mu">أقل من 75% يعرّض الطالب للحرمان.</p>`;
const c=cx.c;if(!c)return'<h1>تسجيل الحضور</h1><p class="mu">لا توجد مواد.</p>';const N=sessN(c),A=db.att[c]||{},S=studs(c),B=db.bonus[c]||{},ks=Object.keys(A);
return`<h1>تسجيل الحضور</h1>${hd}<div class="row"><select onchange="go('att',{c:this.value})">${opt(cs.map(x=>[x,cn(x)]),c)}</select><label>عدد محاضرات الفصل <input type="number" min="1" max="30" value="${N}" style="width:80px" onchange="setSess('${c}',this.value)"></label></div><div class="pn wrap"><table class="tbl l"><tr><th>الطالب</th>${Array.from({length:N},(_,i)=>`<th>${i+1}<br><input type="checkbox" class="sh" data-i="${i+1}" ${A[i+1]?'checked':''} title="تم عقدها"></th>`).join('')}<th>الحضور</th><th>بونص</th></tr>${S.map(s=>`<tr class="rw"><td>${E(s.name)}</td>${Array.from({length:N},(_,i)=>`<td><input type="checkbox" class="ac" data-u="${E(s.id)}" data-i="${i+1}" ${(A[i+1]||{})[s.id]?'checked':''}></td>`).join('')}<td>${ks.filter(k=>A[k][s.id]).length}/${ks.length}</td><td><input type="checkbox" class="bn" data-u="${E(s.id)}" ${B[s.id]?'checked':''}></td></tr>`).join('')||'<tr><td class="mu">لا يوجد طلاب.</td></tr>'}</table><br><button class="btn" onclick="saveAt('${c}')">حفظ الحضور</button></div><p class="mu">علّم المربع الأعلى لكل محاضرة بعد عقدها، ثم علّم الطلاب الحاضرين.</p>`};
function setSess(c,n){db.sess[c]=Math.max(1,Math.min(30,+n||12));save();render()}
function saveAt(c){const A={};document.querySelectorAll('.sh').forEach(h=>{if(h.checked)A[h.dataset.i]={}});document.querySelectorAll('.ac').forEach(k=>{const s=A[k.dataset.i];if(s)s[k.dataset.u]=k.checked});db.att[c]=A;const B={};document.querySelectorAll('.bn').forEach(b=>{if(b.checked)B[b.dataset.u]=1});db.bonus[c]=B;save();toast('تم حفظ الحضور');render()}
/* ---- الواجبات بموعد نهائي ---- */
V.asg=function(){const cs=myC(),now=new Date();
if(me.role=='doctor')return`<h1>الواجبات</h1><div class="g g2"><form class="pn f" onsubmit="addAsg();return false"><h2>واجب جديد</h2><select id="ac">${opt(cs.map(c=>[c,cn(c)]))}</select><input id="at" placeholder="عنوان الواجب" required><textarea id="ax" rows="2" placeholder="وصف الواجب (اختياري)"></textarea><label class="mu">آخر موعد للتسليم</label><input id="ad" type="datetime-local" required>${fi('af')}<button class="btn">نشر الواجب</button></form><div class="pn"><h2>واجباتي</h2>${db.asg.map((a,i)=>[a,i]).filter(([a])=>a.by==me.id).map(([a,i])=>`<div class="item"><b>${E(a.t)}</b> <span class="tag">${a.c}</span>${ft(a.f)}<div class="row" style="margin:6px 0"><input type="datetime-local" id="dl${i}" value="${E(a.d)}"><button class="btn gh" onclick="setDl(${i})">حفظ الموعد</button><button class="btn rd" onclick="delAs(${i},this)">حذف</button></div><div class="mu">تم تسليم ${Object.keys(a.subs).length} من ${studs(a.c).length}</div>${Object.entries(a.subs).map(([u,s])=>`<div class="mu">${E(nm(u))} - ${fdt(s.ts)}${s.ts>new Date(a.d)?' (متأخر)':''} ${E(s.n||'')}${ft(s.a)}</div>`).join('')}</div>`).join('')||'<p class="mu">لم تنشر واجبات بعد.</p>'}</div></div>`;
return`<h1>الواجبات</h1><div class="g g3">${db.asg.map((a,i)=>[a,i]).filter(([a])=>cs.includes(a.c)).map(([a,i])=>{const s=a.subs[me.id],cl=new Date(a.d)<now;return`<div class="pn"><span class="tag">${a.c}</span><h2 style="margin-top:6px">${E(a.t)}</h2><div class="mu">${E(a.x||'')}</div>${ft(a.f)}<div style="margin:6px 0;${cl?'color:var(--er)':''}">آخر موعد: ${fdt(a.d)} ${cl?'(انتهى الموعد)':''}</div>${s?`<p style="color:var(--ok)">تم التسليم: ${E(s.n||'')}${ft(s.a)}</p>`:''}${cl?'':`<form class="f" onsubmit="sub(${i});return false">${fi('sf'+i)}<input id="sn${i}" placeholder="ملاحظة (اختياري)"><button class="btn">${s?'إعادة التسليم':'تسليم الواجب'}</button></form>`}</div>`}).join('')||'<p class="mu">لا توجد واجبات حاليًا.</p>'}</div>`};
async function addAsg(){const f=await rd('af');if(f===false)return;db.asg.unshift({c:v('ac'),t:v('at'),x:v('ax'),d:v('ad'),by:me.id,f,subs:{}});save();toast('تم نشر الواجب');render()}
async function sub(i){const a=db.asg[i];if(new Date(a.d)<new Date())return toast('انتهى موعد التسليم');const f=await rd('sf'+i);if(f===false)return;a.subs[me.id]={a:f,n:v('sn'+i),ts:Date.now()};save();toast('تم تسليم الواجب');render()}
function setDl(i){db.asg[i].d=v('dl'+i);save();toast('تم الحفظ');render()}
function delAs(i,b){two(b,()=>{db.asg.splice(i,1);save();toast('تم حذف الواجب');render()})}
/* ---- النتائج والمعدل ---- */
V.gr0=V.gr;
V.gr=function(){if(me.role!='student')return V.gr0();const cs=myC(),G=gpa(me),R=Object.keys(db.res).filter(c=>resOf(c,me)&&CO[c]).sort();
return`<h1>الدرجات والنتائج</h1><div class="g g4"><div class="pn st"><b>${G.gpa.toFixed(2)}</b><span>المعدل التراكمي GPA</span></div><div class="pn st"><b>${G.ph}</b><span>ساعات ناجحة</span></div><div class="pn st"><b>${G.n}</b><span>مواد ناجحة</span></div></div><div class="pn wrap"><h2>درجات الفصل الحالي</h2><table class="tbl l"><tr><th>المادة</th><th>أعمال السنة (20)</th><th>ميدتيرم (20)</th><th>نهائي (60)</th><th>المجموع</th><th>النتيجة المعتمدة</th></tr>${cs.map(c=>{const g=(db.gr[c]||{})[me.id],r=resOf(c,me);return`<tr><td>${E(cn(c))}</td>${g?`<td>${g.a}</td><td>${g.m}</td><td>${g.f}</td><td><b>${+g.a+ +g.m+ +g.f}</b></td>`:'<td colspan="4" class="mu">لم تُرصد بعد</td>'}<td>${r?'<b>'+r.l+'</b>':'<span class="mu">لم تُعلن بعد</span>'}</td></tr>`}).join('')}</table><p class="mu">تُعلن النتائج الرسمية من شؤون الكلية.</p></div><h2 style="margin:14px 0 8px">السجل الأكاديمي</h2>${recHTML(me)}`};
V.results=function(){const cs=CA().filter(c=>studs(c).length);if(!cx.c||!cs.includes(cx.c))cx.c=cs[0];const c=cx.c;if(!c)return'<h1>نتائج الكلية</h1><p class="mu">لا يوجد طلاب مسجلون.</p>';const S=studs(c);
return`<h1>نتائج الكلية</h1><div class="row"><select onchange="go('results',{c:this.value})">${opt(cs.map(x=>[x,cn(x)]),c)}</select></div><div class="pn wrap"><table class="tbl l"><tr><th>الطالب</th><th>المجموع (100)</th><th>التقدير المقترح</th><th>التقدير المعتمد</th><th>الحالة</th></tr>${S.map((u,i)=>{const g=(db.gr[c]||{})[u.id],t=g?+g.a+ +g.m+ +g.f:null,sg=t==null?'F':lt(t),r=resOf(c,u);return`<tr><td>${E(u.name)}</td><td>${t==null?'-':t}</td><td>${sg}</td><td><select id="rs${i}">${opt(GL.map(l=>[l,l]),r?r.l:sg)}</select></td><td>${r?'<span style="color:var(--ok)">منشورة</span>':'<span class="mu">غير منشورة</span>'}</td></tr>`}).join('')}</table><br><button class="btn" onclick="pubRes('${c}')">نشر النتائج للطلاب</button><p class="mu">التقدير المقترح يُحسب من درجات الدكتور، والطالب بدون درجات يُسجَّل راسبًا (F). عند النشر يصل لكل طالب إشعار بنتيجته ومعدله التراكمي.</p></div>`};
function pubRes(c){studs(c).forEach((u,i)=>{(db.res[c]=db.res[c]||{})[u.id]={l:v('rs'+i)};db.msgs.push({f:me.id,t:u.id,x:'نتيجتك في '+cn(c)+': '+v('rs'+i)+'. المعدل التراكمي: '+gpa(u).gpa.toFixed(2),ts:Date.now()})});save();toast('تم نشر النتائج');render()}
/* ---- الامتحانات: موافقة ---- */
function addEx(){const ty=v('et'),ok=me.role=='admin'||ty=='كويز';db.exams.push({c:v('ec'),ty,d:v('ed'),tm:v('etm'),r:v('er'),by:me.id,st:ok?'ok':'pending'});save();toast(ok?'تمت إضافة الامتحان':'تم إرسال الامتحان لإدارة الكلية للموافقة');render()}
function saveX(i){const e=db.exams[i];e.d=v('xd'+i);e.tm=v('xt'+i);e.r=v('xr'+i).trim()||e.r;if(me.role!='admin'&&e.ty!='كويز')e.st='pending';save();toast('تم تحديث الامتحان');render()}
function apprX(i){db.exams[i].st='ok';save();toast('تمت الموافقة على الامتحان');render()}
/* ---- الجداول المقيَّدة ---- */
function allowedG(){if(me.role=='student')return me.lv==3?GR.filter(g=>gDep(g)==me.dept):[me.grp];return[...new Set(mine().flatMap(e=>e.g).flatMap(g=>g[0]=='C'?GR.filter(x=>gDep(x)==gDep(g)):[g]))]}
{const b0=V.browse;V.browse=function(){if(me.role=='admin')return b0();const al=allowedG(),x=cx.v&&al.includes(cx.v)?cx.v:al[0];return`<h1>جداول القسم</h1>${al.length?`<div class="row"><select onchange="go('browse',{v:this.value})">${opt(al.map(g=>[g,gName(g)]),x)}</select></div>${tbl(ALL.filter(e=>e.g.includes(x)))}`:'<p class="mu">لا توجد جداول.</p>'}`}}
/* ---- الصفحة الرئيسية ---- */
{const h1=V.home;V.home=function(){let x=h1();const T=db.term||TERM,td=new Date().toISOString().slice(0,10);let add=`<div class="mu" style="margin:-8px 0 12px">${E(T.n)}: ${T.f} → ${T.t}</div>`;
if(me.role=='student'){const ex=db.exams.filter(e=>e.st!='pending'&&myC().includes(e.c)&&e.d>=td).sort((a,b)=>a.d>b.d?1:-1).slice(0,5);add+=`<div class="pn" style="border:2px solid var(--ac)"><h2>📅 الامتحانات القادمة</h2>${ex.map(e=>`<div class="item row" style="margin:0"><b style="flex:1">${E(cn(e.c))}</b><span class="tag">${E(e.ty)}</span><span>${e.d} ${e.tm}</span><span class="mu">${E(e.r)}</span></div>`).join('')||'<p class="mu">لا توجد امتحانات قادمة.</p>'}<button class="btn gh" style="margin-top:8px" onclick="go('exams')">كل الامتحانات</button></div>`}
if(me.role=='admin'){const n=db.exams.filter(e=>e.st=='pending').length;if(n)add+=`<div class="alert">امتحانات بانتظار موافقتك: ${n} <button class="btn" onclick="go('exams')">فتح</button></div>`}
return x.replace('</h1>','</h1>'+add)}}
/* ---- تعديل الحساب: كلمة مرور، رتبة، مواد الدكتور، السجل الأكاديمي ---- */
function trPanel(u){const R=Object.keys(db.res).filter(c=>resOf(c,u)&&CO[c]).sort(),G=gpa(u);return`<div class="pn"><h2>السجل الأكاديمي: ${E(u.name)} - GPA ${G.gpa.toFixed(2)}</h2><div class="wrap"><table class="tbl l"><tr><th>المادة</th><th>التقدير</th><th></th></tr>${R.map(c=>`<tr><td>${E(cn(c))}</td><td><select onchange="setRes('${c}',this.value)">${opt(GL.map(l=>[l,l]),resOf(c,u).l)}</select></td><td><button class="btn rd" onclick="delRes('${c}',this)">حذف</button></td></tr>`).join('')}</table></div><div class="row" style="margin-top:10px"><select id="rc">${opt(CL())}</select><select id="rl">${opt(GL.map(l=>[l,l]),'B')}</select><button class="btn" onclick="addRes()">إضافة نتيجة</button><button class="btn gh" onclick="lowerPass()">تسجيل مواد المستويات الأدنى كناجح (B)</button></div></div>`}
function setRes(c,l){db.res[c][cx.eu]={l};save();toast('تم تحديث النتيجة');render()}
function delRes(c,b){two(b,()=>{delete db.res[c][cx.eu];save();toast('تم الحذف');render()})}
function addRes(){(db.res[v('rc')]=db.res[v('rc')]||{})[cx.eu]={l:v('rl')};save();toast('تم تحديث النتيجة');render()}
function lowerPass(){lowerPassU(db.users.find(x=>x.id==cx.eu));save();toast('تم تحديث النتيجة');render()}
function drPanel(u){const have=ucs(u);return`<div class="pn"><h2>مواد يدرّسها: ${E(u.name)}</h2><div class="g g3">${CA().map(c=>`<label><input type="checkbox" class="dc" value="${c}" ${have.includes(c)?'checked':''}> ${E(cn(c))}</label>`).join('')}</div><button class="btn" style="margin-top:10px" onclick="saveDrC()">حفظ مواد الدكتور</button><p class="mu">الدكتور يُضاف لمحاضرات المادة والمعيد لسكاشنها. لتحديد الأيام والقاعات استخدم تعديل الجداول.</p></div>`}
function saveDrC(){const u=db.users.find(x=>x.id==cx.eu),want=[...document.querySelectorAll('.dc')].filter(i=>i.checked).map(i=>i.value),have=ucs(u),t=isDr(u.id)?'L':'S';let miss=0;
CA().forEach(c=>{if(want.includes(c)&&!have.includes(c)){const es=db.tt.filter(e=>e.c==c&&e.t==t);if(!es.length)miss++;es.forEach(e=>e.st.push(u.id))}else if(!want.includes(c)&&have.includes(c))db.tt.forEach(e=>{if(e.c==c)e.st=e.st.filter(x=>x!=u.id)})});
syncTT();toast(miss?'لا توجد حصص من هذا النوع لهذه المادة. أضفها من تعديل الجداول.':'تم حفظ مواد الدكتور');render()}
function asgC(i){const u=db.users.filter(u=>u.role=='doctor')[i],c=v('fa'+i),t=isDr(u.id)?'L':'S',es=db.tt.filter(e=>e.c==c&&e.t==t);if(!es.length)return toast('لا توجد حصص من هذا النوع لهذه المادة. أضفها من تعديل الجداول.');es.forEach(e=>{if(!e.st.includes(u.id))e.st.push(u.id)});syncTT();toast('تم الإسناد');render()}
function setRank(id,r){db.users.find(x=>x.id==id).rank=r;save();toast('تم الحفظ');render()}
function saveU(){const u=db.users.find(x=>x.id==cx.eu),e=v('eue').trim().toLowerCase();if(db.users.some(x=>x!==u&&em(x)==e))return toast('البريد مستخدم بالفعل');u.name=v('eun').trim();u.email=e;if(ST[u.id])ST[u.id]=u.name;
const p=v('eup').trim();if(p){u.pw=h(p);u.ini=p;u.must=1}if(u.role=='doctor')u.rank=v('eur');
if(u.role=='student'){const lv=+v('eul'),dp=v('eud');u.lv=lv;u.dept=lv==3?gDep(v('eug')):dp;u.grp=lv==3?v('eug'):lv<3?'L'+lv:'L4'+dp}cx.eu=null;save();toast('تم تحديث الحساب');render()}
{const ep=editPanel;editPanel=function(){const u=cx.eu&&db.users.find(x=>x.id==cx.eu);let x=ep();if(!u)return x;
const f=`<input id="eup" placeholder="كلمة مرور جديدة (اتركها فارغة لعدم التغيير)">${u.role=='doctor'?`<select id="eur">${opt([['dr','دكتور'],['ta','معيد']],isDr(u.id)?'dr':'ta')}</select>`:''}`;
x=x.replace('<div class="row"><button class="btn">حفظ التعديلات</button>',f+'<div class="row"><button class="btn">حفظ التعديلات</button>');
return x+(u.role=='student'?trPanel(u):u.role=='doctor'?drPanel(u):'')}}
function pc(s){return s.split(/[,،\s+]+/).map(x=>x.trim().toUpperCase()).filter(Boolean)}
function saveC(i){const c=CA()[i],p=pc(v('cp'+i)),b=p.find(x=>!CO[x]);if(b)return toast('كود متطلب غير موجود: '+b);CO[c]=[v('cn'+i).trim(),+v('ch'+i)||3,p.join(',')||'-'];save();toast('تم الحفظ');render()}
function addC(){const c=v('ncc').trim().toUpperCase();if(CO[c])return toast('كود المادة مستخدم بالفعل');const p=pc(v('ncp')),b=p.find(x=>!CO[x]);if(b)return toast('كود متطلب غير موجود: '+b);CO[c]=[v('ncn').trim(),+v('nch')||3,p.join(',')||'-'];save();toast('تمت الإضافة');render()}
/* ---- ترجمة ---- */
RX.unshift([/طلاب المستوى (\d)/,'Level $1 students'],[/طلاب قسم /,'Students of department '],[/حضرت (\d+) من (\d+) محاضرة مسجلة \(إجمالي (\d+) محاضرة في الفصل\)/,'Attended $1 of $2 recorded lectures (total $3 lectures this term)']);
['الدكتور|Doctor','المعيدون|Teaching assistants','موافقة|Approve','كويز|Quiz','الدرجة الوظيفية|Job title','دكتور|Doctor','معيد|Teaching assistant','الحالة|Status','التقدير|Grade','بونص|Bonus'].forEach(l=>{const a=l.split('|');EX[a[0]]=a[1]});
`نتائج الكلية|College Results
جداول القسم|Department Timetables
بانتظار الموافقة|Pending approval
تم إرسال الامتحان لإدارة الكلية للموافقة|The exam was sent to College Management for approval
تمت الموافقة على الامتحان|Exam approved
الامتحانات القادمة|Upcoming exams
لا توجد امتحانات قادمة.|No upcoming exams.
كل الامتحانات|All exams
امتحانات بانتظار موافقتك: |Exams awaiting your approval: 
الفصل الدراسي الأول 2026/2027|First Semester 2026/2027
الفصل الدراسي|Semester
حالة التسجيل: |Registration status: 
مفتوح (يدويًا)|Open (manual)
مغلق (يدويًا)|Closed (manual)
حسب الفترة الزمنية|By time window
بداية التسجيل|Registration starts
نهاية التسجيل|Registration ends
بداية الفصل|Semester starts
نهاية الفصل|Semester ends
يمكنك فتح التسجيل أو إغلاقه يدويًا في أي وقت. وضع «حسب الفترة» يفتح ويغلق تلقائيًا. تسجيل الطالب يدويًا من صفحة الحسابات لا يتأثر بحالة التسجيل.|You can open or close registration manually at any time. The "By time window" mode opens and closes it automatically. Manual enrollment from the Accounts page is not affected by registration status.
التسجيل مفتوح حتى |Registration is open until 
التسجيل مفتوح|Registration is open
التسجيل مغلق حاليًا. لا يمكن التسجيل أو الإلغاء.|Registration is currently closed. You can't enroll or drop.
 يفتح التسجيل في | Registration opens on 
التسجيل مغلق حاليًا|Registration is closed
ناجح |Passed 
🔒 مغلقة|🔒 Locked
المتطلب السابق: |Prerequisite: 
لا يوجد متطلب سابق|No prerequisite
لا يمكن تسجيل مادة إلا بعد اجتياز متطلبها السابق. النتائج تُعلنها شؤون الكلية.|A course can only be registered after passing its prerequisite. Results are announced by College Affairs.
تعذر التسجيل: لم تجتز |Can't enroll: you haven't passed 
اجتزت هذه المادة بالفعل|You have already passed this course
المعدل التراكمي GPA|Cumulative GPA
ساعات ناجحة|Passed credit hours
مواد ناجحة|Passed courses
درجات الفصل الحالي|Current semester marks
السجل الأكاديمي: |Academic record: 
السجل الأكاديمي|Academic record
النتيجة المعتمدة|Official result
لم تُعلن بعد|Not announced yet
تُعلن النتائج الرسمية من شؤون الكلية.|Official results are announced by College Affairs.
التقدير المقترح|Suggested grade
التقدير المعتمد|Approved grade
المجموع (100)|Total (100)
منشورة|Published
غير منشورة|Not published
نشر النتائج للطلاب|Publish results to students
تم نشر النتائج|Results published
لا يوجد طلاب مسجلون.|No enrolled students.
التقدير المقترح يُحسب من درجات الدكتور، والطالب بدون درجات يُسجَّل راسبًا (F). عند النشر يصل لكل طالب إشعار بنتيجته ومعدله التراكمي.|The suggested grade is calculated from the doctor's marks, and a student with no marks is recorded as failed (F). On publishing, each student receives a notification with their result and cumulative GPA.
نتيجتك في |Your result in 
المعدل التراكمي: |Cumulative GPA: 
عدد محاضرات الفصل|Lectures this term
علّم المربع الأعلى لكل محاضرة بعد عقدها، ثم علّم الطلاب الحاضرين.|Tick the box above each lecture once it is held, then tick the students who attended.
بونص ⭐|Bonus ⭐
الدكاترة:|Doctors:
المعيدون:|Teaching assistants:
وصف الواجب (اختياري)|Assignment description (optional)
آخر موعد للتسليم|Submission deadline
حفظ الموعد|Save deadline
(متأخر)|(late)
انتهى الموعد|Deadline passed
انتهى موعد التسليم|The submission deadline has passed
إعادة التسليم|Resubmit
تم حذف الواجب|Assignment deleted
كلمة مرور جديدة (اتركها فارغة لعدم التغيير)|New password (leave blank to keep)
إضافة نتيجة|Add result
تسجيل مواد المستويات الأدنى كناجح (B)|Mark lower-level courses as passed (B)
تم تحديث النتيجة|Result updated
مواد يدرّسها: |Courses taught: 
تم حفظ مواد الدكتور|Faculty courses saved
الدكتور يُضاف لمحاضرات المادة والمعيد لسكاشنها. لتحديد الأيام والقاعات استخدم تعديل الجداول.|A doctor is added to the course lectures and a T.A. to its sections. To set days and rooms use Edit Timetables.
كود متطلب غير موجود: |Unknown prerequisite code: 
طلاب قسم |Students of department 
جداول القسم|Department Timetables
لا توجد جداول.|No timetables.
لا توجد مواد.|No courses.`.split('\n').forEach(l=>DS.push(l.split('|')));DS.sort((a,b)=>b[0].length-a[0].length);

/* ===== v9: اعتماد التسجيل من شؤون الكلية + السجل الأكاديمي بالسنوات والفصول ===== */
function AY(){const T=db.term||TERM,y=+T.f.slice(0,4);return(T.s||1)==2?y-1:y}
const ayL=y=>y+'/'+(y+1);
function lowerPassU(u){const b=AY();CA().filter(c=>+c[3]<u.lv).forEach(c=>{(db.res[c]=db.res[c]||{})[u.id]={l:'B',y:b-(u.lv-(+c[3]||1)),t:+c[4]||1}})}
function effCs(u){let a=scs(u).slice();(u.rq||[]).forEach(r=>{if(r.a=='add'&&!a.includes(r.c))a.push(r.c);if(r.a=='drop')a=a.filter(x=>x!=r.c)});return a}
NAV.splice(NAV.length-1,0,['regreq','طلبات التسجيل','a']);
V.reg=function(){const cur=scs(me),eff=effCs(me),ps=passedS(me),st=regState(),tot=eff.reduce((s,c)=>s+(CO[c]?CO[c][1]:0),0),mx=db.maxH||18,rq=me.rq||[],RQ=c=>rq.find(r=>r.c==c),dis=st.o?'':'disabled',L=[...new Set(CA().filter(c=>elig(c,me)).concat(cur,rq.map(r=>r.c)))].filter(c=>CO[c]);
const ban=st.o?`<div class="alert" style="background:#D9F3E7;color:#14573d;border-color:var(--ok)">${db.regMode=='window'&&db.regT?'التسجيل مفتوح حتى '+fdt(db.regT):'التسجيل مفتوح'}</div>`:`<div class="alert er">التسجيل مغلق حاليًا. لا يمكن التسجيل أو الإلغاء.${db.regMode=='window'&&db.regF&&new Date(db.regF)>new Date()?' يفتح التسجيل في '+fdt(db.regF):''}</div>`;
const wt=t=>`<span class="tag" style="background:#FFF1D1;color:#8A5B00">${t}</span>`;
return`<h1>تسجيل المواد</h1>${ban}<div class="g g2"><div class="pn"><h2>المواد المتاحة</h2>${L.map(c=>{const q=RQ(c),on=cur.includes(c),pa=ps.has(c),ms=pre(c).filter(p=>!ps.has(p));
const rt=pa?`<span class="tag" style="background:#D9F3E7;color:var(--ok)">ناجح ${resOf(c,me).l}</span>`:q?wt(q.a=='add'?'بانتظار الاعتماد':'طلب إلغاء بانتظار الاعتماد')+` <button class="btn gh" ${dis} onclick="enr('${c}')">${q.a=='add'?'إلغاء الطلب':'تراجع'}</button>`:on?`<button class="btn rd" ${dis} onclick="enr('${c}')">طلب إلغاء التسجيل</button>`:ms.length?'<span class="tag" style="background:#FBE3E3;color:var(--er)">🔒 مغلقة</span>':`<button class="btn" ${dis} onclick="enr('${c}')">طلب تسجيل</button>`;
return`<div class="item row" style="margin:0"><div style="flex:1"><b>${E(cn(c))}</b><div class="mu">${CO[c][1]} ساعات</div><div class="mu">${pre(c).length?'المتطلب السابق: '+pre(c).map(p=>(ps.has(p)?'✓ ':'✗ ')+p+' '+(CO[p]?CO[p][0]:'')).join(' · '):'لا يوجد متطلب سابق'}</div></div>${rt}</div>`}).join('')||'<p class="mu">لا توجد مواد متاحة.</p>'}</div><div class="pn"><h2>ملخص التسجيل</h2><div style="font-size:26px;font-weight:700">${tot} / ${mx}</div><div class="bar"><i style="width:${Math.min(100,tot/mx*100)}%"></i></div><h2 style="margin-top:12px">المواد المعتمدة</h2>${cur.map(c=>`<div class="item">${E(cn(c))}</div>`).join('')||'<p class="mu">-</p>'}<h2 style="margin-top:12px">طلبات بانتظار الاعتماد</h2>${rq.map(r=>`<div class="item">${r.a=='add'?'➕':'➖'} ${E(cn(r.c))}</div>`).join('')||'<p class="mu">-</p>'}<p class="mu">التسجيل لا يكتمل إلا بعد اعتماد شؤون الكلية. لا يمكن تسجيل مادة إلا بعد اجتياز متطلبها السابق.</p></div></div>`};
function enr(c){if(!regState().o)return toast('التسجيل مغلق حاليًا');const cs=scs(me),rq=me.rq=me.rq||[],ix=rq.findIndex(r=>r.c==c);
if(ix>=0){rq.splice(ix,1);save();toast('تم إلغاء الطلب');return render()}
if(cs.includes(c)){rq.push({c,a:'drop',ts:Date.now()});save();toast('تم إرسال طلب الإلغاء إلى شؤون الكلية');return render()}
const ps=passedS(me);if(ps.has(c))return toast('اجتزت هذه المادة بالفعل');
const ms=pre(c).filter(p=>!ps.has(p));if(ms.length)return toast('تعذر التسجيل: لم تجتز '+ms.map(p=>CO[p]?CO[p][0]:p).join('، '));
if(effCs(me).reduce((s,x)=>s+(CO[x]?CO[x][1]:0),0)+CO[c][1]>(db.maxH||18))return toast('تجاوز الحد الأقصى للساعات');
const cu=sEnt(me).concat(ALL.filter(e=>e.t=='L'&&rq.some(r=>r.a=='add'&&r.c==e.c))),bad=ALL.filter(e=>e.c==c&&e.t=='L').find(a=>cu.some(b=>b.t=='L'&&b.d==a.d&&b.s==a.s));
if(bad)return toast('تعارض في موعد المحاضرة مع مادة مسجلة');rq.push({c,a:'add',ts:Date.now()});save();toast('تم إرسال طلب التسجيل إلى شؤون الكلية للاعتماد');render()}
V.regreq=function(){const S=db.users.filter(u=>u.role=='student'&&(u.rq||[]).length);
return`<h1>طلبات التسجيل</h1>${S.length?'<div class="row"><button class="btn" onclick="rqAll()">اعتماد كل الطلبات</button></div>':''}${S.map(u=>{const ps=passedS(u);return`<div class="pn wrap"><div class="row"><b style="flex:1">${E(u.name)} <span class="mu">${E(u.id)} - ${E(gName(u.grp))}</span></b><button class="btn" onclick="rqStu('${u.id}',1)">اعتماد الكل</button><button class="btn rd" onclick="rqStu('${u.id}',0)">رفض الكل</button></div><table class="tbl l"><tr><th>المادة</th><th>الإجراء</th><th>الساعات</th><th>المتطلب السابق</th><th></th></tr>${u.rq.map((r,i)=>{const m=pre(r.c).filter(p=>!ps.has(p));return`<tr><td>${E(cn(r.c))}</td><td>${r.a=='add'?'تسجيل':'إلغاء تسجيل'}</td><td>${CO[r.c]?CO[r.c][1]:''}</td><td>${r.a=='drop'?'-':m.length?'✗ '+m.join(','):'✓'}</td><td><button class="btn" onclick="rqOne('${u.id}',${i},1)">اعتماد</button> <button class="btn rd" onclick="rqOne('${u.id}',${i},0)">رفض</button></td></tr>`}).join('')}</table></div>`}).join('')||'<div class="pn"><p class="mu">لا توجد طلبات تسجيل معلّقة.</p></div>'}`};
function rqDo(u,i,ok){const r=u.rq[i];if(ok){let cs=scs(u).slice();if(r.a=='add'){if(!cs.includes(r.c))cs.push(r.c)}else cs=cs.filter(x=>x!=r.c);u.cs=cs}
db.msgs.push({f:me.id,t:u.id,x:(ok?'تم اعتماد ':'تم رفض ')+(r.a=='add'?'تسجيلك في ':'إلغاء تسجيلك في ')+cn(r.c),ts:Date.now()});u.rq.splice(i,1)}
function rqOne(id,i,ok){rqDo(db.users.find(x=>x.id==id),i,ok);save();toast(ok?'تم الاعتماد':'تم الرفض');render()}
function rqStu(id,ok){const u=db.users.find(x=>x.id==id);while((u.rq||[]).length)rqDo(u,0,ok);save();toast(ok?'تم الاعتماد':'تم الرفض');render()}
function rqAll(){db.users.forEach(u=>{while((u.rq||[]).length)rqDo(u,0,1)});save();toast('تم الاعتماد');render()}
{const h1=V.home;V.home=function(){let x=h1();const n=db.users.reduce((t,u)=>t+(u.rq||[]).length,0);return me.role=='admin'&&n?x.replace('</h1>','</h1><div class="alert">طلبات تسجيل بانتظار الاعتماد: '+n+' <button class="btn" onclick="go(\'regreq\')">فتح</button></div>'):x}}
/* ---- السجل الأكاديمي ---- */
function recG(u){const base=AY(),cur=(db.term&&db.term.s)||1,M={},add=(y,t,r)=>{const k=y+'|'+t;(M[k]=M[k]||{y,t,rows:[]}).rows.push(r)};
Object.keys(db.res).forEach(c=>{const r=resOf(c,u);if(!r||!CO[c])return;const lv=+c[3]||u.lv;add(r.y!=null?+r.y:base-Math.max(0,u.lv-lv),r.t!=null?+r.t:(+c[4]||1),{c,l:r.l})});
scs(u).forEach(c=>{if(!resOf(c,u)&&CO[c])add(base,cur,{c,l:null})});
(u.rq||[]).filter(r=>r.a=='add'&&CO[r.c]).forEach(r=>add(base,cur,{c:r.c,l:null,p:1}));
return Object.values(M).sort((a,b)=>a.y-b.y||a.t-b.t)}
function recHTML(u,ed){const G=recG(u);let q=0,hh=0;
return[...new Set(G.map(g=>g.y))].map(y=>`<div class="pn wrap"><h2>السنة الدراسية ${ayL(y)}</h2>${G.filter(g=>g.y==y).map(g=>{let tq=0,th=0;g.rows.forEach(r=>{if(r.l){tq+=GP[r.l]*CO[r.c][1];th+=CO[r.c][1]}});q+=tq;hh+=th;
return`<h3 style="margin:10px 0 6px">${g.t==2?'الفصل الدراسي الثاني':'الفصل الدراسي الأول'}</h3><table class="tbl l"><tr><th>المادة</th><th>الساعات</th><th>التقدير</th>${ed?'<th></th>':''}</tr>${g.rows.map(r=>`<tr><td>${E(cn(r.c))}</td><td>${CO[r.c][1]}</td><td>${r.l?(ed?`<select onchange="setRes('${r.c}',this.value)">${opt(GL.map(l=>[l,l]),r.l)}</select>`:'<b>'+r.l+'</b>'):`<span class="tag">${r.p?'بانتظار الاعتماد':'قيد الدراسة'}</span>`}</td>${ed?`<td>${r.l?`<button class="btn rd" onclick="delRes('${r.c}',this)">حذف</button>`:''}</td>`:''}</tr>`).join('')}</table><div class="mu">${th?'معدل الفصل: '+(tq/th).toFixed(2)+' - المعدل التراكمي: '+(q/hh).toFixed(2)+' - ساعات الفصل: '+th:'-'}</div>`}).join('')}</div>`).join('')||'<div class="pn"><p class="mu">-</p></div>'}
function trPanel(u){const G=gpa(u);return`<h2 style="margin:14px 0 8px">السجل الأكاديمي: ${E(u.name)} - GPA ${G.gpa.toFixed(2)}</h2>${recHTML(u,1)}<div class="pn"><div class="row"><select id="rc">${opt(CL())}</select><select id="rl">${opt(GL.map(l=>[l,l]),'B')}</select><input id="ry" placeholder="السنة (مثال: 2025 لعام 2025/2026)" size="22"><select id="rt">${opt([[1,'الفصل الدراسي الأول'],[2,'الفصل الدراسي الثاني']],1)}</select><button class="btn" onclick="addRes()">إضافة نتيجة</button><button class="btn gh" onclick="lowerPass()">تسجيل مواد المستويات الأدنى كناجح (B)</button></div></div>`}
function setRes(c,l){const r=db.res[c][cx.eu];r.l=l;save();toast('تم تحديث النتيجة');render()}
function addRes(){const c=v('rc'),u=db.users.find(x=>x.id==cx.eu),y=+v('ry')||AY()-Math.max(0,u.lv-(+c[3]||u.lv));(db.res[c]=db.res[c]||{})[u.id]={l:v('rl'),y,t:+v('rt')};save();toast('تم تحديث النتيجة');render()}
function pubRes(c){const y=AY(),t=(db.term&&db.term.s)||1;studs(c).forEach((u,i)=>{(db.res[c]=db.res[c]||{})[u.id]={l:v('rs'+i),y,t};db.msgs.push({f:me.id,t:u.id,x:'نتيجتك في '+cn(c)+': '+v('rs'+i)+'. المعدل التراكمي: '+gpa(u).gpa.toFixed(2),ts:Date.now()})});save();toast('تم نشر النتائج');render()}
{const r0=V.regset;V.regset=function(){const T=db.term||TERM;return r0().replace('<label>بداية الفصل','<label>رقم الفصل <select id="tsem">'+opt([[1,'الفصل الدراسي الأول'],[2,'الفصل الدراسي الثاني']],T.s||1)+'</select></label><label>بداية الفصل')}}
function saveReg(){db.open=[...document.querySelectorAll('.oc')].filter(i=>i.checked).map(i=>i.value);db.regMode=v('rmode');db.regOpen=db.regMode!='closed';db.regF=v('rf');db.regT=v('rt');db.maxH=+v('rmx')||18;db.term={n:v('tn'),f:v('tf'),t:v('tt'),s:+v('tsem')||1};save();toast('تم حفظ إعدادات التسجيل');render()}
{const ep=editPanel;editPanel=function(){const u=cx.eu&&db.users.find(x=>x.id==cx.eu);let x=ep();if(u&&u.role=='student')x=x.replace('<div class="row"><button class="btn" onclick="saveEnr()">','<div class="mu">الإضافة والحذف هنا مباشرة بدون طلب.</div><div class="row"><button class="btn" onclick="saveEnr()">');return x}}
['الإجراء|Action','إلغاء تسجيل|Drop','اعتماد|Approve','رفض|Reject','تراجع|Undo'].forEach(l=>{const a=l.split('|');EX[a[0]]=a[1]});
`طلبات التسجيل|Registration Requests
اعتماد كل الطلبات|Approve all requests
اعتماد الكل|Approve all
رفض الكل|Reject all
لا توجد طلبات تسجيل معلّقة.|No pending registration requests.
طلبات تسجيل بانتظار الاعتماد: |Registration requests awaiting approval: 
تم إرسال طلب التسجيل إلى شؤون الكلية للاعتماد|Registration request sent to College Affairs for approval
تم إرسال طلب الإلغاء إلى شؤون الكلية|Drop request sent to College Affairs
تم إلغاء الطلب|Request cancelled
طلب إلغاء بانتظار الاعتماد|Drop request pending approval
طلب إلغاء التسجيل|Request to drop
طلب تسجيل|Request enrollment
بانتظار الاعتماد|Pending approval
قيد الدراسة|In progress
إلغاء الطلب|Cancel request
التسجيل لا يكتمل إلا بعد اعتماد شؤون الكلية. لا يمكن تسجيل مادة إلا بعد اجتياز متطلبها السابق.|Registration is only complete after College Affairs approves it. A course can only be registered after passing its prerequisite.
المواد المعتمدة|Approved courses
طلبات بانتظار الاعتماد|Requests pending approval
تم الاعتماد|Approved
تم الرفض|Rejected
تم اعتماد تسجيلك في |Your registration was approved for 
تم رفض تسجيلك في |Your registration was rejected for 
تم اعتماد إلغاء تسجيلك في |Your drop request was approved for 
تم رفض إلغاء تسجيلك في |Your drop request was rejected for 
السنة الدراسية |Academic year 
الفصل الدراسي الأول|First Semester
الفصل الدراسي الثاني|Second Semester
معدل الفصل: |Semester GPA: 
 - المعدل التراكمي: | - Cumulative GPA: 
 - ساعات الفصل: | - Semester hours: 
رقم الفصل|Semester
السنة (مثال: 2025 لعام 2025/2026)|Year (e.g. 2025 for 2025/2026)
الإضافة والحذف هنا مباشرة بدون طلب.|Adds and deletes here take effect immediately, with no request.`.split('\n').forEach(l=>DS.push(l.split('|')));DS.sort((a,b)=>b[0].length-a[0].length);

/* ===== v10: صفحة تسجيل المواد بشكل احترافي ===== */
function elig(c,u){if(db.open&&!db.open.includes(c))return false;const l=+c[3];if(l&&l>Math.min(4,u.lv+1))return false;const d=cDeps(c);return !d.size||d.has('*')||d.has(u.dept)}
V.reg=function(){const H=L=>L.reduce((s,c)=>s+(CO[c]?CO[c][1]:0),0),cur=scs(me).filter(c=>CO[c]),rq=me.rq||[],eff=effCs(me),ps=passedS(me),st=regState(),mx=db.maxH||18,
conf=H(cur),ef=H(eff),inp=new Set(cur.concat(rq.filter(r=>r.a=='add').map(r=>r.c))),sn=(db.term&&db.term.s)||1,G=gpa(me),
D=st.o?'':'disabled',Y='background:#FFF1D1;color:#8A5B00',OK='background:#D9F3E7;color:var(--ok)',ER='background:#FBE3E3;color:var(--er)';
const ban=st.o?`<div class="alert" style="${OK};border-color:var(--ok)">${db.regMode=='window'&&db.regT?'التسجيل مفتوح حتى '+fdt(db.regT):'التسجيل مفتوح'}</div>`:`<div class="alert er">التسجيل مغلق حاليًا. لا يمكن التسجيل أو الإلغاء.${db.regMode=='window'&&db.regF&&new Date(db.regF)>new Date()?' يفتح التسجيل في '+fdt(db.regF):''}</div>`;
const row=c=>{const q=rq.find(r=>r.c==c),on=cur.includes(c),P=pre(c),ms=P.filter(p=>!ps.has(p)),f=resOf(c,me);
const pr=P.length?P.map(p=>`<div class="mu">${ps.has(p)?'✓':inp.has(p)?'⏳':'✗'} ${p} ${E(CO[p]?CO[p][0]:'')}</div>`).join(''):'<span class="mu">لا يوجد متطلب سابق</span>';
const act=q?`<span class="tag" style="${Y}">${q.a=='add'?'بانتظار الاعتماد':'طلب إلغاء بانتظار الاعتماد'}</span> <button class="btn gh" ${D} onclick="enr('${c}')">${q.a=='add'?'إلغاء الطلب':'تراجع'}</button>`
:on?`<span class="tag" style="${OK}">مسجلة (معتمدة)</span> <button class="btn rd" ${D} onclick="enr('${c}')">طلب إلغاء التسجيل</button>`
:ms.length?`<span class="tag" style="${ER}">🔒 مغلق</span><div class="mu" style="color:var(--er)">مطلوب اجتياز: ${E(ms.map(p=>CO[p]?CO[p][0]:p).join('، '))}${ms.some(p=>inp.has(p))?' (قيد الدراسة)':''}</div>`
:`<button class="btn" ${D} onclick="enr('${c}')">طلب تسجيل</button>`;
return`<tr><td>${c}</td><td>${E(CO[c][0])}${f&&f.l=='F'?` <span class="tag" style="${ER}">إعادة (F)</span>`:''}</td><td>${CO[c][1]}</td><td style="text-align:right">${pr}</td><td>${act}</td></tr>`};
const cand=CA().filter(c=>CO[c]&&!ps.has(c)&&(elig(c,me)||cur.includes(c)||rq.some(r=>r.c==c)));
const sec=(t,L,now)=>L.length?`<div class="pn wrap"><h2>${t}${now?' <span class="tag">الفصل الحالي</span>':''}</h2><table class="tbl l"><tr><th>الكود</th><th>المادة</th><th>الساعات</th><th>المتطلب السابق</th><th>الحالة</th></tr>${L.map(row).join('')}</table></div>`:'';
const lv=[me.lv].concat(me.lv<4?[me.lv+1]:[]);
const late=cand.filter(c=>(+c[3]||me.lv)<me.lv),S=sec('مواد متأخرة (لم تُجتز بعد)',late,0)+lv.map(l=>[1,2].map(s=>sec(`المستوى ${l} - الفصل ${s==1?'الأول':'الثاني'} (${l==me.lv?'السنة الحالية':'السنة القادمة'})`,cand.filter(c=>(+c[3]||me.lv)==l&&(+c[4]||1)==s),l==me.lv&&s==sn)).join('')).join('');
return`<h1>تسجيل المواد</h1>${ban}${rq.length?`<div class="alert">لديك طلبات بانتظار اعتماد شؤون الكلية: ${rq.length}</div>`:''}
<div class="pn"><div class="g" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))"><div><div class="mu">الساعات المعتمدة</div><div style="font-size:28px;font-weight:700">${conf} / ${mx}</div><div class="bar"><i style="width:${Math.min(100,conf/mx*100)}%"></i></div>${ef!=conf?`<div class="mu">مع الطلبات المعلقة: ${ef} / ${mx}</div>`:''}</div><div><div class="mu">المواد المعتمدة</div><div style="font-size:28px;font-weight:700">${cur.length}</div></div><div><div class="mu">طلبات بانتظار الاعتماد</div><div style="font-size:28px;font-weight:700">${rq.length}</div></div><div><div class="mu">المعدل التراكمي GPA</div><div style="font-size:28px;font-weight:700">${G.gpa.toFixed(2)}</div></div></div></div>
<div class="g g2"><div class="pn wrap"><h2>المواد المعتمدة</h2><table class="tbl l"><tr><th>#</th><th>الكود</th><th>المادة</th><th>الساعات</th></tr>${cur.map((c,i)=>`<tr><td>${i+1}</td><td>${c}</td><td>${E(CO[c][0])}</td><td>${CO[c][1]}</td></tr>`).join('')||'<tr><td colspan="4" class="mu">-</td></tr>'}<tr><th colspan="3">المجموع</th><th>${conf}</th></tr></table></div>
<div class="pn"><h2>طلبات بانتظار الاعتماد</h2>${rq.map(r=>`<div class="item">${r.a=='add'?'➕':'➖'} ${E(cn(r.c))}</div>`).join('')||'<p class="mu">-</p>'}<p class="mu">التسجيل لا يكتمل إلا بعد اعتماد شؤون الكلية. لا يمكن تسجيل مادة إلا بعد اجتياز متطلبها السابق.</p></div></div>
<h2 style="margin:18px 0 10px">المواد المتاحة للتسجيل</h2>${S||'<div class="pn"><p class="mu">لا توجد مواد متاحة للتسجيل حاليًا.</p></div>'}`};
['تراجع|Undo'].forEach(l=>{const a=l.split('|');EX[a[0]]=a[1]});
`الساعات المعتمدة|Approved hours
المواد المعتمدة|Approved courses
طلبات بانتظار الاعتماد|Requests pending confirmation
مع الطلبات المعلقة: |With pending requests: 
مواد متأخرة (لم تُجتز بعد)|Outstanding courses (not yet passed)
المواد المتاحة للتسجيل|Courses available for registration
الفصل الحالي|Current semester
الفصل الأول|Semester 1
الفصل الثاني|Semester 2
السنة الحالية|Current year
السنة القادمة|Next year
🔒 مغلق|🔒 Locked
مطلوب اجتياز: |Required to pass: 
 (قيد الدراسة)| (in progress)
إعادة (F)|Retake (F)
لا توجد مواد متاحة للتسجيل حاليًا.|No courses available for registration right now.
بانتظار الاعتماد|Pending confirmation
طلب إلغاء بانتظار الاعتماد|Drop request pending confirmation
مسجلة (معتمدة)|Registered (confirmed)
لا يوجد متطلب سابق|No prerequisite
التسجيل لا يكتمل إلا بعد اعتماد شؤون الكلية. لا يمكن تسجيل مادة إلا بعد اجتياز متطلبها السابق.|Registration is complete only after College Affairs confirms it. A course can't be registered before its prerequisite is passed.`.split('\n').forEach(l=>DS.push(l.split('|')));DS.sort((a,b)=>b[0].length-a[0].length);

/* ===== v11: ما تبقّى من متطلبات وثيقة المشروع (SRS) في الواجهة ===== */
const DOM='college.edu.eg',todayS=()=>{const n=new Date();return n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0')},dS=d=>new Date(d+'T00:00:00').getTime(),arr=x=>!x?[]:Array.isArray(x)?x:[x];
db.log=db.log||[];db.cdep=db.cdep||{};db.arch=db.arch||{};
if(db.dep){Object.keys(DEP).forEach(k=>delete DEP[k]);Object.assign(DEP,db.dep)}db.dep=DEP;
if(!db.cal)db.cal=[{id:1,ty:'midterm',n:'امتحانات منتصف الفصل',f:'2026-11-15',to:'2026-11-26'},{id:2,ty:'final',n:'الامتحانات النهائية',f:'2026-12-20',to:'2027-01-10'},{id:3,ty:'holiday',n:'عيد القوات المسلحة',f:'2026-10-06',to:'2026-10-06'},{id:4,ty:'holiday',n:'عيد الميلاد المجيد',f:'2027-01-07',to:'2027-01-07'}];
if(!db.progs)db.progs=Object.entries(DEP).map(([k,n],i)=>({id:i+1,n:'برنامج '+n+' - لائحة 2',d:k}));
save();
const logA=(a,d,by)=>{db.log.unshift({ts:Date.now(),by:by||(me?me.id:'-'),a,d:String(d==null?'':d).slice(0,160)});if(db.log.length>2000)db.log.length=2000;save()};
/* ---- تخزين الملفات (IndexedDB) حتى 25 ميجا، 5 ملفات ---- */
let IDBp=null;const idb=()=>IDBp||(IDBp=new Promise((res,rej)=>{const r=indexedDB.open('ccs_files',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
const idbPut=async(k,b)=>{const d=await idb();return new Promise((res,rej)=>{const t=d.transaction('f','readwrite');t.objectStore('f').put(b,k);t.oncomplete=res;t.onerror=()=>rej(t.error)})};
const idbGet=async k=>{const d=await idb();return new Promise((res,rej)=>{const q=d.transaction('f').objectStore('f').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})};
const OKX=/\.(pdf|docx|pptx|xlsx|png|jpe?g|zip)$/i,MAXB=25*1048576;
async function rd(id){const el=$('#'+id),fs=el&&el.files?[...el.files]:[];if(!fs.length)return null;
if(fs.length>5){toast('يمكن إرفاق 5 ملفات كحد أقصى. اختر 5 ملفات أو أقل.');return false}
const out=[];for(const f of fs){if(!OKX.test(f.name)){toast('نوع الملف غير مسموح: '+f.name+'. الأنواع المسموحة: PDF وDOCX وPPTX وXLSX وPNG وJPG وZIP.');return false}
if(f.size>MAXB){toast('الملف '+f.name+' أكبر من 25 ميجا. اختر ملفًا أصغر.');return false}
const k='f'+Date.now()+Math.random().toString(36).slice(2,8);try{await idbPut(k,f);out.push({n:f.name,t:f.type||'',s:f.size,k})}catch(e){toast('تعذر حفظ الملف. تأكد من توفر مساحة تخزين ثم أعد المحاولة.');return false}}
return out}
async function bytesOf(a){if(a.d){const b=atob(a.d.split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}const f=await idbGet(a.k);return new Uint8Array(await f.arrayBuffer())}
async function urlOf(a){if(a.d)return a.d;const f=await idbGet(a.k);return URL.createObjectURL(f)}
async function vf(i){const a=FR[i];if(!a)return;let o=$('#vw');if(o)o.remove();o=document.createElement('div');o.id='vw';
o.innerHTML=`<div class="vh"><b>${E(a.n)}</b><span><a class="btn gh" id="vdl" style="text-decoration:none" href="#" download="${E(a.n)}" target="_blank">تحميل</a> <button class="btn" onclick="$('#vw').remove()">إغلاق</button></span></div><div class="vb" id="vb">جاري التحميل...</div>`;document.body.appendChild(o);trDom();
const b=$('#vb'),n=a.n.toLowerCase();
try{const U=await urlOf(a);$('#vdl').href=U;
if(/^image\//.test(a.t||'')||/\.(png|jpe?g|gif|webp)$/.test(n))b.innerHTML=`<img src="${U}" alt="" style="max-width:100%">`;
else if(n.endsWith('.pdf')||a.t=='application/pdf'){const W=CDN+'pdf.js/3.11.174/pdf.worker.min.js';await lj(CDN+'pdf.js/3.11.174/pdf.min.js');await lj(W);pdfjsLib.GlobalWorkerOptions.workerSrc=W;const d=await pdfjsLib.getDocument({data:await bytesOf(a)}).promise;b.innerHTML='';
for(let p=1;p<=Math.min(d.numPages,40);p++){const pg=await d.getPage(p),vp=pg.getViewport({scale:1.4}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;c.style.cssText='max-width:100%;height:auto;display:block;margin:0 auto 10px;background:#fff';b.appendChild(c);await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise}}
else if(n.endsWith('.docx')){await lj(CDN+'mammoth/1.4.2/mammoth.browser.min.js');const r=await mammoth.convertToHtml({arrayBuffer:(await bytesOf(a)).buffer});b.innerHTML='<div class="doc">'+r.value+'</div>'}
else if(/\.xlsx?$/.test(n)){await lj(CDN+'xlsx/0.18.5/xlsx.full.min.js');const w=XLSX.read(await bytesOf(a),{type:'array'});b.innerHTML=w.SheetNames.map(s=>`<h2>${E(s)}</h2><div class="wrap">${XLSX.utils.sheet_to_html(w.Sheets[s])}</div>`).join('')}
else if(n.endsWith('.pptx')){await lj(CDN+'jszip/3.10.1/jszip.min.js');const z=await JSZip.loadAsync(await bytesOf(a)),F=Object.keys(z.files).filter(k=>/^ppt\/slides\/slide\d+\.xml$/.test(k)).sort((x,y)=>x.match(/\d+/)[0]-y.match(/\d+/)[0]);let h='';
for(let k=0;k<F.length;k++){const x=await z.file(F[k]).async('string');h+=`<div class="pn"><b>Slide ${k+1}</b>`+[...x.matchAll(/<a:t>([^<]*)<\/a:t>/g)].map(m=>`<div>${m[1]}</div>`).join('')+'</div>'}
b.innerHTML=h+'<p class="mu">معاينة نصية لشرائح PowerPoint. للحفاظ على التصميم الكامل ارفع الملف بصيغة PDF.</p>'}
else b.innerHTML='<p>لا يمكن عرض هذا النوع هنا. استخدم زر التحميل.</p>';
}catch(e){b.innerHTML='<p>تعذّر فتح الملف داخل الصفحة. جرّب تحميله.</p>'}
trDom()}
function hydrate(){try{document.querySelectorAll('img[data-fk]').forEach(async im=>{if(im.getAttribute('src')||!im.dataset.fk)return;const f=await idbGet(im.dataset.fk);if(f)im.src=URL.createObjectURL(f)});
const m=document.querySelector('.me');if(m&&me&&me.photo&&!m.querySelector('img'))m.insertAdjacentHTML('afterbegin',`<img src="${me.photo}" alt="" style="width:44px;height:44px;border-radius:50%;object-fit:cover;display:block;margin-bottom:6px">`)}catch(e){}}
{const r0=render;render=function(){r0();hydrate()}}
/* ---- الدخول: قفل بعد 5 محاولات، تأكيد البريد، تعطيل الحساب، انتهاء الجلسة ---- */
let lastAct=Date.now();
function login(){const id=v('lu').trim(),u=db.users.find(x=>x.id==id||(x.email&&x.email==id.toLowerCase()));
if(!u)return toast('اسم المستخدم أو كلمة المرور غير صحيحة. تحقق من البيانات وأعد المحاولة.');
if(u.lock)return toast('الحساب مقفل بعد 5 محاولات فاشلة. توجه إلى شؤون الطلاب لفتحه.');
if(u.pw!=h(v('lp'))){u.fails=(u.fails||0)+1;if(u.fails>=5){u.lock=1;logA('قفل حساب',u.id,u.id)}save();return toast(u.lock?'تم قفل الحساب بعد 5 محاولات فاشلة. توجه إلى شؤون الطلاب لفتحه.':'اسم المستخدم أو كلمة المرور غير صحيحة. المحاولة '+u.fails+' من 5.')}
if(u.unc)return toast('لم يتم تأكيد حسابك بعد. افتح رابط التأكيد المرسل إلى بريدك الجامعي.');
if(u.off)return toast('تم تعطيل هذا الحساب. تواصل مع شؤون الطلاب لإعادة تفعيله.');
u.fails=0;me=u;view=u.must?'pw':'home';lastAct=Date.now();logA('تسجيل دخول',u.id,u.id);save();render()}
if(document.addEventListener){['click','keydown','touchstart'].forEach(e=>document.addEventListener(e,()=>{lastAct=Date.now()},true));setInterval(()=>{if(me&&Date.now()-lastAct>18e5){me=null;lg='in';render();toast('انتهت الجلسة بعد 30 دقيقة دون نشاط. سجّل الدخول مرة أخرى.')}},30000)}
function regUI(){const lb=`<button type="button" class="btn gh" onclick="setLang()">${lang=='en'?'العربية':'English'}</button>`;
return`<div class="login"><form class="pn f" onsubmit="regSubmit();return false"><h2>إنشاء حساب طالب</h2><div class="mu">استخدم بريد الكلية الرسمي. سيصلك رابط تأكيد لتفعيل الحساب.</div><input id="rgn" placeholder="الاسم الكامل" required><input id="rge" type="email" placeholder="name@${DOM}" required><input id="rgp1" type="password" placeholder="كلمة المرور (6 أحرف على الأقل)" required><input id="rgp2" type="password" placeholder="تأكيد كلمة المرور" required><select id="rgl">${opt([[1,'المستوى الأول'],[2,'المستوى الثاني'],[3,'المستوى الثالث'],[4,'المستوى الرابع']],1)}</select><select id="rgd">${opt(Object.entries(DEP))}</select><button class="btn">إنشاء الحساب</button><button type="button" class="btn gh" onclick="lg='in';render()">العودة لتسجيل الدخول</button>${lb}</form></div>`}
function regDoneUI(){const M=db.mail.filter(m=>m.to==cx.em&&m.tok);return`<div class="login"><form class="pn f" onsubmit="return false"><h2>تم إنشاء الحساب</h2><div class="mu">أُرسل رابط التأكيد إلى ${E(cx.em)}. لن يعمل الحساب قبل تأكيده.</div><div class="mu">نسخة تجريبية: لا يوجد خادم بريد حقيقي، لذلك تظهر الرسالة في صندوق البريد التجريبي أدناه.</div><div class="pn" style="margin:0"><b>صندوق البريد التجريبي</b>${M.map(m=>`<div class="item"><b>${E(m.s)}</b><div>${E(m.b)}</div><button type="button" class="btn" style="margin-top:6px" onclick="confirmAcct('${m.tok}')">فتح رابط التأكيد</button></div>`).join('')||'-'}</div><button type="button" class="btn gh" onclick="lg='in';render()">العودة لتسجيل الدخول</button></form></div>`}
{const f0=fpUI;fpUI=function(){return lg=='reg'?regUI():lg=='regdone'?regDoneUI():f0()}}
function regSubmit(){const n=v('rgn').trim(),e=v('rge').trim().toLowerCase(),p=v('rgp1'),lv=+v('rgl'),dp=v('rgd');
if(n.length<3)return toast('اكتب اسمك الكامل (3 أحرف على الأقل).');
if(!e.endsWith('@'+DOM))return toast('استخدم بريد الكلية الرسمي المنتهي بـ @'+DOM+'.');
if(db.users.some(u=>em(u)==e))return toast('هذا البريد مسجل بالفعل. سجّل الدخول أو استعد كلمة المرور.');
if(p.length<6)return toast('كلمة المرور يجب ألا تقل عن 6 أحرف');if(p!=v('rgp2'))return toast('كلمة المرور وتأكيدها غير متطابقين');
let id=e.split('@')[0],k=1;while(db.users.some(u=>u.id==id))id=e.split('@')[0]+(++k);
const grp=lv==3?GR.find(g=>gDep(g)==dp)||'C01':lv<3?'L'+lv:'L4'+dp,tok=Math.random().toString(36).slice(2,10);
db.users.push({id,role:'student',name:n,email:e,pw:h(p),lv,dept:dp,grp,unc:tok});
db.mail.unshift({to:e,s:'تأكيد حسابك في نظام تواصل الكلية',b:'مرحبًا '+n+'، افتح رابط التأكيد لتفعيل حسابك.',tok,ts:Date.now()});
logA('تسجيل حساب جديد',id,id);save();cx.em=e;lg='regdone';render()}
function confirmAcct(tok){const u=db.users.find(x=>x.unc==tok);if(!u)return toast('رابط التأكيد غير صالح أو استُخدم من قبل.');delete u.unc;logA('تأكيد البريد',u.id,u.id);save();toast('تم تفعيل حسابك. يمكنك تسجيل الدخول الآن.');lg='in';render()}
/* ---- الملف الشخصي ---- */
function photoData(f){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d'),s=Math.min(im.width,im.height);x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,160,160);res(c.toDataURL('image/jpeg',.8))};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(f)})}
async function saveProf(){const n=v('pnm').trim(),ph=v('pph').trim();if(n.length<3)return toast('اكتب اسمك الكامل (3 أحرف على الأقل).');if(ph&&!/^\+?[0-9 ]{7,15}$/.test(ph))return toast('رقم الهاتف غير صالح. اكتب أرقامًا فقط (7 إلى 15 رقمًا).');
const f=$('#ppf')&&$('#ppf').files[0];if(f){if(!/^image\/(png|jpeg)$/.test(f.type))return toast('الصورة يجب أن تكون PNG أو JPG.');try{me.photo=await photoData(f)}catch(e){return toast('تعذر قراءة الصورة. جرّب صورة أخرى.')}}
me.name=n;me.phone=ph;if(ST[me.id])ST[me.id]=n;save();toast('تم حفظ البيانات');render()}
{const p1=V.pw;V.pw=()=>p1().replace('</h1>','</h1>'+`<form class="pn f" style="max-width:520px" onsubmit="saveProf();return false"><h2>بياناتي الشخصية</h2>${me.photo?`<img src="${me.photo}" alt="" style="width:72px;height:72px;border-radius:50%;object-fit:cover">`:''}<input id="pnm" value="${E(me.name)}" required><input id="pph" value="${E(me.phone||'')}" placeholder="رقم الهاتف" inputmode="tel"><label class="mu">الصورة الشخصية (PNG أو JPG)</label><input type="file" id="ppf" accept="image/png,image/jpeg"><button class="btn">حفظ البيانات</button></form>`)}
/* ---- الإعلانات: أولوية، انتهاء، مرفقات، قراءة، تعديل، أرشفة، أسبوع، تحذير فترة التدريس ---- */
function canSee(a){if(!a.aud||a.aud=='all'||me.role!='student')return true;const k=a.aud.slice(2);return a.aud[0]=='g'?me.grp==k:a.aud[0]=='d'?me.dept==k:a.aud[0]=='l'?me.lv==k:myC().includes(k)}
const expd=a=>a.exp&&a.exp<todayS(),mineA=a=>me.role=='admin'||a.by==me.name;
function vis(a){return canSee(a)&&!a.arch&&!expd(a)}
function weekOf(ts){const T=db.term||TERM,w=Math.floor((ts-dS(T.f))/6048e5)+1;return w>=1&&ts<=dS(T.t)+864e5?w:0}
function offTeach(t){t=t||todayS();const T=db.term||TERM;if(t<T.f||t>T.t)return true;return db.cal.some(e=>(e.ty=='holiday'||e.ty=='final')&&t>=e.f&&t<=e.to)}
function annItem(a){const w=/^[cg]:/.test(a.aud||'')?weekOf(a.ts):0,own=mineA(a),un=!own&&!(me.ar||{})[a.ts];
return`<div class="item ${a.urgent?'urg':''}" style="${un?'background:var(--as);border-radius:10px;padding:10px':''}">${a.urgent?'<span class="tag" style="background:#FBE3E3;color:var(--er)">عاجل</span> ':''}${w?`<span class="tag">الأسبوع ${w}</span> `:''}${a.arch?'<span class="tag">مؤرشف</span> ':''}${expd(a)?'<span class="tag">منتهي</span> ':''}<b>${E(a.t)}</b>${a.lt||a.lh?`<div class="mu">${a.lt?'📅 '+fdt(a.lt):''} ${a.lh?'🏛 '+E(a.lh):''}</div>`:''}<p style="margin:2px 0">${E(a.b)}</p>${ft(a.a)}<div class="mu">${E(a.by)} - ${fd(a.ts)} - ${E(audL(a))}${a.exp?' - ينتهي '+a.exp:''}</div><div class="row" style="margin:6px 0 0">${un?`<button class="btn gh" onclick="markRead(${a.ts})">تمت القراءة</button>`:''}${own?`<button class="btn gh" onclick="cx.ea=${a.ts};render()">تعديل</button><button class="btn gh" onclick="archAnn(${a.ts})">${a.arch?'استعادة':'أرشفة'}</button><button class="btn rd" onclick="delA(${a.ts},this)">حذف</button>`:''}</div></div>`}
V.ann=function(){const cs=me.role=='admin'?[...new Set(ALL.map(e=>e.c))]:myC(),A=cs.map(c=>['c:'+c,'طلاب '+cn(c)]),O=me.role=='admin'?[['all','للجميع'],...Object.entries(DEP).map(([k,n])=>['d:'+k,'طلاب قسم '+n]),...[1,2,3,4].map(l=>['l:'+l,'طلاب المستوى '+l]),...VG.map(g=>['g:'+g,gName(g)]),...A]:A;
const ea=cx.ea&&db.ann.find(a=>a.ts==cx.ea),f=ea||{},live=db.ann.filter(vis),old=db.ann.filter(a=>canSee(a)&&!vis(a)&&mineA(a));
return`<h1>Announcements &amp; Files</h1><div class="g g2"><div class="pn">${live.map(annItem).join('')||'<p class="mu">لا توجد إعلانات حاليًا.</p>'}${old.length?`<h2 style="margin-top:14px">إعلانات مؤرشفة أو منتهية</h2>${old.map(annItem).join('')}`:''}</div>${me.role=='student'?'':`<form class="pn f" onsubmit="${ea?'saveAnn()':'addAnn()'};return false"><h2>${ea?'تعديل الإعلان':'نشر إعلان أو إرسال ملف'}</h2><input id="nt" placeholder="العنوان" value="${E(f.t||'')}" required><textarea id="nb" rows="3" placeholder="نص الإعلان (اختياري)">${E(f.b||'')}</textarea><select id="na">${opt(O.map(o=>[o[0],'إلى: '+o[1]]),f.aud)}</select><div class="row"><label>تاريخ انتهاء الإعلان <input type="date" id="nx" value="${f.exp||''}"></label></div><div class="row"><label>موعد المحاضرة <input type="datetime-local" id="nl" value="${f.lt||''}"></label><label>قاعة المحاضرة <select id="nh">${opt([['','-'],...ROOMS.map(r=>[r,r])],f.lh||'')}</select></label></div>${fi('nf')}${ea&&arr(ea.a).length?`<div class="mu">عدد المرفقات الحالية: ${arr(ea.a).length}</div>`:''}<label><input type="checkbox" id="nu" ${f.urgent?'checked':''}> أولوية: عاجل</label><div class="row"><button class="btn">${ea?'حفظ التعديلات':'نشر'}</button>${ea?'<button type="button" class="btn gh" onclick="cx.ea=null;render()">إلغاء</button>':''}</div></form>`}</div>`};
let warnAud='';
async function addAnn(){const aud=v('na');if(!aud)return toast('اختر الجمهور المستهدف');
if(/^[cg]:/.test(aud)&&offTeach()&&warnAud!=aud){warnAud=aud;return toast('تنبيه: اليوم خارج فترة التدريس (قبل بداية الفصل أو بعد نهايته أو في إجازة أو فترة امتحانات). اضغط «نشر» مرة أخرى للتأكيد.')}
warnAud='';const f=await rd('nf');if(f===false)return;db.ann.unshift({t:v('nt'),b:v('nb'),a:f,aud,urgent:$('#nu').checked,exp:v('nx'),lt:v('nl'),lh:v('nh'),by:me.name,ts:Date.now()});save();toast('تم النشر');render()}
async function saveAnn(){const a=db.ann.find(x=>x.ts==cx.ea);if(!a)return;const f=await rd('nf');if(f===false)return;const all=arr(a.a).concat(f||[]);if(all.length>5)return toast('يمكن إرفاق 5 ملفات كحد أقصى. احذف الإعلان وأعد نشره بملفات أقل.');
Object.assign(a,{t:v('nt'),b:v('nb'),aud:v('na')||a.aud,urgent:$('#nu').checked,exp:v('nx'),lt:v('nl'),lh:v('nh'),a:all,edited:Date.now()});cx.ea=null;save();toast('تم حفظ التعديلات');render()}
function archAnn(ts){const a=db.ann.find(x=>x.ts==ts);a.arch=!a.arch;save();toast(a.arch?'تمت أرشفة الإعلان':'تمت استعادة الإعلان');render()}
function markRead(ts){me.ar=me.ar||{};me.ar[ts]=1;save();render()}
/* ---- الإشعارات ---- */
function notifs(){const L=[];db.ann.filter(a=>vis(a)&&a.by!=me.name).forEach(a=>L.push({k:'a'+a.ts,ts:a.ts,t:(a.urgent?'إعلان عاجل: ':'إعلان جديد: ')+a.t,go:['ann']}));
db.msgs.filter(m=>m.t==me.id).forEach(m=>L.push({k:'m'+m.ts,ts:m.ts,t:'رسالة جديدة من '+nm(m.f)+': '+(m.x?m.x.slice(0,60):'مرفقات'),go:['msg',{p:m.f}]}));return L.sort((a,b)=>b.ts-a.ts)}
const nRead=n=>(me.nr||{})[n.k]||(n.k[0]=='a'&&(me.ar||{})[n.k.slice(1)]);
V.notif=function(){const L=notifs(),un=L.filter(n=>!nRead(n)).length;return`<h1>الإشعارات</h1><div class="row"><span class="mu">${un} غير مقروء</span><button class="btn gh" onclick="nAll()">تعليم الكل كمقروء</button></div><div class="pn">${L.map((n,i)=>`<div class="item" style="cursor:pointer;${nRead(n)?'':'font-weight:700'}" onclick="nOpen(${i})">${nRead(n)?'':'🔵 '}${E(n.t)}<div class="mu">${fdt(n.ts)}</div></div>`).join('')||'<p class="mu">لا توجد إشعارات.</p>'}</div>`};
function nOpen(i){const n=notifs()[i];if(!n)return;me.nr=me.nr||{};me.nr[n.k]=1;save();go(n.go[0],n.go[1])}
function nAll(){me.nr=me.nr||{};notifs().forEach(n=>me.nr[n.k]=1);save();render()}
/* ---- الرسائل: سجل مرتب، قراءة، مرفقات متعددة ---- */
function contactsOf(){const sd=k=>db.users.find(u=>u.id==k),ad=db.users.filter(u=>u.role=='admin'&&u.id!=me.id);return(me.role=='admin'?db.users.filter(u=>u.id!=me.id):me.role=='student'?[...new Set(mine().flatMap(e=>e.st))].map(sd).filter(Boolean).concat(ad):[...new Set(myC().flatMap(studs).map(s=>s.id))].map(sd).filter(Boolean).concat(ad)).filter(u=>!u.off)}
V.msg=function(){const C=contactsOf().slice(0,150),p=cx.p||(C[0]||{}).id,T=db.msgs.filter(m=>(m.f==me.id&&m.t==p)||(m.t==me.id&&m.f==p)).sort((a,b)=>a.ts-b.ts);let ch=0;T.forEach(m=>{if(m.t==me.id&&!m.rd){m.rd=1;ch=1}});if(ch)save();
const un=u=>db.msgs.filter(m=>m.f==u.id&&m.t==me.id&&!m.rd).length;
return`<h1>الرسائل</h1><div class="pn chat"><div class="cl"><input placeholder="بحث" style="width:100%;border-radius:0" oninput="fq('.cl button',this.value)">${C.map(u=>`<button class="${u.id==p?'on':''}" onclick="go('msg',{p:'${u.id}'})">${E(u.name)}${un(u)?` <span class="bd">${un(u)}</span>`:''}</button>`).join('')||'<p class="mu" style="padding:12px">لا توجد جهات اتصال.</p>'}</div><div class="cv"><div class="ms" id="ms">${T.map(m=>`<div class="m ${m.f==me.id?'me2':''}">${E(m.x)}${ft(m.a)}<div style="font-size:11px;opacity:.75">${fdt(m.ts)}${m.f==me.id?(m.rd?' ✓✓':' ✓'):''}</div></div>`).join('')||'<p class="mu">ابدأ المحادثة.</p>'}</div><form class="sd" style="flex-wrap:wrap" onsubmit="send('${p}');return false"><input id="mx" placeholder="اكتب رسالتك" autocomplete="off"><input type="file" id="mf" multiple style="max-width:170px" accept=".pdf,.docx,.pptx,.xlsx,.png,.jpg,.jpeg,.zip"><button class="btn">إرسال</button></form></div></div>`};
/* ---- البحث ---- */
function srHTML(q){q=(q||'').trim().toLowerCase();if(q.length<2)return'<p class="mu">اكتب حرفين على الأقل للبحث.</p>';
const A=db.ann.filter(a=>vis(a)&&((a.t||'')+' '+(a.b||'')).toLowerCase().includes(q)),M=db.msgs.filter(m=>(m.f==me.id||m.t==me.id)&&(m.x||'').toLowerCase().includes(q)),U=contactsOf().filter(u=>(u.name+' '+u.id).toLowerCase().includes(q));
return`<div class="pn"><h2>الإعلانات (${A.length})</h2>${A.map(annItem).join('')||'-'}</div><div class="pn"><h2>المحادثات (${M.length})</h2>${M.map(m=>{const p=m.f==me.id?m.t:m.f;return`<div class="item" style="cursor:pointer" onclick="go('msg',{p:'${p}'})"><b>${E(nm(p))}</b><div>${E(m.x)}</div><div class="mu">${fdt(m.ts)}</div></div>`}).join('')||'-'}</div><div class="pn"><h2>المستخدمون (${U.length})</h2>${U.map(u=>`<div class="item" style="cursor:pointer" onclick="go('msg',{p:'${u.id}'})">${E(u.name)} <span class="mu">${E(u.id)}</span></div>`).join('')||'-'}</div>`}
V.search=function(){return`<h1>بحث</h1><input class="search" style="max-width:520px;width:100%" id="sq" placeholder="ابحث في الإعلانات والمحادثات والمستخدمين" value="${E(cx.q||'')}" oninput="doSearch(this.value)"><div id="sr" style="margin-top:14px">${srHTML(cx.q)}</div>`};
function doSearch(q){cx.q=q;$('#sr').innerHTML=srHTML(q);trDom()}
/* ---- التقويم الأكاديمي ---- */
const TYL={midterm:'امتحانات منتصف الفصل',final:'امتحانات نهائية',holiday:'إجازة',other:'حدث'};
V.cal=function(){const T=db.term||TERM,t=todayS(),ad=me.role=='admin',w=weekOf(Date.now()),E2=[{id:0,ty:'start',n:'بداية الفصل الدراسي',f:T.f,to:T.f},{id:-1,ty:'end',n:'نهاية الفصل الدراسي',f:T.t,to:T.t}].concat(db.cal).sort((a,b)=>a.f>b.f?1:-1);
return`<h1>التقويم الأكاديمي</h1><div class="pn"><b>${E(T.n)}</b> <span class="mu">${T.f} → ${T.t}</span>${w?`<div class="mu">نحن الآن في الأسبوع ${w} من الفصل.</div>`:`<div class="mu">اليوم خارج فترة الفصل الدراسي.</div>`}</div><div class="${ad?'g g2':''}"><div class="pn wrap"><table class="tbl l"><tr><th>الحدث</th><th>النوع</th><th>من</th><th>إلى</th>${ad?'<th></th>':''}</tr>${E2.map((e,i)=>{const cur=t>=e.f&&t<=e.to,ed=ad&&e.id>0,k=db.cal.findIndex(x=>x.id==e.id);return`<tr style="${cur?'background:var(--as)':''}"><td>${ed?`<input id="cn${k}x" value="${E(e.n)}">`:E(e.n)}</td><td>${E(TYL[e.ty]||(e.ty=='start'?'بداية':'نهاية'))}</td><td>${ed?`<input type="date" id="cf${k}x" value="${e.f}">`:e.f}</td><td>${ed?`<input type="date" id="ct${k}x" value="${e.to}">`:e.to}</td>${ad?`<td>${ed?`<button class="btn" onclick="saveCal(${k})">حفظ</button> <button class="btn rd" onclick="delCal(${k},this)">حذف</button>`:'<span class="mu">من إعدادات التسجيل</span>'}</td>`:''}</tr>`}).join('')}</table></div>${ad?`<form class="pn f" onsubmit="addCal();return false"><h2>إضافة حدث</h2><select id="ay">${opt(Object.entries(TYL))}</select><input id="an" placeholder="اسم الحدث" required><label class="mu">من <input type="date" id="af" required></label><label class="mu">إلى <input type="date" id="at2" required></label><button class="btn">إضافة</button></form>`:''}</div>`};
function addCal(){const f=v('af'),t=v('at2');if(t<f)return toast('تاريخ النهاية يجب أن يكون بعد تاريخ البداية.');db.cal.push({id:Date.now(),ty:v('ay'),n:v('an').trim(),f,to:t});save();toast('تمت إضافة الحدث');render()}
function saveCal(k){const e=db.cal[k],f=v('cf'+k+'x'),t=v('ct'+k+'x');if(t<f)return toast('تاريخ النهاية يجب أن يكون بعد تاريخ البداية.');e.n=v('cn'+k+'x').trim()||e.n;e.f=f;e.to=t;save();toast('تم الحفظ');render()}
function delCal(k,b){two(b,()=>{db.cal.splice(k,1);save();toast('تم الحذف');render()})}
/* ---- الأقسام والبرامج ---- */
function setDep(k,n){if(!n.trim())return;DEP[k]=n.trim();save();toast('تم الحفظ');render()}
function addDep(){const k=v('dk').trim().toUpperCase(),n=v('dn').trim();if(!k||!n)return;if(DEP[k])return toast('كود القسم مستخدم بالفعل.');DEP[k]=n;save();toast('تمت الإضافة');render()}
function delDep(k,b){if(['CS','AI','IS','NT'].includes(k)||db.users.some(u=>u.dept==k)||Object.values(db.cdep).includes(k)||db.progs.some(p=>p.d==k))return toast('لا يمكن حذف قسم أساسي أو قسم مرتبط بمستخدمين أو مواد أو برامج.');two(b,()=>{delete DEP[k];save();toast('تم الحذف');render()})}
function addProg(){const n=v('pgn').trim();if(!n)return;db.progs.push({id:Date.now(),n,d:v('pgd')});save();toast('تمت الإضافة');render()}
function saveProg(i){db.progs[i].n=v('pn'+i)||db.progs[i].n;db.progs[i].d=v('pd'+i);save();toast('تم الحفظ');render()}
function delProg(i,b){if(db.users.some(u=>u.prog==db.progs[i].id))return toast('لا يمكن حذف برنامج مرتبط بمستخدمين.');two(b,()=>{db.progs.splice(i,1);save();toast('تم الحذف');render()})}
function setUDep(id,d){const u=db.users.find(x=>x.id==id);u.dept=d;if(u.role=='student'&&d){if(u.lv==3&&gDep(u.grp)!=d)u.grp=GR.find(g=>gDep(g)==d)||u.grp;else if(u.lv==4)u.grp='L4'+d}save();toast('تم الحفظ');render()}
function setUProg(id,p){db.users.find(x=>x.id==id).prog=+p||0;save();toast('تم الحفظ')}
function setCDep(c,d){if(d)db.cdep[c]=d;else delete db.cdep[c];save();toast('تم الحفظ')}
V.depts=function(){const K=Object.keys(DEP),cnt=(k,r)=>db.users.filter(u=>u.role==r&&u.dept==k).length,dO=[['','-'],...Object.entries(DEP)],U=db.users.filter(u=>u.role!='admin');
return`<h1>الأقسام والبرامج</h1><div class="g g2"><div class="pn wrap"><h2>الأقسام</h2><table class="tbl l"><tr><th>الكود</th><th>اسم القسم</th><th>طلاب</th><th>هيئة تدريس</th><th>مواد</th><th></th></tr>${K.map(k=>`<tr><td>${E(k)}</td><td><input value="${E(DEP[k])}" onchange="setDep('${k}',this.value)"></td><td>${cnt(k,'student')}</td><td>${cnt(k,'doctor')}</td><td>${Object.values(db.cdep).filter(x=>x==k).length}</td><td><button class="btn rd" onclick="delDep('${k}',this)">حذف</button></td></tr>`).join('')}</table><form class="row" style="margin-top:10px" onsubmit="addDep();return false"><input id="dk" placeholder="كود القسم (مثل SE)" size="10" required><input id="dn" placeholder="اسم القسم" required><button class="btn">إضافة قسم</button></form></div>
<div class="pn wrap"><h2>البرامج</h2><table class="tbl l"><tr><th>اسم البرنامج</th><th>القسم</th><th></th></tr>${db.progs.map((p,i)=>`<tr><td><input id="pn${i}" value="${E(p.n)}"></td><td><select id="pd${i}">${opt(Object.entries(DEP),p.d)}</select></td><td><button class="btn" onclick="saveProg(${i})">حفظ</button> <button class="btn rd" onclick="delProg(${i},this)">حذف</button></td></tr>`).join('')}</table><form class="row" style="margin-top:10px" onsubmit="addProg();return false"><input id="pgn" placeholder="اسم البرنامج" required><select id="pgd">${opt(Object.entries(DEP))}</select><button class="btn">إضافة برنامج</button></form></div></div>
<div class="pn wrap"><h2>تعيين المستخدمين للأقسام والبرامج</h2><input placeholder="بحث بالاسم أو الكود" oninput="fq('.rwu',this.value)" style="margin-bottom:8px"><table class="tbl l"><tr><th>الاسم</th><th>الكود</th><th>الدور</th><th>القسم</th><th>البرنامج</th></tr>${U.map(u=>`<tr class="rwu"><td>${E(u.name)}</td><td>${E(u.id)}</td><td>${{doctor:'هيئة تدريس',student:'طالب'}[u.role]}</td><td><select onchange="setUDep('${u.id}',this.value)">${opt(dO,u.dept||'')}</select></td><td><select onchange="setUProg('${u.id}',this.value)">${opt([[0,'-'],...db.progs.filter(p=>!u.dept||p.d==u.dept).map(p=>[p.id,p.n])],u.prog||0)}</select></td></tr>`).join('')}</table></div>
<div class="pn wrap"><h2>تعيين المواد للأقسام</h2><input placeholder="بحث بالكود أو الاسم" oninput="fq('.rwc',this.value)" style="margin-bottom:8px"><table class="tbl l"><tr><th>الكود</th><th>المادة</th><th>القسم</th></tr>${CA().map(c=>`<tr class="rwc"><td>${c}</td><td>${E(CO[c][0])}</td><td><select onchange="setCDep('${c}',this.value)">${opt(dO,db.cdep[c]||'')}</select></td></tr>`).join('')}</table></div>`};
function cDeps(c){if(db.cdep[c])return new Set([db.cdep[c]]);const e=ALL.filter(x=>x.c==c);if(e.length)return new Set(e.flatMap(x=>x.g).map(g=>g[0]=='C'?gDep(g):g.startsWith('L4')?g.slice(2):'*'));const p=c.slice(0,2);return new Set([{AI:'AI',NT:'NT',IS:'IS',CS:'CS'}[p]||'*'])}
function elig(c,u){if(db.arch[c])return false;if(db.open&&!db.open.includes(c))return false;const l=+c[3];if(l&&l>Math.min(4,u.lv+1))return false;const d=cDeps(c);return !d.size||d.has('*')||d.has(u.dept)}
function archC(i){const c=CA()[i];if(db.arch[c])delete db.arch[c];else db.arch[c]=1;save();toast(db.arch[c]?'تمت أرشفة المادة':'تمت استعادة المادة');render()}
/* ---- سجل النشاط والتقرير الشهري ---- */
function logRows(q){q=(q||'').toLowerCase();return db.log.filter(e=>!q||(e.a+' '+e.by+' '+e.d).toLowerCase().includes(q)).slice(0,300).map(e=>`<tr><td>${fdt(e.ts)}</td><td>${E(e.by)}</td><td>${E(e.a)}</td><td>${E(e.d)}</td></tr>`).join('')||'<tr><td colspan="4" class="mu">لا توجد سجلات.</td></tr>'}
V.log=function(){return`<h1>سجل النشاط</h1><div class="row"><input placeholder="بحث في السجل" value="${E(cx.lq||'')}" oninput="cx.lq=this.value;$('#lgb').innerHTML=logRows(this.value);trDom()"></div><div class="pn wrap"><table class="tbl l"><tr><th>الوقت</th><th>المستخدم</th><th>الإجراء</th><th>التفاصيل</th></tr><tbody id="lgb">${logRows(cx.lq)}</tbody></table></div><p class="mu">يُعرض آخر 300 سجل: تسجيل الدخول، والإعلانات، والحسابات والأدوار، والأقسام والبرامج، والمواد والتسجيل، والتقويم الأكاديمي.</p>`};
V.report=function(){const m=cx.m||todayS().slice(0,7),[y,mo]=m.split('-').map(Number),a=new Date(y,mo-1,1).getTime(),b=new Date(y,mo,1).getTime(),inM=t=>t>=a&&t<b;
const act=new Set(db.log.filter(e=>e.a=='تسجيل دخول'&&inM(e.ts)).map(e=>e.by)),an=db.ann.filter(x=>inM(x.ts)),ms=db.msgs.filter(x=>inM(x.ts)),wk=i=>x=>Math.floor((new Date(x.ts).getDate()-1)/7)==i,by={};an.forEach(x=>by[x.by]=(by[x.by]||0)+1);
return`<h1>التقرير الشهري</h1><div class="row"><input type="month" value="${m}" onchange="go('report',{m:this.value})"></div><div class="g g4"><div class="pn st"><b>${act.size}</b><span>مستخدمون نشطون</span></div><div class="pn st"><b>${an.length}</b><span>إعلانات منشورة</span></div><div class="pn st"><b>${ms.length}</b><span>رسائل مرسلة</span></div></div><div class="g g2"><div class="pn wrap"><h2>التوزيع الأسبوعي</h2><table class="tbl l"><tr><th>الأسبوع</th><th>إعلانات</th><th>رسائل</th></tr>${[0,1,2,3,4].map(i=>`<tr><td>${i+1}</td><td>${an.filter(wk(i)).length}</td><td>${ms.filter(wk(i)).length}</td></tr>`).join('')}</table></div><div class="pn wrap"><h2>أكثر الناشرين</h2><table class="tbl l"><tr><th>الاسم</th><th>إعلانات</th></tr>${Object.entries(by).sort((x,y)=>y[1]-x[1]).slice(0,5).map(([k,n])=>`<tr><td>${E(k)}</td><td>${n}</td></tr>`).join('')||'<tr><td colspan="2" class="mu">-</td></tr>'}</table></div></div><p class="mu">المستخدم النشط هو من سجّل الدخول خلال الشهر.</p>`};
/* ---- عن المشروع ---- */
V.about=function(){return`<h1>عن المشروع</h1><div class="pn"><h2>College Communication System</h2><p>نظام التواصل الجامعي (CCS) تطبيق ويب مركزي يحل محل مجموعات التواصل الاجتماعي المتفرقة، ويجمع الإعلانات والرسائل وتحديثات المقررات في قناة رسمية واحدة للطلاب وأعضاء هيئة التدريس وإدارة الكلية.</p><p>كل طالب يصله ما يخص مقرراته ومؤسسته فقط، وكل دكتور يصل إلى جمهوره خلال دقائق، ويرى الطالب درجاته، وتدير الإدارة النظام من لوحة واحدة دون تدخل تقني.</p></div><div class="g g3"><div class="pn"><h2>الطالب</h2><p class="mu">يسجل ببريد الكلية، ويرى إعلانات مقرراته ويعلّمها كمقروءة، ويرى درجاته، ويستقبل الإشعارات، ويبحث، ويراسل الدكاترة.</p></div><div class="pn"><h2>الدكتور</h2><p class="mu">ينشر الإعلانات ويعدّلها ويؤرشفها (مع موعد وقاعة المحاضرة)، ويرى طلاب مقرراته، ويرصد الدرجات ويرد على الطلاب.</p></div><div class="pn"><h2>الإدارة</h2><p class="mu">تدير الحسابات والمقررات والتسجيل والأقسام والبرامج والتقويم الأكاديمي، وتنشر للأقسام أو للكلية، وتقرأ سجل النشاط والتقرير الشهري.</p></div></div><div class="pn"><h2>فريق العمل</h2><div class="g g3"><div>Abdelrahman Ashraf<div class="mu">24007326</div></div><div>Mohamed Ahmed<div class="mu">24004367</div></div><div>Mohamed Hussein<div class="mu">24003915</div></div><div>Mohamed Khalil<div class="mu">24000857</div></div><div>Mohannad Ahmed<div class="mu">24004922</div></div></div><p class="mu" style="margin-top:10px">القسم: Network Technology - إشراف: Dr. Walaa Abdelaal - الدعم العملي: T.A. Nada Hamdy</p></div>`};
/* ---- ضبط الحسابات: قفل، تعطيل، دور ---- */
const acts=u=>`${u.lock?`<span class="tag" style="background:#FBE3E3;color:var(--er)">مقفل</span> <button class="btn" onclick="unlockU('${u.id}')">فتح القفل</button> `:''}${u.unc?'<span class="tag" style="background:#FFF1D1;color:#8A5B00">غير مؤكد</span> ':''}${u.off?'<span class="tag">معطّل</span> ':''}${u.id!=me.id?`<button class="btn gh" onclick="toggleOff('${u.id}')">${u.off?'إعادة التفعيل':'تعطيل'}</button> `:''}`;
function unlockU(id){const u=db.users.find(x=>x.id==id);u.lock=0;u.fails=0;save();toast('تم فتح الحساب');render()}
function toggleOff(id){const u=db.users.find(x=>x.id==id);u.off=!u.off;save();toast(u.off?'تم تعطيل الحساب':'تمت إعادة تفعيل الحساب');render()}
function setRole(){const u=db.users.find(x=>x.id==cx.eu),r=v('erl');if(!u||r==u.role)return;if(u.id==me.id)return toast('لا يمكنك تغيير دورك بنفسك.');u.role=r;if(r=='student'){u.lv=u.lv||1;u.dept=u.dept||'CS';u.grp=u.grp||'L1'}else{delete u.cs;delete u.rq}save();toast('تم تغيير الدور');render()}
{const ep=editPanel;editPanel=function(){const u=cx.eu&&db.users.find(x=>x.id==cx.eu),x=ep();return u?x+`<div class="pn row"><b>تغيير الدور</b><select id="erl">${opt([['student','طالب'],['doctor','عضو هيئة تدريس'],['admin','إدارة / شؤون الطلاب']],u.role)}</select><button class="btn" onclick="setRole()">تغيير</button></div>`:x}}
/* ---- التنقل وشارات الإشعارات ---- */
{const hi=NAV.findIndex(n=>n[0]=='home');NAV.splice(hi+1,0,['notif','الإشعارات','ads'],['search','بحث','ads']);NAV.splice(NAV.length-1,0,['cal','التقويم الأكاديمي','ads'],['depts','الأقسام والبرامج','a'],['log','سجل النشاط','a'],['report','التقرير الشهري','a'],['about','عن المشروع','ads'])}
/* ---- تسجيل الأنشطة ---- */
const W=(f,t,d,tw)=>function(...a){const c=a.some(x=>x&&x.dataset&&x.dataset.s);let dd='';try{dd=d?d(...a):a.filter(x=>typeof x!='object').join(' ')}catch(e){}const r=f.apply(this,a),L=()=>{if(!tw||c)logA(t,dd)};return r&&r.then?r.then(x=>{L();return x}):(L(),r)};
addAnn=W(addAnn,'نشر إعلان',()=>v('nt'));saveAnn=W(saveAnn,'تعديل إعلان',()=>v('nt'));archAnn=W(archAnn,'أرشفة أو استعادة إعلان');delA=W(delA,'حذف إعلان',null,1);
addUser=W(addUser,'إنشاء حساب',()=>v('ui'));bulk=W(bulk,'إضافة طلاب دفعة واحدة',()=>'');saveU=W(saveU,'تعديل حساب',()=>cx.eu);delU=W(delU,'حذف حساب',null,1);setPw=W(setPw,'تعيين كلمة مرور',()=>v('sp'));setRole=W(setRole,'تغيير دور',()=>cx.eu+' → '+v('erl'));toggleOff=W(toggleOff,'تعطيل أو تفعيل حساب');unlockU=W(unlockU,'فتح قفل حساب');
saveEnr=W(saveEnr,'تعديل مواد طالب',()=>cx.eu);resetEnr=W(resetEnr,'إعادة مواد الطالب لمواد مجموعته',()=>cx.eu);rqOne=W(rqOne,'اعتماد أو رفض طلب تسجيل');rqStu=W(rqStu,'اعتماد أو رفض طلبات طالب');rqAll=W(rqAll,'اعتماد كل طلبات التسجيل');
saveC=W(saveC,'تعديل مادة',i=>CA()[i]);addC=W(addC,'إضافة مادة',()=>v('ncc'));delC=W(delC,'حذف مادة',i=>CA()[i],1);archC=W(archC,'أرشفة أو استعادة مادة',i=>CA()[i]);
saveE=W(saveE,'تعديل حصة في الجدول',i=>'#'+i);addE=W(addE,'إضافة حصة في الجدول',()=>v('ecN'));delE=W(delE,'حذف حصة من الجدول',i=>'#'+i,1);
saveReg=W(saveReg,'تعديل إعدادات التسجيل والفصل');asgC=W(asgC,'إسناد مادة لعضو هيئة تدريس');unas=W(unas,'إلغاء إسناد مادة',null,1);saveDrC=W(saveDrC,'تعديل مواد عضو هيئة تدريس',()=>cx.eu);saveFN=W(saveFN,'تعديل اسم عضو هيئة تدريس');setRank=W(setRank,'تغيير الدرجة الوظيفية');
pubRes=W(pubRes,'نشر النتائج');addEx=W(addEx,'إضافة امتحان',()=>v('ec'));saveX=W(saveX,'تعديل امتحان');apprX=W(apprX,'اعتماد امتحان');delX=W(delX,'حذف امتحان',null,1);addRes=W(addRes,'إضافة نتيجة لطالب',()=>cx.eu+' '+v('rc'));setRes=W(setRes,'تعديل نتيجة طالب',(c,l)=>cx.eu+' '+c+' '+l);delRes=W(delRes,'حذف نتيجة طالب',c=>cx.eu+' '+c,1);lowerPass=W(lowerPass,'تسجيل مواد المستويات الأدنى كناجح',()=>cx.eu);
addCal=W(addCal,'إضافة حدث للتقويم',()=>v('an'));saveCal=W(saveCal,'تعديل حدث في التقويم');delCal=W(delCal,'حذف حدث من التقويم',null,1);
addDep=W(addDep,'إضافة قسم',()=>v('dk'));setDep=W(setDep,'تعديل اسم قسم');delDep=W(delDep,'حذف قسم',null,1);addProg=W(addProg,'إضافة برنامج',()=>v('pgn'));saveProg=W(saveProg,'تعديل برنامج');delProg=W(delProg,'حذف برنامج',null,1);setUDep=W(setUDep,'تعيين مستخدم لقسم');setUProg=W(setUProg,'تعيين مستخدم لبرنامج');setCDep=W(setCDep,'تعيين مادة لقسم');
rsT=W(rsT,'إعادة تعيين بريد وكلمة مرور (طلب)');rsU=W(rsU,'إعادة تعيين بريد وكلمة مرور',()=>v('ru'));chPw=W(chPw,'تغيير كلمة المرور',()=>me.id);saveProf=W(saveProf,'تعديل الملف الشخصي',()=>me.id);

/* ===== v11: ترجمة النصوص الجديدة ===== */
function trs(s){const t=s.trim();if(EX[t]!==undefined)return s.replace(t,EX[t]);RX.forEach(([r,x])=>s=s.replace(r,x));for(const [a,b] of DS)if(s.includes(a))s=s.split(a).join(b);return s.replace(/،/g,',')}
RX.unshift([/الأسبوع (\d+)/,'Week $1']);RX.unshift([/الطلاب \((\d+)\)/,'Students ($1)'],[/نحن الآن في الأسبوع (\d+) من الفصل\./,'We are now in week $1 of the semester.'],[/المحاولة (\d+) من 5/,'Attempt $1 of 5']);
['الحدث|Event','من|From','إلى|To','بداية|Start','نهاية|End','إجازة|Holiday','حدث|Event','أرشفة|Archive','استعادة|Restore','مقفل|Locked','فتح القفل|Unlock','غير مؤكد|Unconfirmed','معطّل|Deactivated','تعطيل|Deactivate','إعادة التفعيل|Reactivate','تغيير|Change','الفصل|Semester','الأقسام|Departments','البرامج|Programs','القسم|Department','البرنامج|Program','المستخدم|User','الإجراء|Action','التفاصيل|Details','الأسبوع|Week','رسائل|Messages','الإدارة|Administration','مؤرشف|Archived','منتهي|Expired','تأكيد كلمة المرور|Confirm password','تمت القراءة|Mark as read','تعديل|Edit'].forEach(l=>{const a=l.split('|');EX[a[0]]=a[1]});
`الإشعارات|Notifications
غير مقروء|unread
تعليم الكل كمقروء|Mark all as read
إعلان جديد: |New announcement: 
إعلان عاجل: |Urgent announcement: 
رسالة جديدة من |New message from 
مرفقات|attachments
لا توجد إشعارات.|No notifications.
اكتب حرفين على الأقل للبحث.|Type at least two characters to search.
ابحث في الإعلانات والمحادثات والمستخدمين|Search announcements, conversations and users
الإعلانات|Announcements
المحادثات|Conversations
المستخدمون|Users
إرفاق حتى 5 ملفات (PDF / DOCX / PPTX / XLSX / PNG / JPG / ZIP) - كل ملف حتى 25 ميجا|Attach up to 5 files (PDF / DOCX / PPTX / XLSX / PNG / JPG / ZIP) - up to 25 MB each
للجميع|Everyone
مؤرشف|Archived
تاريخ انتهاء الإعلان|Announcement expiry date
موعد المحاضرة|Lecture time
قاعة المحاضرة|Lecture hall
أولوية: عاجل|Priority: urgent
إعلانات مؤرشفة أو منتهية|Archived or expired announcements
لا توجد إعلانات حاليًا.|No announcements right now.
عدد المرفقات الحالية: |Current attachments: 
 - ينتهي | - expires 
تعديل الإعلان|Edit announcement
تم حفظ التعديلات|Changes saved
تمت أرشفة الإعلان|Announcement archived
تمت استعادة الإعلان|Announcement restored
تنبيه: اليوم خارج فترة التدريس (قبل بداية الفصل أو بعد نهايته أو في إجازة أو فترة امتحانات). اضغط «نشر» مرة أخرى للتأكيد.|Notice: today is outside the teaching period (before the semester starts, after it ends, on a holiday or in exams). Press "Post" again to confirm.
التقويم الأكاديمي|Academic Calendar
اليوم خارج فترة الفصل الدراسي.|Today is outside the semester.
بداية الفصل الدراسي|Semester start
نهاية الفصل الدراسي|Semester end
امتحانات منتصف الفصل|Midterm exams
امتحانات نهائية|Final exams
الامتحانات النهائية|Final exams
عيد القوات المسلحة|Armed Forces Day
عيد الميلاد المجيد|Coptic Christmas
من إعدادات التسجيل|From Registration Settings
إضافة حدث|Add event
اسم الحدث|Event name
تاريخ النهاية يجب أن يكون بعد تاريخ البداية.|The end date must be after the start date.
تمت إضافة الحدث|Event added
عن المشروع|About the project
نظام التواصل الجامعي (CCS) تطبيق ويب مركزي يحل محل مجموعات التواصل الاجتماعي المتفرقة، ويجمع الإعلانات والرسائل وتحديثات المقررات في قناة رسمية واحدة للطلاب وأعضاء هيئة التدريس وإدارة الكلية.|The College Communication System (CCS) is a centralized web application that replaces scattered social media groups and brings announcements, messages and course updates into one official channel for students, faculty and the college administration.
كل طالب يصله ما يخص مقرراته ومؤسسته فقط، وكل دكتور يصل إلى جمهوره خلال دقائق، ويرى الطالب درجاته، وتدير الإدارة النظام من لوحة واحدة دون تدخل تقني.|Every student receives only what concerns their courses and institution, every professor reaches the right audience within minutes, students can see their grades, and the administration runs the system from a single dashboard without technical help.
يسجل ببريد الكلية، ويرى إعلانات مقرراته ويعلّمها كمقروءة، ويرى درجاته، ويستقبل الإشعارات، ويبحث، ويراسل الدكاترة.|Registers with the college email, sees and marks course announcements as read, sees their grades, gets notifications, searches, and messages professors.
ينشر الإعلانات ويعدّلها ويؤرشفها (مع موعد وقاعة المحاضرة)، ويرى طلاب مقرراته، ويرصد الدرجات ويرد على الطلاب.|Publishes, edits and archives announcements (with lecture time and hall), sees the students of their courses, enters grades and answers students.
تدير الحسابات والمقررات والتسجيل والأقسام والبرامج والتقويم الأكاديمي، وتنشر للأقسام أو للكلية، وتقرأ سجل النشاط والتقرير الشهري.|Manages accounts, courses, enrollment, departments, programs and the academic calendar, publishes to departments or the whole college, and reads the activity log and the monthly report.
فريق العمل|Project team
القسم: |Department: 
 - إشراف: | - Supervised by: 
 - الدعم العملي: | - Practical support: 
بياناتي الشخصية|My Profile
الصورة الشخصية (PNG أو JPG)|Profile photo (PNG or JPG)
حفظ البيانات|Save details
رقم الهاتف|Phone number
تم حفظ البيانات|Details saved
رقم الهاتف غير صالح. اكتب أرقامًا فقط (7 إلى 15 رقمًا).|Invalid phone number. Use digits only (7 to 15 digits).
الصورة يجب أن تكون PNG أو JPG.|The photo must be PNG or JPG.
تعذر قراءة الصورة. جرّب صورة أخرى.|Couldn't read the photo. Try another image.
اكتب اسمك الكامل (3 أحرف على الأقل).|Enter your full name (at least 3 characters).
تغيير الدور|Change role
عضو هيئة تدريس|Faculty member
إدارة / شؤون الطلاب|Administration / Student Affairs
تم تغيير الدور|Role changed
لا يمكنك تغيير دورك بنفسك.|You can't change your own role.
تم فتح الحساب|Account unlocked
تم تعطيل الحساب|Account deactivated
تمت إعادة تفعيل الحساب|Account reactivated
الأقسام والبرامج|Departments & Programs
اسم القسم|Department name
إضافة قسم|Add department
اسم البرنامج|Program name
إضافة برنامج|Add program
تعيين المستخدمين للأقسام والبرامج|Assign users to departments and programs
تعيين المواد للأقسام|Assign courses to departments
كود القسم (مثل SE)|Department code (e.g. SE)
بحث بالكود أو الاسم|Search by code or name
برنامج |Program of 
 - لائحة 2| - Bylaw 2
كود القسم مستخدم بالفعل.|Department code already exists.
لا يمكن حذف قسم أساسي أو قسم مرتبط بمستخدمين أو مواد أو برامج.|Can't delete a core department or one linked to users, courses or programs.
لا يمكن حذف برنامج مرتبط بمستخدمين.|Can't delete a program linked to users.
سجل النشاط|Activity Log
لا توجد سجلات.|No records.
بحث في السجل|Search the log
يُعرض آخر 300 سجل: تسجيل الدخول، والإعلانات، والحسابات والأدوار، والأقسام والبرامج، والمواد والتسجيل، والتقويم الأكاديمي.|Shows the last 300 records: sign-ins, announcements, accounts and roles, departments and programs, courses and enrollment, and the academic calendar.
مستخدمون نشطون|Active users
إعلانات منشورة|Published announcements
رسائل مرسلة|Messages sent
التوزيع الأسبوعي|Weekly breakdown
أكثر الناشرين|Top publishers
المستخدم النشط هو من سجّل الدخول خلال الشهر.|An active user is anyone who signed in during the month.
مفتوح|Open
مغلق|Closed
إنشاء حساب جديد|Create new account
إنشاء حساب طالب|Create a student account
استخدم بريد الكلية الرسمي. سيصلك رابط تأكيد لتفعيل الحساب.|Use your official college email. A confirmation link will be sent to activate the account.
كلمة المرور (6 أحرف على الأقل)|Password (at least 6 characters)
تم إنشاء الحساب|Account created
أُرسل رابط التأكيد إلى |The confirmation link was sent to 
. لن يعمل الحساب قبل تأكيده.|. The account will not work until it is confirmed.
نسخة تجريبية: لا يوجد خادم بريد حقيقي، لذلك تظهر الرسالة في صندوق البريد التجريبي أدناه.|Demo: there is no real mail server, so the message appears in the demo mailbox below.
فتح رابط التأكيد|Open confirmation link
تأكيد حسابك في نظام تواصل الكلية|Confirm your College Communication System account
مرحبًا |Hello 
، افتح رابط التأكيد لتفعيل حسابك.|, open the confirmation link to activate your account.
لم يتم تأكيد حسابك بعد. افتح رابط التأكيد المرسل إلى بريدك الجامعي.|Your account isn't confirmed yet. Open the confirmation link sent to your college email.
تم تعطيل هذا الحساب. تواصل مع شؤون الطلاب لإعادة تفعيله.|This account is deactivated. Contact Student Affairs to reactivate it.
الحساب مقفل بعد 5 محاولات فاشلة. توجه إلى شؤون الطلاب لفتحه.|The account is locked after 5 failed attempts. Go to Student Affairs to unlock it.
تم قفل الحساب بعد 5 محاولات فاشلة. توجه إلى شؤون الطلاب لفتحه.|The account was locked after 5 failed attempts. Go to Student Affairs to unlock it.
اسم المستخدم أو كلمة المرور غير صحيحة. تحقق من البيانات وأعد المحاولة.|Incorrect username or password. Check your details and try again.
اسم المستخدم أو كلمة المرور غير صحيحة. المحاولة |Incorrect username or password. Attempt 
انتهت الجلسة بعد 30 دقيقة دون نشاط. سجّل الدخول مرة أخرى.|The session ended after 30 minutes of inactivity. Sign in again.
استخدم بريد الكلية الرسمي المنتهي بـ @|Use your official college email ending in @
هذا البريد مسجل بالفعل. سجّل الدخول أو استعد كلمة المرور.|This email is already registered. Sign in or reset your password.
رابط التأكيد غير صالح أو استُخدم من قبل.|The confirmation link is invalid or was already used.
تم تفعيل حسابك. يمكنك تسجيل الدخول الآن.|Your account is active. You can sign in now.
يمكن إرفاق 5 ملفات كحد أقصى. اختر 5 ملفات أو أقل.|You can attach at most 5 files. Choose 5 or fewer.
يمكن إرفاق 5 ملفات كحد أقصى. احذف الإعلان وأعد نشره بملفات أقل.|You can attach at most 5 files. Delete the announcement and repost it with fewer files.
نوع الملف غير مسموح: |File type not allowed: 
. الأنواع المسموحة: PDF وDOCX وPPTX وXLSX وPNG وJPG وZIP.|. Allowed types: PDF, DOCX, PPTX, XLSX, PNG, JPG and ZIP.
أكبر من 25 ميجا. اختر ملفًا أصغر.|is larger than 25 MB. Choose a smaller file.
الملف |The file 
تعذر حفظ الملف. تأكد من توفر مساحة تخزين ثم أعد المحاولة.|Couldn't save the file. Make sure there is storage space and try again.
لا يمكن عرض هذا النوع هنا. استخدم زر التحميل.|This file type can't be previewed here. Use the download button.
تمت أرشفة المادة|Course archived
تمت استعادة المادة|Course restored
اختر الجمهور المستهدف|Choose the target audience
تسجيل دخول|Sign in
قفل حساب|Account locked
تسجيل حساب جديد|New account registered
تأكيد البريد|Email confirmed
نشر إعلان|Post announcement
تعديل إعلان|Edit announcement
أرشفة أو استعادة إعلان|Archive or restore announcement
حذف إعلان|Delete announcement
إنشاء حساب|Create account
إضافة طلاب دفعة واحدة|Add students in bulk
تعديل حساب|Edit account
حذف حساب|Delete account
تعيين كلمة مرور|Set password
تغيير دور|Change role
تعطيل أو تفعيل حساب|Deactivate or reactivate account
فتح قفل حساب|Unlock account
تعديل مواد طالب|Edit student courses
إعادة مواد الطالب لمواد مجموعته|Reset student courses to group courses
اعتماد أو رفض طلب تسجيل|Confirm or reject registration request
اعتماد أو رفض طلبات طالب|Confirm or reject a student's requests
اعتماد كل طلبات التسجيل|Confirm all registration requests
تعديل مادة|Edit course
إضافة مادة|Add course
حذف مادة|Delete course
أرشفة أو استعادة مادة|Archive or restore course
تعديل حصة في الجدول|Edit timetable class
إضافة حصة في الجدول|Add timetable class
حذف حصة من الجدول|Delete timetable class
تعديل إعدادات التسجيل والفصل|Edit registration and semester settings
إسناد مادة لعضو هيئة تدريس|Assign course to faculty member
إلغاء إسناد مادة|Unassign course
تعديل مواد عضو هيئة تدريس|Edit faculty member's courses
تعديل اسم عضو هيئة تدريس|Edit faculty member's name
تغيير الدرجة الوظيفية|Change job title
نشر النتائج|Publish results
إضافة امتحان|Add exam
تعديل امتحان|Edit exam
اعتماد امتحان|Approve exam
حذف امتحان|Delete exam
إضافة نتيجة لطالب|Add result for student
تعديل نتيجة طالب|Edit student result
حذف نتيجة طالب|Delete student result
تسجيل مواد المستويات الأدنى كناجح|Mark lower-level courses as passed
إضافة حدث للتقويم|Add calendar event
تعديل حدث في التقويم|Edit calendar event
حذف حدث من التقويم|Delete calendar event
تعديل اسم قسم|Edit department name
حذف قسم|Delete department
تعديل برنامج|Edit program
حذف برنامج|Delete program
تعيين مستخدم لقسم|Assign user to department
تعيين مستخدم لبرنامج|Assign user to program
تعيين مادة لقسم|Assign course to department
إعادة تعيين بريد وكلمة مرور (طلب)|Reset email and password (request)
تغيير كلمة المرور|Change password
تعديل الملف الشخصي|Edit profile`.split('\n').forEach(l=>DS.push(l.split('|')));DS.sort((a,b)=>b[0].length-a[0].length);

DS.push(['التقرير الشهري','Monthly Report']);DS.sort((a,b)=>b[0].length-a[0].length);
render();
