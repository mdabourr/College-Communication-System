/* بيانات ثابتة: هيئة التدريس، المواد، جداول المستوى الثالث، القاعات، الأقسام */
const ST={wa:'د. ولاء عبدالعال',hb:'أ.د. حسام بحيري',me:'د. محمد عيسى',al:'د. ألبير شوقي',nm:'د. نشأت ماهر',ay:'د. آية الله عادل',ht:'د. هيثم رزق',am:'د. أحمد عماد',rh:'د. ريهام حسين',hn:'د. هالة نبيل',jr:'د. جرمين جرجس',ng:'د. نجوى ياسين',nh:'م. ندي حمدي',aa:'م. أحمد عبدالمنعم',ts:'م. تسنيم جمال',ya:'م. يارا تامر',ma:'م. محمد عبدالمنعم',mg:'م. ماجي مكرم',kt:'م. كريم ثابت',nr:'م. نبي رشاد',sh:'م. شيماء أنور',ai:'م. أحمد إسماعيل',hj:'م.م. هاجر محمد',ms:'م.م. محمود سامي',ae:'م. أحمد علي',do:'م. دعاء علي',ym:'م. يمنى محمد',rb:'م. رباب محمود',ws:'م. وسام محمود',sb:'م.م. شادي بدير',rs:'م. رحمة السيد',an:'م. محمد عبدالناصر',hd:'م.م. هند ماهر',gh:'م.م. غادة عبدالله',om:'م. عمر محمد'};
const CO={};`URM111|Human Rights|1|-
URM112|Intro. to Computers|3|-
BSM113|English Language 1|2|-
BSM114|Physics|3|-
BSM115|Fund. of Management & Economics|3|-
BSM116|Math 1|2|-
CSM117|Intro. to Programming|4|-
URM211|Natural Res. & Sustainability|1|-
BSM212|Electronics|3|Physics
BSM213|Project Management Professional|3|Fund. of Management & Eco.
BSM214|Probability & Statistics|3|Math 2
CSM215|Microprocessors|4|Digital Systems
CSM216|Data Structures|4|OOP + Discrete Math
CSM311|Operating Systems|3|Computer Architecture + Computer Security
ISM312|Operations Research 1|3|Data Structures + Probability & Statistics
NTM313|Computer Networks|3|Math 3
CSM314|Software Engineering 1|3|Data Structures
AIM315|Artificial Intelligence|3|Data Structures + Probability & Statistics
CSE316|Elective 1: Software Quality Assurance|3|Data Structures
AIE316|Elective 1: Storage Technologies|3|Data Structures
ISE316|Elective 1: Storage Technologies|3|Data Structures
NTE316|Elective 1: Storage Technologies|3|Data Structures
ISM314|System Analysis & Design|3|Visual Programming + DBMS1
ISM315|Information Systems|3|DBMS1
NTM315|Fundamentals of Fiber Optics|3|Math 3 + Physics
ISM411|Web App Development|3|DBMS1 + Computer Networks
NTM412|Cloud Computing|3|DBMS1 + Computer Networks
ISM413|DBMS 2|3|DBMS1
CSM414|Software Engineering 2|3|Software Engineering 1
CSE415|Elective 3|3|OOP + Computer Graphics
FRM416|Project 1|3|Article 40
AIM411|Data Mining & Analytics|3|Fund. of Data Science
AIM412|Machine Learning|3|Artificial Intelligence
AIM413|Embedded Systems|3|Computer Networks + Software Engineering 1
AIM414|Intelligent Autonomous Systems|3|Artificial Intelligence
AIE415|Elective 3|3|Data Structures + Artificial Intelligence
ISM412|Business Intelligence|3|Information Systems
ISM414|E-Commerce|3|Information Systems
ISE415|Elective 3|3|Information Systems + Modeling & Simulation
NTM413|System Administration 1|3|Routing & Switching
NTM414|Wireless System Administration|3|Routing & Switching
NTE415|Elective 3|3|Distributed Comp. Systems`.split('\n').forEach(l=>{const a=l.split('|');CO[a[0]]=[a[1],+a[2],a[3]]});
// d s code type groups room staff  (0=الأحد ... 4=الخميس) — جداول المستوى الثالث من ملف الكلية
const TT=`0 0 CSM314 S 2 6006 nh
0 0 CSM314 S 3 6116 aa
0 1 NTM313 S 2 6117 aa,ts
0 2 ISM312 L 123 9001 ay
0 3 CSM311 L 123 9001 al
0 0 AIE316 S 5 6302 ym,do
0 1 AIM315 S 5 6302 ai,sh
0 2 ISM312 L 45 9001 ay
0 3 CSM311 L 45 9001 al
1 0 NTM313 S 3 6116 ts,ya
1 1 AIM315 L 123 9201 rh
1 2 NTM313 S 1 6108 ts,aa
1 3 CSE316 S 1 6117 mg,kt
1 3 CSM311 S 3 6108 ma
1 0 AIM315 L 45 9201 rh
1 1 CSM314 S 5 6116 ma
1 3 ISM312 S 45 9204 rb,ws
1 0 ISM314 S 6 6020 an
1 1 NTM313 S 6 6020 ya
1 2 ISE316 L 67 9101 jr
1 3 NTM313 S 7 6020 ya
1 1 NTE316 S 8 6106 ts,do
1 2 ISE316 L 89 9101 jr
1 3 NTM315 L 89 9101 nm
2 0 ISM315 L 67 9202 ng
2 1 ISM314 L 67 9202 ng
2 2 NTM313 L 67 9202 ht
2 3 ISM312 L 67 9103 ws
2 0 NTM315 S 9 6301 ya,om
2 1 CSM311 S 8 6116 ms,ae
2 2 NTM313 L 89 9202 ht
2 3 NTM315 S 8 6301 ya,om
2 3 CSM314 S 9 6302 nh
3 0 ISM312 S 12 9204 nr,sb
3 1 CSM311 S 1 6117 hj,ma
3 1 AIM315 S 3 6302 sh,ai
3 2 AIM315 S 1 6302 nr,sh
3 2 CSM311 S 2 6106 hj
3 3 CSE316 L 123 9201 am
3 0 AIM315 S 4 6302 sh,rs
3 0 NTM313 S 5 6301 ts
3 1 NTM313 S 4 6301 ts,ya
3 2 CSM311 S 4 6019 ms
3 3 AIE316 L 45 9102 jr
3 0 ISM312 L 67 9102 ay
3 1 ISE316 S 6 6108 do,ym
3 1 ISM315 S 7 6106 hd
3 2 CSM311 L 67 9202 al
3 0 ISM312 L 89 9102 ay
3 1 ISM312 S 89 9204 sb,nr
3 2 CSM311 L 89 9202 al
3 3 CSM314 S 8 6116 nh,ma
3 3 NTE316 S 9 6108 ts,do
4 0 CSM314 L 123 9001 wa
4 1 CSM314 S 1 6108 aa
4 1 AIM315 S 2 6302 nr,ai
4 1 CSE316 S 3 6019 mg,kt
4 2 NTM313 L 123 9001 ht
4 3 CSE316 S 2 6116 mg,kt
4 3 ISM312 S 3 9204 sb
4 0 CSM314 L 45 9001 wa
4 1 AIE316 S 4 6117 do,ym
4 1 CSM311 S 5 6106 hj,ma
4 2 NTM313 L 45 9001 ht
4 3 CSM314 S 4 6019 ma
4 0 CSM311 S 7 6020 ms
4 1 ISM315 S 6 6020 hd,gh
4 1 ISM314 S 7 6301 an
4 2 CSM311 S 6 6106 hj,ma
4 3 ISE316 S 7 6117 do,ym
4 0 NTM313 S 9 6302 aa
4 1 CSM314 L 89 9201 wa
4 2 NTM313 S 8 6117 aa
4 3 CSM311 S 9 6108 ms,ae`.split('\n').map(l=>{const[d,s,c,t,g,r,k]=l.split(' ');return{d:+d,s:+s,c,t,g:[...g].map(x=>'C0'+x),r:r[0]=='9'?'R-'+r:r,st:k.split(',')}});
// جداول تجريبية للمستويات الأول والثاني والرابع (يتم توليدها آليًا)
const LV={L1:['URM111','URM112','BSM113','BSM114','BSM115','BSM116','CSM117'],L2:['URM211','BSM212','BSM213','BSM214','CSM215','CSM216'],L4CS:['ISM411','NTM412','ISM413','CSM414','CSE415','FRM416'],L4AI:['AIM411','AIM412','AIM413','AIM414','AIE415','FRM416'],L4IS:['ISM411','ISM412','ISM413','ISM414','ISE415','FRM416'],L4NT:['ISM411','NTM412','NTM413','NTM414','NTE415','FRM416']};
const HALLS=['R-9104','R-9001','R-9102','R-9201','R-9202','R-9204'],LABS=['6006','6019','6020','6106','6108','6117','6118','6301','6302'],DOC=['wa','hb','me','al','nm','ay','ht','am','rh','hn','jr','ng'],TA=['nh','aa','ts','ya','ma','mg','kt','nr','sh','ai','hj','ms'];
const GEN=[];Object.entries(LV).forEach(([g,cs])=>cs.forEach((c,i)=>{const d=(i*2)%5,s=(i+1)%4,k=[...c].reduce((a,x)=>a+x.charCodeAt(0),0);GEN.push({d,s,c,t:'L',g:[g],r:HALLS[(i+k)%6],st:[DOC[k%12]]});if(i%2==0)GEN.push({d:(d+1)%5,s:(s+2)%4,c,t:'S',g:[g],r:LABS[(i+k)%9],st:[TA[k%12]]})}));
const ALL=TT.concat(GEN),DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'],SL=['08:45 - 10:25','10:30 - 12:10','12:30 - 02:10','02:15 - 03:55'];
const ROOMS=['R-9001','R-9101','R-9102','R-9103','R-9104','R-9201','R-9202','R-9204','6006','6019','6020','6106','6108','6116','6117','6118','6301','6302'];
const DEP={CS:'علوم الحاسب',AI:'الذكاء الاصطناعي',IS:'نظم المعلومات',NT:'تقنيات الشبكات'};
