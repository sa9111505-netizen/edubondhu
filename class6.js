/* Phase 02.3: Class 6 hub. Content lives in "packs" (JSON), separate from UI. */
const REL='ধর্ম ও নৈতিক শিক্ষা';
const BOOKS={bn:['চারুপাঠ','আনন্দপাঠ','বাংলা ব্যাকরণ ও নির্মিতি'],en:['English For Today','English Grammar and Composition'],math:['গণিত'],sci:['বিজ্ঞান'],bgs:['বাংলাদেশ ও বিশ্বপরিচয়'],rel:['ইসলাম শিক্ষা','হিন্দুধর্ম শিক্ষা','বৌদ্ধধর্ম শিক্ষা','খ্রিষ্টধর্ম শিক্ষা'],agri:['কৃষিশিক্ষা'],ict:['তথ্য ও যোগাযোগ প্রযুক্তি'],home:['গার্হস্থ্য বিজ্ঞান']};
/* Official links from nctb.gov.bd, Class 6, academic year 2026 (Bangla version). */
const NCTB_PAGE='https://nctb.gov.bd/pages/static-pages/695b987ac4774958d7b7040b';
const LINKS={'চারুপাঠ':'1jbIqeDMYPZMNIi0X54CLZ5DvJE_UChY9','আনন্দপাঠ':'1tflfTwzd2s8maa45Vw7xjpShlQxQ3S0O','বাংলা ব্যাকরণ ও নির্মিতি':'1rQ3XbgX7azu9CWBvyWNtI8uB9PDa-DYX','English For Today':'1MsLUFdmZoZ8qKSVH74rpXm-wQCHEESiB','English Grammar and Composition':'1WhdraA55PFWAigg2UcN9_LpQcy1lEMfe','গণিত':'1oqu8SmpC5WmAOy4kT4ETViYJCq02Oojm','বিজ্ঞান':'10DVauOWIN6gPmKKjd-rxRPVLLyolBcJD','বাংলাদেশ ও বিশ্বপরিচয়':'1MwPARV0cDBIPEvIcyBLyI_ywLfrqOHNI','ইসলাম শিক্ষা':'1ZKj_ig4py_GvUxRtsBhCLgJMhmShcrGX','হিন্দুধর্ম শিক্ষা':'1lyza8ziLMuotkD-jK18uhxVYbs7Bl3SW','বৌদ্ধধর্ম শিক্ষা':'13nH3rG-AWqTmjPBv83ohdRW1l3nDotvd','খ্রিষ্টধর্ম শিক্ষা':'14C5MLUg2HMm1w8nH7dyTeJ4J2BseCWSN','কৃষিশিক্ষা':'1ZuhRBfH9jkf88BtbOwn7PR14VIU2jttD','তথ্য ও যোগাযোগ প্রযুক্তি':'1m95qutwK8KqlcvmJiAoiT2Bi1LYF3um-','গার্হস্থ্য বিজ্ঞান':'1LPo9Myph0-bOXDQOjmR7wdMGmFHTenu3'};
const Official=({b})=>html`<p class="pop"><a class="chip" target="_blank" rel="noopener" href=${'https://drive.google.com/file/d/'+LINKS[b]+'/view'}>📥 অফিশিয়াল বই পড়ো (NCTB ২০২৬)</a></p>`;
const PENDING='পাঠ্যবইয়ের কনটেন্ট প্রস্তুত করা হচ্ছে';
const SRC='সূত্র: অনানুষ্ঠানিক শিক্ষা ওয়েবসাইট (onesigmaeducation.com, minibd.com)। NCTB বই দিয়ে যাচাই বাকি।';
const SCI6={subject:'sci',book:'বিজ্ঞান',year:2026,edition:'অযাচাইকৃত',source:SRC,chapters:['বৈজ্ঞানিক প্রক্রিয়া ও পরিমাপ','জীবজগৎ','উদ্ভিদ ও প্রাণীর কোষীয় সংগঠন','উদ্ভিদের বাহ্যিক বৈশিষ্ট্য','সালোকসংশ্লেষণ','সংবেদী অঙ্গ','পদার্থের বৈশিষ্ট্য এবং বাহ্যিক প্রভাব','মিশ্রণ','আলোর ঘটনা','গতি','বল এবং সরল যন্ত্র','পৃথিবীর উৎপত্তি ও গঠন','খাদ্য ও পুষ্টি','পরিবেশের ভারসাম্য এবং আমাদের জীবন'].map(title=>({title}))};
SCI6.chapters.forEach((c,i)=>DB.chapters.some(x=>x.id==='sci6-'+i)||DB.chapters.push({id:'sci6-'+i,subjectId:'sci',classes:[6],year:2026,no:i+1,title:c.title,source:SRC}));
Object.assign(TYPES,{x:'মিলকরণ',g:'গাণিতিক',p:'ব্যবহারিক'});
const packs=()=>{const p=store.get('packs',[]);return p.some(x=>x.book===SCI6.book)?p:[SCI6,...p]};
const nameOf=id=>DB.subjects.find(s=>s.id===id).name;
const chTitle=(p,c)=>(p.subject==='bn'||p.subject==='en'?p.book+': ':'')+c.title;
const subOf=p=>p.subject==='rel'?p.book:nameOf(p.subject);
function rebuild(){for(let i=CH.length;i--;)if(CH[i].pk)CH.splice(i,1);packs().forEach(p=>p.chapters.forEach((c,i)=>{if(c.questions?.length)CH.push({pk:1,id:'pk'+p.book+i+'-',cls:6,sub:subOf(p),title:chTitle(p,c),intro:'',obj:'',topics:[],note:'',qs:c.questions.map(q=>[q.type,q.d||1,q.q,q.o||null,q.a,q.e||''])})}))}
rebuild();
const baseSubs=subs;subs=c=>baseSubs(c).map(n=>c===6&&n===REL?store.get('religion',BOOKS.rel[0]):n);
const PARTS={intro:'অধ্যায়ের পরিচিতি',objectives:'শেখার উদ্দেশ্য',detail:'বিস্তারিত পাঠ',simple:'সহজ ভাষায় ব্যাখ্যা',facts:'গুরুত্বপূর্ণ তথ্য',terms:'মূল শব্দ ও সংজ্ঞা',examples:'উদাহরণ',uses:'বাস্তব প্রয়োগ',summary:'সারসংক্ষেপ'};
const TEMPLATE=JSON.stringify({subject:'ict',book:BOOKS.ict[0],year:2026,edition:'বইয়ের সংস্করণ',source:'বইয়ের নাম ও পৃষ্ঠা',chapters:[{title:'অধ্যায়ের নাম',lessons:[{title:'পাঠের নাম',detail:'পাঠ',simple:'ব্যাখ্যা'}],questions:[{type:'m',d:1,q:'প্রশ্ন',o:['ক','খ','গ','ঘ'],a:0,e:'ব্যাখ্যা'}]}]},null,1);
function check(p){if(!BOOKS[p.subject]?.includes(p.book))return'subject বা book মেলেনি';if(!p.source||!p.year)return'source ও year দিন';if(!p.chapters?.length||p.chapters.some(c=>!c.title))return'প্রতিটি অধ্যায়ের title দিন';
 if(p.chapters.some(c=>(c.questions||[]).some(q=>!TYPES[q.type]||!q.q||q.a===undefined||((q.type==='m'||q.type==='t')&&!(q.o&&q.o[q.a]!==undefined)))))return'কোনো প্রশ্নের type, q, o বা a ঠিক নেই';return''}

function Importer(){
 const [text,setText]=useState(''),[,refresh]=useState(0);
 const add=()=>{let p;try{p=JSON.parse(text)}catch(e){return alertBar('JSON ঠিক নেই')}const bad=check(p);if(bad)return alertBar(bad);if(!store.set('packs',[...store.get('packs',[]).filter(x=>x.book!==p.book),p]))return alertBar('সংরক্ষণ করা যায়নি');rebuild();setText('');refresh(Date.now());alertBar('যুক্ত হয়েছে')};
 return html`<div class="form"><p class="mu">পাঠ্যবই দেখে JSON তৈরি করে এখানে দিন। এটি শুধু এই ডিভাইসে থাকবে।</p><button class="chip" onClick=${()=>setText(TEMPLATE)}>নমুনা কাঠামো দেখুন</button><input type="file" accept=".json" onChange=${e=>e.target.files[0]?.text().then(setText)}/><textarea rows="8" aria-label="JSON" value=${text} onInput=${e=>setText(e.target.value)}></textarea><button class="btn" onClick=${add}>কনটেন্ট যুক্ত করুন</button>${store.get('packs',[]).map(p=>html`<div key=${p.book} class="row"><span class="grow">${p.book} (${bn(p.chapters.length)} অধ্যায়)</span><button class="chip" onClick=${()=>{store.set('packs',store.get('packs',[]).filter(x=>x.book!==p.book));rebuild();refresh(Date.now())}}>সরান</button></div>`)}</div>`}

function Class6(){
 const [rel,setRel]=useStored('religion',BOOKS.rel[0]),[done,setDone]=useStored('done6',[]),[marks,setMarks]=useStored('marks6',[]),[,setPick]=usePick();
 const [v,setV]=useState({}),[li,setLi]=useState(0);
 const go=x=>{setV(x);setLi(0);window.scrollTo(0,0)},Back=to=>html`<button class="chip" onClick=${()=>go(to)}>আগের ধাপ</button>`;
 const pack=book=>packs().find(p=>p.book===book);
 const booksOf=id=>id==='rel'?[rel]:BOOKS[id];
 if(v.tool){const Tool={exam:Exam,practice:Practice,progress:Progress,bank:Bank,import:Importer}[v.tool];return html`<div>${Back(v.from||{})}<${Tool}/></div>`}
 const samples=(b,id)=>CH.filter(x=>x.cls===6&&!x.pk&&x.sub===(id==='rel'?b:nameOf(id)));
 const mcqs=l=>l.reduce((n,x)=>n+x.qs.filter(q=>q[0]==='m').length,0);
 const info=(b,id)=>{const p=pack(b),extra=mcqs(samples(b,id)),sm=extra?', নমুনা MCQ '+bn(extra):'';if(!p)return PENDING+sm;const ls=p.chapters.reduce((n,c)=>n+(c.lessons?.length||0),0),own=mcqs(CH.filter(x=>x.pk&&x.cls===6&&x.sub===subOf(p)&&p.chapters.some(c=>chTitle(p,c)===x.title)));return`অধ্যায় ${bn(p.chapters.length)}, পাঠ ${bn(ls)}, বইভিত্তিক MCQ ${bn(own)}${sm}`};
 if(v.book){const p=pack(v.book),id=v.id;
  if(v.ch===undefined)return html`<div>${Back({})}<h2 class="pop">${v.book}</h2><${Official} b=${v.book}/>${samples(v.book,id).map(x=>html`<button key=${x.id} class="opt" onClick=${()=>{setPick({cls:6,sub:x.sub,ch:x.title});go({tool:'practice',from:v})}}>নমুনা অনুশীলন: ${x.title}<small> (বইয়ের অফিশিয়াল অধ্যায় তালিকা নয়)</small></button>`)}${p?html`<div><p class="mu">${p.year}, সংস্করণ: ${p.edition||'উল্লেখ নেই'}। ${p.source}</p>${p.chapters.map((c,i)=>html`<button key=${i} class="card pop row" style=${{width:'100%'}} onClick=${()=>go({...v,ch:i})}><b class="grow">${bn(i+1)}. ${c.title}</b>${done.includes(v.book+i)&&'✅'}</button>`)}</div>`:html`<div><${Empty} t=${PENDING}/><button class="btn pop" onClick=${()=>go({tool:'import',from:v})}>কনটেন্ট আমদানি করুন</button></div>`}</div>`;
  const c=p.chapters[v.ch],ls=c.lessons?.length?c.lessons:[{}],l=ls[Math.min(li,ls.length-1)],key=v.book+v.ch,mk=key+':'+li;
  const toggle=(a,set,k)=>set(a.includes(k)?a.filter(x=>x!==k):[...a,k]);
  const open=tool=>{setPick({cls:6,sub:subOf(p),ch:chTitle(p,c)});go({tool,from:v})};
  const has=CH.some(x=>x.cls===6&&x.sub===subOf(p)&&x.title===chTitle(p,c));
  return html`<div>${Back({id,book:v.book})}<h2 class="pop">${c.title}</h2>${l.title&&html`<b>পাঠ ${bn(li+1)}/${bn(ls.length)}: ${l.title}</b>`}${Object.entries(PARTS).map(([k,h])=>l[k]&&html`<div key=${k} class="card pop pre"><b>${h}</b><p>${l[k]}</p></div>`)}${!c.lessons?.length&&html`<div><${Empty} t=${PENDING}/><${Official} b=${v.book}/></div>`}
  <div class="row pop" style=${{flexWrap:'wrap'}}><button class="chip" disabled=${!li} onClick=${()=>setLi(li-1)}>আগের পাঠ</button><button class="chip" disabled=${li>=ls.length-1} onClick=${()=>setLi(li+1)}>পরের পাঠ</button>${id==='en'&&l.detail&&window.speechSynthesis&&html`<button class="chip" onClick=${()=>{const u=new SpeechSynthesisUtterance(l.detail);u.lang='en-US';speechSynthesis.speak(u)}}>🔊 উচ্চারণ শোনো</button>`}<button class="chip" onClick=${()=>toggle(marks,setMarks,mk)}>${marks.includes(mk)?'★ বুকমার্ক করা':'☆ বুকমার্ক'}</button><button class="chip" onClick=${()=>toggle(done,setDone,key)}>${done.includes(key)?'✅ সম্পন্ন':'সম্পন্ন চিহ্ন দাও'}</button></div>
  ${has?html`<div><p class="pop"><span class="demo">অনুশীলন প্রশ্ন, বোর্ডের নয়</span></p><div class="row pop"><button class="btn" onClick=${()=>open('practice')}>অনুশীলন</button><button class="btn" onClick=${()=>open('exam')}>MCQ পরীক্ষা</button></div></div>`:html`<${Empty} t="এই অধ্যায়ের প্রশ্ন যুক্ত হয়নি"/>`}</div>`}
 return html`<div><${Select} label="আমার ধর্ম শিক্ষা বই" value=${rel} set=${setRel} opts=${BOOKS.rel}/><div class="row pop" style=${{flexWrap:'wrap'}}>${[['exam','মডেল টেস্ট'],['bank','প্রশ্ন ব্যাংক'],['progress','আমার অগ্রগতি'],['import','কনটেন্ট আমদানি']].map(([t,n])=>html`<button key=${t} class="chip" onClick=${()=>{setPick({cls:6,sub:'বিজ্ঞান',ch:ALL});go({tool:t})}}>${n}</button>`)}</div>
 ${Object.keys(BOOKS).map(id=>html`<div key=${id} class="card pop"><h2>${DB.subjects.find(s=>s.id===id).icon} ${nameOf(id)}</h2>${(id==='agri'||id==='home')&&html`<small>স্কুলভেদে আবশ্যিক বা ঐচ্ছিক</small>`}${booksOf(id).map(b=>html`<div key=${b}><button class="opt" onClick=${()=>go({id,book:b})}>${b}<small>${info(b,id)}</small></button><${Official} b=${b}/></div>`)}</div>`)}<p class="pop"><a href=${NCTB_PAGE} target="_blank" rel="noopener">NCTB-র অফিশিয়াল বইয়ের তালিকা</a></p><p class="mu pop">বুকমার্ক: ${marks.length?marks.map(m=>m.replace(/(\d+):(\d+)$/,(_,c,l)=>`, অধ্যায় ${bn(+c+1)}, পাঠ ${bn(+l+1)}`)).join('; '):'নেই'}</p></div>`}

STUDENT.unshift(T('class6','6️⃣','#6ee7b7','ষষ্ঠ শ্রেণি','৯টি বিষয় একসাথে'));
MODULES.class6=Class6;

