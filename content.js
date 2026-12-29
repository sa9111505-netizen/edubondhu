/* Phase 02.1: editable content database. Table names mirror future Supabase tables. */
const S=(id,name,icon,classes,group,from)=>({id,name,icon,classes,group,from});
const R=(a,b)=>CLASSES.filter(c=>c>=a&&c<=b), SCI='বিজ্ঞান বিভাগ', HUM='মানবিক বিভাগ', BUS='ব্যবসায় শিক্ষা';
const SEED={
classes:CLASSES,
editions:[{year:2026,label:'২০২৬'},{year:2027,label:'২০২৭ (পরিমার্জিত)'}],
subjects:[S('bn','বাংলা','📕',R(1,10)),S('en','English','🔤',R(1,10)),S('math','গণিত','🔢',R(1,10)),
S('sci','বিজ্ঞান','🔬',R(3,8)),S('bgs','বাংলাদেশ ও বিশ্বপরিচয়','🌏',R(3,10)),S('rel','ধর্ম ও নৈতিক শিক্ষা','🕊️',R(3,10)),
S('ict','তথ্য ও যোগাযোগ প্রযুক্তি','💻',R(6,10)),S('agri','কৃষিশিক্ষা','🌾',R(6,8)),S('home','গার্হস্থ্য বিজ্ঞান','🏠',R(6,8)),
S('sport','খেলাধুলা','⚽',[4],'',2027),S('cult','বাংলাদেশের সংস্কৃতি','🎭',[4],'',2027),S('joy','আনন্দময় শিক্ষা','😊',[6],'',2027),S('tech','আমার কারিগরি শিক্ষা','🔧',[6],'',2027),
S('phy','পদার্থবিজ্ঞান','🧲',[9,10],SCI),S('chem','রসায়ন','⚗️',[9,10],SCI),S('bio','জীববিজ্ঞান','🌱',[9,10],SCI),S('hmath','উচ্চতর গণিত','📐',[9,10],SCI),
S('his','ইতিহাস ও বিশ্বসভ্যতা','🏛️',[9,10],HUM),S('geo','ভূগোল ও পরিবেশ','🗺️',[9,10],HUM),S('civ','পৌরনীতি ও নাগরিকতা','⚖️',[9,10],HUM),
S('acc','হিসাববিজ্ঞান','🧾',[9,10],BUS),S('fin','ফিন্যান্স ও ব্যাংকিং','🏦',[9,10],BUS),S('biz','ব্যবসায় উদ্যোগ','💼',[9,10],BUS)],
/* Physics list: contents page of an NCTB English version copy; edition year unverified; Bengali titles translated. */
chapters:['ভৌত রাশি এবং পরিমাপ','গতি','বল','কাজ, ক্ষমতা ও শক্তি','পদার্থের অবস্থা ও চাপ','বস্তুর ওপর তাপের প্রভাব','তরঙ্গ ও শব্দ','আলোর প্রতিফলন','আলোর প্রতিসরণ','স্থির বিদ্যুৎ','চল বিদ্যুৎ','বিদ্যুতের চৌম্বক ক্রিয়া','আধুনিক পদার্থবিজ্ঞান ও ইলেকট্রনিক্স','জীবন বাঁচাতে পদার্থবিজ্ঞান'].map((title,i)=>({id:'phy'+(i+1),subjectId:'phy',classes:[9,10],year:2026,no:i+1,title,intro:'',objectives:''})),
lessons:[], questions:[]};
const DB=store.get('cms',SEED);
const save=(table,row)=>{const i=DB[table].findIndex(x=>x.id===row.id);if(row.id&&i>=0)DB[table][i]={...DB[table][i],...row};else DB[table].push({id:table+Date.now(),...row});return store.set('cms',DB)};
/* Administrator API (no admin screen yet). Same id = edit, new id = add. */
const admin={saveSubject:r=>save('subjects',r),saveChapter:r=>save('chapters',r),saveLesson:r=>save('lessons',r),saveQuestion:r=>save('questions',r),saveEdition:e=>{DB.editions=[...DB.editions.filter(x=>x.year!==e.year),e];return store.set('cms',DB)},addClass:n=>{if(!DB.classes.includes(n))DB.classes.push(n);return store.set('cms',DB)}};
DB.questions.forEach(q=>{const c=DB.chapters.find(x=>x.id===q.chapterId),s=c&&DB.subjects.find(x=>x.id===c.subjectId);if(s)c.classes.forEach(cls=>CH.push({id:q.id+'-'+cls,cls,sub:s.name,title:c.title,intro:c.intro,obj:c.objectives,topics:[],note:'',qs:[[q.type,q.d,q.q,q.o,q.a,q.e]]}))});
const subjectsOf=(cls,year)=>DB.subjects.filter(s=>s.classes.includes(cls)&&(!s.from||year>=s.from));
subs=c=>subjectsOf(c,store.get('year',2026)).map(s=>s.name);
const Soon=()=>html`<${Empty} t="কনটেন্ট শিগগিরই যুক্ত হবে"/>`;

function Browser(){
 const [year,setYear]=useStored('year',2026),[,setPick]=usePick(),[cls,setCls]=useState(null),[s,setS]=useState(null),[c,setC]=useState(null),[m,setM]=useState(''),[find,setFind]=useState('');
 const Back=to=>html`<button class="chip" onClick=${to}>আগের ধাপ</button>`;
 const samples=name=>CH.filter(x=>x.cls===cls&&x.sub===name);
 const chapters=sub=>DB.chapters.filter(x=>x.subjectId===sub.id&&x.classes.includes(cls)&&x.year===year).sort((a,b)=>a.no-b.no);
 const open=(x,mode)=>{setPick({cls,sub:s.name,ch:x.title});setM(mode)};
 if(cls===null)return html`<div><${Select} label="শিক্ষাবর্ষ" value=${year} set=${v=>setYear(+v)} opts=${DB.editions.map(e=>e.year)}/><h2 class="pop">শ্রেণি বেছে নাও</h2><div class="grid">${DB.classes.map(n=>html`<button key=${n} class="card" onClick=${()=>setCls(n)}><strong>শ্রেণি ${bn(n)}</strong></button>`)}</div></div>`;
 if(!s)return html`<div>${Back(()=>setCls(null))}<h2 class="pop">শ্রেণি ${bn(cls)}, ${bn(year)}</h2><p class="mu">প্রধান বিষয়ের তালিকা; NCTB তালিকার সাথে যাচাই বাকি।</p><div class="grid">${subjectsOf(cls,year).map(x=>{const n=chapters(x).length,sm=samples(x.name);return html`<button key=${x.id} class="card" onClick=${()=>{setS(x);setFind('')}}><${Icon} t=${{icon:x.icon,c:'#6ee7b7'}}/><strong>${x.name}</strong>${x.group&&html`<small>${x.group}</small>`}<small>${n?bn(n)+'টি অধ্যায়':'কনটেন্ট শিগগিরই যুক্ত হবে'}</small><small>${sm.length?'নমুনা নোট আছে':'পড়ার উপকরণ নেই'}</small><small>${sm.some(y=>y.qs.some(q=>q[0]==='m'))?'নমুনা কুইজ আছে':'কুইজ নেই'}</small></button>`})}</div></div>`;
 if(!c){const list=chapters(s),extra=samples(s.name).filter(x=>!list.some(y=>y.title===x.title));
  const row=(x,label)=>html`<button key=${x.id} class="card pop row" style=${{width:'100%'}} onClick=${()=>setC(x)}><b class="grow">${label}</b></button>`;
  return html`<div>${Back(()=>setS(null))}<h2 class="pop">${s.name}, শ্রেণি ${bn(cls)}</h2>${list.length?html`<div><p class="mu">${list[0].source||"সূত্র: ইংরেজি সংস্করণের অনানুষ্ঠানিক সূচিপত্র; বাংলা নাম অনূদিত, যাচাই বাকি।"}</p><input placeholder="অধ্যায় খুঁজুন" value=${find} onInput=${e=>setFind(e.target.value)}/>${list.filter(x=>x.title.includes(find.trim())).map(x=>row(x,bn(x.no)+'. '+x.title))}</div>`:html`<${Soon}/>`}${extra.length>0&&html`<div><h2 class="pop">নমুনা অনুশীলন</h2><p class="mu">পাঠ্যবইয়ের অফিশিয়াল অধ্যায় নয়।</p>${extra.map(x=>row(x,x.title))}</div>`}</div>`}
 if(m)return html`<div>${Back(()=>setM(''))}${m==='exam'?html`<${Exam}/>`:html`<${Practice}/>`}</div>`;
 const sm=samples(s.name).find(x=>x.title===c.title),lessons=DB.lessons.filter(l=>l.chapterId===c.id),has=sm||DB.questions.some(q=>q.chapterId===c.id);
 const part=(h,v)=>html`<div class="card pop"><b>${h}</b><p>${v||'কনটেন্ট শিগগিরই যুক্ত হবে'}</p></div>`;
 return html`<div>${Back(()=>setC(null))}<h2 class="pop">${c.no?'অধ্যায় '+bn(c.no)+': ':''}${c.title}</h2>${sm&&html`<${Sample}/>`}${part('ভূমিকা',c.intro||sm?.intro)}${part('শিখনফল',c.objectives||sm?.obj)}${part('পড়ার উপকরণ',lessons.length?lessons.map(l=>l.title+': '+l.body).join('\n'):sm?.note)}${has?html`<div class="row pop"><button class="btn" onClick=${()=>open(c,'practice')}>অনুশীলন প্রশ্ন</button><button class="btn" onClick=${()=>open(c,'exam')}>MCQ কুইজ</button></div>`:part('অনুশীলন ও কুইজ')}</div>`}
MODULES.classes=Browser;

