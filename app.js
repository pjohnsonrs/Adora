// Deployment setting: URL of your server or form service that accepts application POSTs.
// Leave empty to keep applications on the device only.
var APPLY_URL="";
var PL={atl:["Atlanta","GA","United States"],mar:["Marietta","GA","United States"],dec:["Decatur","GA","United States"],aus:["Austin","TX","United States"],nyc:["New York","NY","United States"],lon:["London","England","United Kingdom"],man:["Manchester","England","United Kingdom"],tor:["Toronto","ON","Canada"],lag:["Lagos","Lagos State","Nigeria"],abv:["Abuja","FCT","Nigeria"],nbo:["Nairobi","Nairobi County","Kenya"],ber:["Berlin","Berlin","Germany"],syd:["Sydney","NSW","Australia"],blr:["Bengaluru","Karnataka","India"]};
function place(p){return p[2]==="United States"?p[0]+", "+p[1]:p[0]+", "+p[2]}
var G=[["#7c5cff","#e04fa0"],["#f2994a","#eb5757"],["#19c3a6","#2d9cdb"],["#2d9cdb","#7c5cff"],["#27ae60","#f2c94c"],["#e04fa0","#f2994a"],["#56ccf2","#2f80ed"],["#9b51e0","#19c3a6"]];
var JOBS=[
{id:19,co:"Spark Electric",role:"Journeyman Electrician",pl:"atl",type:"Full-time",pay:"$28–38/hr",cat:"Trades",d:0.4},
{id:20,co:"FlowRight Plumbing",role:"Licensed Plumber",pl:"aus",type:"Full-time",pay:"$30–42/hr",cat:"Trades",d:2.5},
{id:21,co:"SteelCraft Fabrication",role:"Certified Welder",pl:"mar",type:"Full-time",pay:"$26–36/hr",cat:"Trades",d:4},
{id:22,co:"CoolAir Services",role:"HVAC Technician",pl:"dec",type:"Full-time",pay:"$27–37/hr",cat:"Trades",d:8},
{id:23,co:"Oakline Builders",role:"Carpenter",pl:"lon",type:"Full-time",pay:"£16–22/hr",cat:"Trades",d:25},
{id:24,co:"Naija Auto Works",role:"Auto Mechanic",pl:"lag",type:"Full-time",pay:"NGN 250–400k/mo",cat:"Trades",d:6},
{id:25,co:"Maple Build Co",role:"Heavy Equipment Operator",pl:"tor",type:"Full-time",pay:"C$30–40/hr",cat:"Trades",d:50},
{id:26,co:"Outback Solar",role:"Solar Installer",pl:"syd",type:"Full-time",pay:"A$70–85k",cat:"Trades",d:1.2},
{id:27,co:"Savanna Build",role:"Mason / Bricklayer",pl:"nbo",type:"Contract",pay:"KSh 60–90k/mo",cat:"Trades",d:14},
{id:1,co:"Brightwave",role:"Product Designer",pl:"nyc",remote:1,rw:1,type:"Full-time",pay:"$95\u2013120k",cat:"Design",d:0.3},
{id:2,co:"Northline Logistics",role:"Warehouse Associate",pl:"atl",type:"Full-time",pay:"$19\u201323/hr",cat:"Operations",d:0.8},
{id:3,co:"Pulse Health",role:"Registered Nurse",pl:"mar",type:"Part-time",pay:"$38\u201346/hr",cat:"Healthcare",d:2},
{id:4,co:"Stackly",role:"Frontend Engineer",pl:"aus",remote:1,rw:1,type:"Full-time",pay:"$120\u2013150k",cat:"Tech",d:5},
{id:5,co:"Fresh & Co",role:"Barista & Shift Lead",pl:"dec",type:"Part-time",pay:"$16\u201320/hr",cat:"Hospitality",d:6},
{id:6,co:"Lumen Media",role:"Video Editor",pl:"atl",type:"Contract",pay:"$40\u201355/hr",cat:"Design",d:12},
{id:7,co:"Harbor Bank",role:"Customer Support Rep",pl:"nyc",remote:1,type:"Full-time",pay:"$21\u201326/hr",cat:"Support",d:20},
{id:8,co:"DataForge",role:"Data Analyst",pl:"lon",remote:1,rw:1,type:"Full-time",pay:"\u00a345\u201360k",cat:"Tech",d:29},
{id:9,co:"Eko Fintech",role:"Backend Engineer",pl:"lag",type:"Full-time",pay:"\u20a69\u201314M/yr",cat:"Tech",d:0.5},
{id:10,co:"Savanna Retail",role:"Store Manager",pl:"abv",type:"Full-time",pay:"\u20a64\u20136M/yr",cat:"Operations",d:9},
{id:11,co:"GreenLeaf Clinics",role:"Pharmacist",pl:"nbo",type:"Full-time",pay:"KSh 180\u2013240k/mo",cat:"Healthcare",d:3},
{id:12,co:"Kiez Studio",role:"UX Researcher",pl:"ber",type:"Full-time",pay:"\u20ac60\u201375k",cat:"Design",d:45},
{id:13,co:"Harbour Table",role:"Head Chef",pl:"syd",type:"Full-time",pay:"A$80\u201395k",cat:"Hospitality",d:70},
{id:14,co:"Cloudnine",role:"Support Agent",pl:"blr",type:"Full-time",pay:"\u20b96\u20139 LPA",cat:"Support",d:15},
{id:15,co:"Maple Care",role:"Personal Support Worker",pl:"tor",type:"Part-time",pay:"C$24\u201329/hr",cat:"Healthcare",d:120},
{id:16,co:"Thames Logistics",role:"Delivery Driver",pl:"man",type:"Full-time",pay:"\u00a312\u201314/hr",cat:"Operations",d:1.5},
{id:17,co:"Southern Table",role:"Line Cook",pl:"atl",type:"Full-time",pay:"$17\u201321/hr",cat:"Hospitality",d:40},
{id:18,co:"Peach State Tech",role:"IT Support Specialist",pl:"atl",type:"Full-time",pay:"$55\u201370k",cat:"Tech",d:0.9}
];
JOBS.forEach(function(j,i){var p=PL[j.pl];j.c=G[i%G.length];j.loc=j.remote?"Remote \u00b7 "+(j.rw?"Worldwide":p[2]):place(p)});
var CATS=["All","Trades","Tech","Design","Healthcare","Operations","Hospitality","Support"];
var S={tab:"home",cat:"All",q:"",saved:{},applied:{},uid:null,db:null,theme:"dark"};
var $=function(i){return document.getElementById(i)};

function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
var mq=window.matchMedia("(prefers-color-scheme: dark)");
function applyTheme(){var t=S.theme==="system"?(mq.matches?"dark":"light"):S.theme;document.documentElement.setAttribute("data-theme",t)}
mq.addEventListener&&mq.addEventListener("change",function(){if(S.theme==="system")applyTheme()});
var st=store("hr-theme");if(st==="light"||st==="system"||st==="dark")S.theme=st;
applyTheme();

function toast(m){var t=$("toast");t.textContent=m;t.classList.add("show");setTimeout(function(){t.classList.remove("show")},1600)}
function list(){var tk=qtok();var r=JOBS.filter(function(j){var hay=(j.role+" "+j.co+" "+j.loc+" "+j.cat+" "+j.sk.join(" ")).toLowerCase();return tk.every(function(x){return hay.indexOf(x)>-1})&&(S.cat==="All"||j.cat===S.cat)&&scopeOK(j)&&(!S.remote||j.remote)});if(tk.length)r.sort(function(a,b){return sm(b,tk)-sm(a,tk)});return r}
function ava(j){return '<div class="ava" style="background:linear-gradient(135deg,'+j.c[0]+','+j.c[1]+')">'+j.co[0]+'</div>'}
function chips(){return '<div class="chips">'+CATS.map(function(c){return '<button class="chip'+(S.cat===c?' on':'')+'" data-cat="'+c+'">'+c+'</button>'}).join("")+'</div>'}

function reel(j){
  return '<div class="reel" style="background:linear-gradient(160deg,'+j.c[0]+','+j.c[1]+')"><div class="bar" id="bar'+j.id+'"></div>'+
  '<button class="play" data-play="'+j.id+'" aria-label="Play">▶</button>'+
  '<div class="info"><h3>'+j.role+'</h3><small>'+j.co+' · '+j.loc+' · '+j.pay+' · '+ago(j.d)+'</small><div style="font-size:12px;opacity:.9;margin-top:4px">'+j.sk.slice(0,3).join(" · ")+'</div><a class="wl" href="'+site(j)+'" target="_blank" rel="noopener noreferrer">🌐 Company website ↗</a>'+
  '<div class="row"><button class="btn'+(S.applied[j.id]?' done':'')+'" data-apply="'+j.id+'">'+(S.applied[j.id]?'Already applied ✓':'Easy apply')+'</button>'+
  '<button class="btn alt" data-save="'+j.id+'">'+(S.saved[j.id]?'♥ Saved':'♡ Save')+'</button></div></div></div>';
}
function card(j){
  return '<div class="job"><div class="t"><div style="display:flex;gap:12px">'+ava(j)+'<div><b>'+j.role+'</b><div style="color:var(--mute);font-size:13px">'+j.co+'</div></div></div>'+
  '<button class="save'+(S.saved[j.id]?' on':'')+'" data-save="'+j.id+'" aria-label="Save">'+(S.saved[j.id]?'♥':'♡')+'</button></div>'+
  '<span class="tag">'+j.loc+'</span><span class="tag">'+j.type+'</span><span class="tag">'+j.pay+'</span><span class="tag">🕒 '+ago(j.d)+'</span>'+skTags(j)+
  '<div class="row"><button class="btn'+(S.applied[j.id]?' done':'')+'" data-apply="'+j.id+'">'+(S.applied[j.id]?'Already applied ✓':'Easy apply')+'</button><a class="btn" href="'+site(j)+'" target="_blank" rel="noopener noreferrer">Website ↗</a></div></div>';
}
function search(){return '<input id="q" list="skl" autocomplete="off" placeholder="Search jobs, trades, companies, cities, skills" value="'+S.q.replace(/"/g,"&quot;")+'"><datalist id="skl">'+ALLSK.map(function(s){return '<option value="'+s+'"></option>'}).join("")+'</datalist>'}

var SK={1:["figma","ux design","prototyping","user research"],2:["forklift","inventory","teamwork","safety compliance"],3:["patient care","iv therapy","charting","cpr"],4:["javascript","react","css","typescript"],5:["customer service","espresso","cash handling","teamwork"],6:["premiere pro","after effects","storytelling","color grading"],7:["customer service","communication","crm","problem solving"],8:["sql","excel","python","data visualization"],9:["python","apis","sql","cloud"],10:["team leadership","inventory","sales","customer service"],11:["prescriptions","patient care","compliance","communication"],12:["user research","ux design","interviews","data analysis"],13:["menu planning","food safety","team leadership","inventory"],14:["customer service","communication","crm","english"],15:["patient care","cpr","communication","empathy"],16:["driving license","navigation","time management","customer service"],17:["food safety","teamwork","time management","knife skills"],18:["troubleshooting","networking","windows","customer service"],19:["wiring","circuit troubleshooting","blueprint reading","safety compliance"],20:["pipefitting","plumbing code","leak detection","customer service"],21:["mig welding","tig welding","blueprint reading","safety compliance"],22:["hvac repair","refrigeration","troubleshooting","customer service"],23:["framing","blueprint reading","power tools","measuring"],24:["engine repair","diagnostics","brakes","customer service"],25:["heavy machinery","excavation","safety compliance","teamwork"],26:["solar panels","wiring","roof safety","teamwork"],27:["bricklaying","measuring","blueprint reading","teamwork"]};
var ALLSK=[];
JOBS.forEach(function(j){j.sk=SK[j.id]||[];j.sk.forEach(function(s){if(ALLSK.indexOf(s)<0)ALLSK.push(s)})});
ALLSK.sort();
S.skills=[];
try{var sv0=JSON.parse(store("hr-sk")||"[]");store("hr-sk","")}catch(e){}
function saveSk(){store("hr-sk",JSON.stringify(S.skills))}
function mc(j){return j.sk.filter(function(s){return S.skills.indexOf(s)>-1}).length}
function skTags(j){
  return (S.skills.length?'<div style="font-size:12px;color:var(--acc2);margin-top:8px;font-weight:600">✓ Matches '+mc(j)+' of '+S.skills.length+' of your skills</div>':'')+
  '<div>'+j.sk.map(function(s){return '<span class="tag'+(qhit(s)?' hit':'')+'">'+s+'</span>'}).join("")+'</div>';
}
function skillbar(){
  return '<input id="skill" list="skl" autocomplete="off" placeholder="🧠 Add a skill you have (e.g. SQL, React, CPR)" aria-label="Add a skill"><datalist id="skl">'+ALLSK.map(function(s){return '<option value="'+s+'"></option>'}).join("")+'</datalist>'+
  (S.skills.length?'<div class="chips">'+S.skills.map(function(s){return '<button class="chip on" data-rmskill="'+s+'">'+s+' ✕</button>'}).join("")+'<button class="chip" data-clrskill="1">Clear</button></div>':'<div class="note" style="margin:6px 0 0">Add skills to find jobs that match what you can do.</div>');
}
document.addEventListener("change",function(e){
  if(e.target.id!=="skill")return;
  var v=e.target.value.trim().toLowerCase();if(!v)return;
  var m=ALLSK.filter(function(s){return s===v})[0]||ALLSK.filter(function(s){return s.indexOf(v)>-1})[0];
  if(!m){toast("No jobs list that skill yet");e.target.value="";return}
  if(S.skills.indexOf(m)<0)S.skills.push(m);saveSk();view();
});
S.scope="world";S.home="";S.remote=false;S.per="all";
(function(){try{var o=JSON.parse(store("hr-loc")||"{}");if(o.h&&PL[o.h]){S.home=o.h;S.ll=o.ll||null}if(o.s)S.scope=/^d(15|20|30|35|40|45)$/.test(o.s)?"world":o.s}catch(e){}})();
function saveLoc(){store("hr-loc",JSON.stringify({h:S.home,s:S.scope,ll:S.ll}))}
function ago(d){return d<1?Math.max(1,Math.round(d*24))+"h ago":d<14?Math.round(d)+"d ago":d<60?Math.round(d/7)+"w ago":Math.round(d/30)+"mo ago"}
var LL={atl:[33.749,-84.388],mar:[33.953,-84.550],dec:[33.775,-84.296],aus:[30.267,-97.743],nyc:[40.713,-74.006],lon:[51.507,-0.128],man:[53.481,-2.243],tor:[43.653,-79.383],lag:[6.524,3.379],abv:[9.058,7.495],nbo:[-1.286,36.817],ber:[52.520,13.405],syd:[-33.869,151.209],blr:[12.972,77.595]};
var MI=[5,10,25,50];
function miles(a,b){var R=Math.PI/180,p=a.pop?a:LL[a],q=LL[b],x=Math.sin((q[0]-p[0])*R/2),y=Math.sin((q[1]-p[1])*R/2);return 7918*Math.asin(Math.sqrt(x*x+Math.cos(p[0]*R)*Math.cos(q[0]*R)*y*y))}
function isDist(sc){return /^d\d+$/.test(sc)}
function near(j,sc,hm,ll){return !j.remote&&miles(ll||hm,j.pl)<=Number(sc.slice(1))}
function scopeOK(j){
  var h=PL[S.home];if(S.scope==="world"||!h)return true;var p=PL[j.pl];
  if(isDist(S.scope))return near(j,S.scope,S.home,S.ll);
  if(S.scope==="country")return p[2]===h[2]||!!(j.remote&&j.rw);
  if(j.remote)return false;
  if(S.scope==="region")return p[2]===h[2]&&p[1]===h[1];
  return j.pl===S.home;
}
function locbar(){
  var sc=[["world","🌍 Worldwide"],["country","Nationwide"],["region","My region"],["local","Local"]];
  var o=Object.keys(PL).map(function(k){return '<option value="'+place(PL[k])+'"></option>'+ZP[k].map(function(z){return '<option value="'+z+'" label="'+place(PL[k])+'"></option>'}).join("")}).join("");
  return '<input id="loc" list="locs" autocomplete="off" placeholder="📍 Enter city or ZIP / postal code" aria-label="My location" value="'+(S.home?place(PL[S.home]):"")+'"><datalist id="locs">'+o+'</datalist><select id="dist" aria-label="Distance" style="margin-top:8px"><option value="">Any distance</option>'+MI.map(function(n){return '<option value="d'+n+'"'+(S.scope==="d"+n?' selected':'')+'>Within '+n+' miles</option>'}).join("")+'</select><div class="chips"><button class="chip'+(S.remote?' on':'')+'" data-remote="1">Remote only</button>'+sc.slice().reverse().map(function(s){return '<button class="chip'+(S.scope===s[0]?' on':'')+'" data-scope="'+s[0]+'">'+s[1]+'</button>'}).join("")+'</div>'+(S.scope!=="world"&&!S.home?'<div class="note">Choose your location above to use this filter. Showing all jobs for now.</div>':'');
}
var BK=[["day","Past 24 hours"],["week","Past week"],["month","Past month"],["old","Over a month"]];
function bucket(d){return d<=1?"day":d<=7?"week":d<=30?"month":"old"}
function recentView(){
  var h=search()+locbar()+chips()+'<div class="chips">'+[["all","All dates"]].concat(BK).map(function(b){return '<button class="chip'+(S.per===b[0]?' on':'')+'" data-per="'+b[0]+'">'+b[1]+'</button>'}).join("")+'</div>',l=list();
  BK.forEach(function(b){if(S.per!=="all"&&S.per!==b[0])return;
    var g=l.filter(function(j){return bucket(j.d)===b[0]}).sort(function(x,y){return x.d-y.d});
    h+='<h2>'+b[1]+' <span style="color:var(--mute);font-size:14px">('+g.length+')</span></h2>'+(g.length?g.map(card).join(""):'<div class="empty">No postings in this period.</div>')});
  return h;
}
var ZP={atl:["30301","30303","30308","30309","30318","30324"],mar:["30060","30062","30064","30067"],dec:["30030","30032","30033"],aus:["78701","78702","78704"],nyc:["10001","10002","10011","10019"],lon:["SW1A","EC1A","E1","N1"],man:["M60","M13","M14","M15"],tor:["M5V","M5H","M4W"],lag:["100001","101233"],abv:["900001","900211"],nbo:["00100","00200"],ber:["10115","10117"],syd:["2000","2010"],blr:["560001","560034"]};
function findPlace(v){
  var ks=Object.keys(PL),cs=[v,v.replace(/\s+/g,"")].concat(v.split(/[\s,]+/)),i,j,k,c,n,low;
  for(i=0;i<cs.length;i++){c=cs[i];if(!c)continue;
    n=c.toUpperCase().replace(/\s+/g,"").replace(/^(\d{5})-\d{4}$/,"$1");low=c.toLowerCase();
    for(j=0;j<ks.length;j++){k=ks[j];
      if(ZP[k].some(function(z){return n===z||(/[A-Z]/.test(z)&&n.length>z.length&&n.indexOf(z)===0)}))return k;
      if(low===PL[k][0].toLowerCase()||low===place(PL[k]).toLowerCase())return k}}
  for(i=0;i<cs.length;i++){low=(cs[i]||"").toLowerCase();if(low.length<3)continue;
    for(j=0;j<ks.length;j++)if(PL[ks[j]][0].toLowerCase().indexOf(low)===0)return ks[j]}
  return "";
}
document.addEventListener("change",function(e){
  if(e.target.id==="dist"){S.scope=e.target.value||"world";if(e.target.value)S.remote=false;saveLoc();view();return}
  if(e.target.id!=="loc")return;
  var v=e.target.value.trim();
  S.ll=null;if(!v){S.home=""}else{var k=findPlace(v);if(!k){toast("No match yet. Try a listed city or ZIP code");e.target.value=S.home?place(PL[S.home]):"";return}S.home=k;if(S.scope==="world")S.scope="local"}
  saveLoc();view();
});
var KEY="hr-app-guest";
function loadLocal(){try{var o=JSON.parse(store(KEY)||"{}");for(var k in o)if(!S.applied[k])S.applied[k]=o[k]}catch(e){}}
function saveLocal(){store(KEY,JSON.stringify(S.applied))}
function refresh(){var a=document.activeElement;if(a&&a.id==="q")return;view()}
loadLocal();
try{S.saved=JSON.parse(store("hr-saved")||"{}")||{}}catch(e){}
async function initAccount(){
  try{
    var user=await window.claude.use("user"),db=await window.claude.use("db");
    if(!user||!db)return;
    var uid=await user.id();if(!uid)return;
    S.uid=uid;S.db=db;KEY="hr-app-"+uid;S.applied={};loadLocal();refresh();
    db.collection("data/users/"+uid).onSnapshot(function(snap){
      snap.docs.forEach(function(d){var x=d.data();if(x&&x.kind==="application"&&x.jobId!=null)S.applied[x.jobId]={at:x.at,sent:!!x.sent}});
      saveLocal();refresh();
    },function(){});
  }catch(e){}
}
if(window.claude&&window.claude.use)initAccount();
function canApply(id){var a=S.applied[id];return !a||!!(APPLY_URL&&!a.sent)}
function sendApp(id,n,em,ph,note,res,done){
  var j=JOBS.filter(function(x){return x.id==id})[0],fd=new FormData(),r=S.resumes.filter(function(x){return x.name===res}).pop();
  var data={jobId:id,role:j.role,company:j.co,name:n,email:em,phone:ph,note:note};
  for(var k in data)fd.append(k,data[k]);
  function post(){fetch(APPLY_URL,{method:"POST",body:fd,headers:{Accept:"application/json"}}).then(function(x){done(x.ok)}).catch(function(){done(false)})}
  if(!r)return post();
  getBlob(r.key,function(b){if(!b)return done(false);fd.append("resume",b,r.name);post()});
}
function recordApp(id,n,em,note,vid,res,ph,sent){
  var at=Date.now();S.applied[id]={at:at,sent:!!sent};saveLocal();
  if(S.db&&S.uid){S.db.collection("data/users/"+S.uid).doc("app_"+id).set({kind:"application",jobId:Number(id),at:at,name:n,email:em,phone:ph||"",note:note,video:!!vid,resume:res||"",status:sent?"Submitted":"Not sent",sent:!!sent}).catch(function(){toast("Saved on this device only")})}
}
function appCard(j){
  var a=S.applied[j.id],dt=a&&a.at?new Date(a.at).toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"}):"";
  return '<div class="job"><div class="t"><div style="display:flex;gap:12px">'+ava(j)+'<div><b>'+j.role+'</b><div style="color:var(--mute);font-size:13px">'+j.co+'</div></div></div><span class="tag" style="background:var(--acc2);color:#fff;height:fit-content">'+(a&&a.sent?"Submitted":"Not sent")+'</span></div>'+
  '<span class="tag">'+j.loc+'</span><span class="tag">'+j.type+'</span>'+(dt?'<span class="tag">Applied '+dt+'</span>':'')+
  '<div class="row"><button class="btn done" data-apply="'+j.id+'">Already applied ✓</button><a class="btn" href="'+site(j)+'" target="_blank" rel="noopener noreferrer">Website ↗</a></div></div>';
}
S.resumes=[];
try{var rl=JSON.parse(store("hr-resumes")||"null");if(Array.isArray(rl))S.resumes=rl;else{var rs=JSON.parse(store("hr-resume")||"null");if(rs&&rs.name){rs.key="resume";S.resumes=[rs];saveResumes();store("hr-resume","")}}}catch(e){}
function saveResumes(){store("hr-resumes",JSON.stringify(S.resumes))}
function fsize(n){return n<1048576?Math.max(1,Math.round(n/1024))+" KB":(n/1048576).toFixed(1)+" MB"}
function idb(cb){try{var r=indexedDB.open("adora",1);r.onupgradeneeded=function(){r.result.createObjectStore("f")};r.onsuccess=function(){cb(r.result)};r.onerror=function(){cb(null)}}catch(e){cb(null)}}
function saveFile(key,file,done){idb(function(db){if(!db)return done(false);try{var t=db.transaction("f","readwrite");t.objectStore("f").put(file,key);t.oncomplete=function(){done(true)};t.onerror=function(){done(false)}}catch(e){done(false)}})}
function delFile(key,done){idb(function(db){if(!db)return done();try{var t=db.transaction("f","readwrite");t.objectStore("f").delete(key);t.oncomplete=done;t.onerror=done}catch(e){done()}})}
function profForm(){
  var p=prof();
  return '<div class="sec"><b>Your details</b><p>Used to prefill your applications. Stored on this device.</p>'+
  '<label>Full name</label><input id="pn" autocomplete="name" value="'+esc(p.n)+'">'+
  '<label>Email</label><input id="pe" type="email" autocomplete="email" value="'+esc(p.e)+'">'+
  '<label>Phone (optional)</label><input id="pp" type="tel" autocomplete="tel" value="'+esc(p.p)+'"></div>';
}
function resumeSec(){
  var add='<input id="rf" type="file" accept=".pdf,.doc,.docx,.txt" class="vh">';
  return '<div class="sec"><b>My Resumes</b><p>Optional. PDF, Word or text files, up to 5 MB each. Kept privately on this device. You never need a resume to apply.</p>'+
  S.resumes.map(function(r){return '<div class="file"><span style="font-size:26px">📄</span><div style="flex:1;min-width:0"><b>'+esc(r.name)+'</b><div class="note" style="margin:0">'+fsize(r.size)+' · added '+new Date(r.at).toLocaleDateString()+'</div></div><button class="btn alt2" style="flex:none" data-rmres="'+r.key+'" aria-label="Remove '+esc(r.name)+'">Remove</button></div>'}).join("")+
  '<div class="row"><label class="btn up pick">'+(S.resumes.length?'⬆ Add another resume':'⬆ Upload resume')+add+'</label></div></div>';
}
document.addEventListener("change",function(e){
  var id=e.target.id;
  if(id==="pn"||id==="pe"||id==="pp"){var p=prof();p[id==="pn"?"n":id==="pe"?"e":"p"]=e.target.value.trim();store("hr-prof",JSON.stringify(p));toast("Details saved");return}
  if(id!=="rf"&&id!=="arf")return;
  var f=e.target.files&&e.target.files[0];if(!f)return;
  if(!/\.(pdf|docx?|txt)$/i.test(f.name)){toast("Please choose a PDF, Word or text file");e.target.value="";return}
  if(f.size>5*1024*1024){toast("That file is over 5 MB");e.target.value="";return}
  var key="resume-"+Date.now();saveFile(key,f,function(ok){if(!ok){toast("Could not store the file on this device");return}e.target.value="";S.resumes.push({key:key,name:f.name,size:f.size,at:Date.now()});saveResumes();toast("Resume uploaded");view();if($("rsl"))$("rsl").innerHTML=resumeField()});
});
var REC=null;S.audio=null;S.audOpen=false;S.aurl=null;
try{var au=JSON.parse(store("hr-audio")||"null");if(au&&au.size)S.audio=au}catch(e){}
function saveBlob(k,b,done){idb(function(db){if(!db)return done(false);try{var t=db.transaction("f","readwrite");t.objectStore("f").put(b,k);t.oncomplete=function(){done(true)};t.onerror=function(){done(false)}}catch(e){done(false)}})}
function getBlob(k,cb){idb(function(db){if(!db)return cb(null);try{var r=db.transaction("f").objectStore("f").get(k);r.onsuccess=function(){cb(r.result||null)};r.onerror=function(){cb(null)}}catch(e){cb(null)}})}
function delBlob(k,done){idb(function(db){if(!db)return done();try{var t=db.transaction("f","readwrite");t.objectStore("f").delete(k);t.oncomplete=done;t.onerror=done}catch(e){done()}})}
function finishAudio(b,dur,name){
  if(!b||!b.size){toast("Nothing was recorded");view();return}
  saveBlob("audio",b,function(ok){if(!ok){toast("Could not store the audio on this device");view();return}
    S.audio={size:b.size,at:Date.now(),dur:dur||0,name:name||"Recorded intro"};store("hr-audio",JSON.stringify(S.audio));S.audOpen=false;toast("Audio intro saved");view()})
}
function startRec(){
  if(!navigator.mediaDevices||!window.MediaRecorder){toast("Recording is not supported here. Upload an audio file instead");return}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
    var ch=[],mr=new MediaRecorder(st),t0=Date.now(),iv;
    mr.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data)};
    mr.onstop=function(){clearInterval(iv);st.getTracks().forEach(function(t){t.stop()});REC=null;finishAudio(new Blob(ch,{type:mr.mimeType||"audio/webm"}),Math.round((Date.now()-t0)/1000),"Recorded intro")};
    REC={mr:mr};mr.start();
    iv=setInterval(function(){var s=Math.round((Date.now()-t0)/1000),el=$("rtime");if(el)el.textContent=s+"s / 60s";if(s>=60)stopRec()},500);
    view();
  }).catch(function(){toast("Microphone access was blocked. You can upload an audio file instead")});
}
function stopRec(){if(REC&&REC.mr&&REC.mr.state!=="inactive")REC.mr.stop()}
function audioSec(){
  if(!S.audOpen&&!S.audio&&!REC)return "";
  var a=S.audio,h='<div class="sec"><b>Audio intro</b><p>Optional. Record up to 60 seconds, or upload an audio file (up to 10 MB). Kept privately on this device.</p>';
  if(REC){h+='<div class="file"><span style="font-size:26px">🔴</span><div><b>Recording...</b><div class="note" id="rtime" style="margin:0">0s / 60s</div></div></div><div class="row"><button class="btn" data-recstop="1">■ Stop and save</button></div>'}
  else{
    if(a)h+='<audio id="aplayer" controls style="width:100%;margin:6px 0 8px"></audio><div class="note" style="margin:0 0 10px">'+esc(a.name||"Audio intro")+' · '+fsize(a.size)+' · added '+new Date(a.at).toLocaleDateString()+'</div>';
    h+='<div class="row"><button class="btn" data-recstart="1">🎙 '+(a?'Record again':'Record now')+'</button><label class="btn up">Upload file<input id="af" type="file" accept="audio/*" hidden></label></div>'+
    (a?'<div class="row"><button class="btn alt2" data-rmaud="1">Remove audio intro</button></div>':'<div class="row"><button class="btn alt2" data-closeaud="1">Cancel</button></div>');
  }
  return h+'</div>';
}
function hookAudio(){
  var a=$("aplayer");if(!a||!S.audio)return;
  getBlob("audio",function(b){if(!b)return;if(S.aurl)URL.revokeObjectURL(S.aurl);S.aurl=URL.createObjectURL(b);a.onerror=function(){toast("This browser could not play the saved audio")};a.src=S.aurl})
}
document.addEventListener("change",function(e){
  if(e.target.id!=="af")return;
  var f=e.target.files&&e.target.files[0];if(!f)return;
  if(f.type&&f.type.indexOf("audio")!==0){toast("Please choose an audio file");e.target.value="";return}
  if(f.size>10*1024*1024){toast("That file is over 10 MB");e.target.value="";return}
  finishAudio(f,0,f.name);
});
function qtok(){return S.q.toLowerCase().split(/[\s,]+/).filter(Boolean)}
function sm(j,tk){return tk.filter(function(x){return j.sk.some(function(s){return s.indexOf(x)>-1})}).length}
function qhit(s){return qtok().some(function(x){return x.length>1&&s.indexOf(x)>-1})}
S.alerts=[];S.draft=null;S.openAlert=null;S.newIds=[];
try{var ja=JSON.parse(store("hr-alerts")||"[]");if(Array.isArray(ja))S.alerts=ja}catch(e){}
function saveAlerts(){store("hr-alerts",JSON.stringify(S.alerts))}
function findAlert(id){return S.alerts.filter(function(a){return String(a.id)===String(id)})[0]}
function scopeFor(j,sc,hm,ll){
  if(sc==="world")return true;if(sc==="remote")return !!j.remote;
  var h=PL[hm];if(!h)return true;var p=PL[j.pl];
  if(isDist(sc))return near(j,sc,hm,ll);
  if(sc==="country")return p[2]===h[2]||!!(j.remote&&j.rw);
  if(j.remote)return false;
  if(sc==="region")return p[2]===h[2]&&p[1]===h[1];
  return j.pl===hm;
}
function alertOK(a,j){
  var ph=(a.kw||"").toLowerCase().split(",").map(function(x){return x.trim()}).filter(Boolean);
  var hay=(j.role+" "+j.co+" "+j.loc+" "+j.cat+" "+j.sk.join(" ")).toLowerCase();
  if(ph.length&&!ph.some(function(p){return hay.indexOf(p)>-1}))return false;
  if(a.cat&&a.cat!=="All"&&j.cat!==a.cat)return false;
  if(a.age&&j.d>a.age)return false;
  return scopeFor(j,a.scope,a.place,a.ll);
}
function amatch(a){return JOBS.filter(function(j){return alertOK(a,j)}).sort(function(x,y){return x.d-y.d})}
function newCount(){var n=0;S.alerts.forEach(function(a){if(a.on)n+=amatch(a).filter(function(j){return a.seen.indexOf(j.id)<0}).length});return n}
function updBadge(){var b=$("bdg");if(!b)return;var n=newCount();b.textContent=n>9?"9+":n;b.style.display=n?"block":"none"}
function asum(a){
  var p=[],sc={world:"Worldwide",remote:"Remote only"},pl=PL[a.place];
  if(a.kw)p.push('"'+a.kw+'"');
  if(a.cat&&a.cat!=="All")p.push(a.cat);
  p.push(isDist(a.scope)&&pl?"Within "+a.scope.slice(1)+" miles of "+place(pl):a.scope==="country"&&pl?"Nationwide in "+pl[2]:a.scope==="region"&&pl?"Region of "+place(pl):a.scope==="local"&&pl?"Near "+place(pl):(sc[a.scope]||"Worldwide"));
  if(a.age)p.push("posted in the "+({1:"past 24 hours",7:"past week",30:"past month"}[a.age]||"past "+a.age+" days"));
  return p.join(" · ");
}
function addAlert(){
  var kw=$("al-kw").value.trim(),cat=$("al-cat").value,sc=$("al-scope").value,pl=$("al-place").value,age=Number($("al-age").value)||0,nm=$("al-name").value.trim();
  if(!kw&&cat==="All"&&sc==="world"&&!age){toast("Add at least one preference");return}
  if((sc==="country"||sc==="region"||sc==="local"||isDist(sc))&&!pl){toast("Choose a city for that location option");return}
  var a={id:Date.now(),name:"",kw:kw,cat:cat,scope:sc,place:pl,age:age,on:true,seen:[]};
  a.name=nm||(kw?kw.split(",")[0].trim()+" jobs":cat!=="All"?cat+" jobs":"My alert");
  if(S.ll&&pl===S.home)a.ll=S.ll;S.alerts.push(a);saveAlerts();S.draft=null;S.openAlert=null;toast("Alert created");view();
}
function setNear(k,ll){
  var sc="d"+($("ndist")?$("ndist").value:25);S.home=k;S.ll=ll;S.scope=sc;S.remote=false;saveLoc();
  S.alerts=S.alerts.filter(function(a){return a.id!=="near"});
  S.alerts.unshift({id:"near",name:"Jobs near me",kw:"",cat:"All",scope:sc,place:k,ll:ll,age:0,on:true,seen:[]});
  saveAlerts();toast("Alert set for jobs near you");view();
}
function useDevice(){
  if(!navigator.geolocation){toast("Location isn't available. Enter your address instead");return}
  toast("Finding your location…");
  navigator.geolocation.getCurrentPosition(function(p){
    var ll=[p.coords.latitude,p.coords.longitude],k=Object.keys(LL).sort(function(a,b){return miles(ll,a)-miles(ll,b)})[0];
    if(miles(ll,k)>100){toast("No listed jobs within 100 miles of you yet");return}
    setNear(k,ll);
  },function(){toast("Couldn't get your location. Enter your address instead")},{timeout:10000});
}
function addrPlace(v){
  var z=v.trim().match(/\b(\d{5})(-\d{4})?$/),ks=Object.keys(PL),parts=v.split(",").map(function(x){return x.trim()}),i,j,k,c,rest,st;
  if(z)for(j=0;j<ks.length;j++)if(ZP[ks[j]].indexOf(z[1])>-1)return ks[j];
  for(i=parts.length-1;i>=(parts.length>1?1:0);i--)for(j=0;j<ks.length;j++){
    k=ks[j];c=PL[k][0].toLowerCase();
    if(parts[i].toLowerCase()!==c&&parts[i].toLowerCase().indexOf(c+" ")!==0)continue;
    rest=(parts[i].slice(c.length)+" "+(parts[i+1]||"")).trim();st=rest.match(/^([A-Z]{2})\b/);
    if(st&&PL[k][2]==="United States"&&st[1]!==PL[k][1])continue;
    return k;
  }
  return "";
}
function nearSec(){
  return '<div class="sec"><b>Alerts near you</b><p>Use your device location or home address. Saved only on this device.</p>'+
  '<label>Distance</label><select id="ndist">'+MI.map(function(n){return '<option value="'+n+'"'+(S.scope==="d"+n||(!isDist(S.scope)&&n===25)?' selected':'')+'>Within '+n+' miles</option>'}).join("")+'</select>'+
  '<div class="row"><button class="btn" data-geo="1">📍 Use my current location</button></div>'+
  '<label for="addr">Or home address</label><input id="addr" autocomplete="street-address" placeholder="Street, city, state ZIP" value="'+esc(store("hr-addr"))+'">'+
  '<div class="row"><button class="btn alt2" data-saveaddr="1">Use this address</button></div></div>';
}
function alertsView(){
  var dr=S.draft||{kw:"",cat:"All",scope:"world",place:S.home||"",age:0};
  function opt(v,t,cur){return '<option value="'+v+'"'+(String(cur)===String(v)?' selected':'')+'>'+t+'</option>'}
  var h='<h2>Job alerts</h2><div class="note">Tell Adora what you are looking for. New matching jobs are flagged here and on the 🔔 bell. Alerts are saved on this device.</div>'+nearSec()+
  '<div class="sec"><b>Create an alert</b><datalist id="skl">'+ALLSK.map(function(s){return '<option value="'+s+'"></option>'}).join("")+'</datalist>'+
  '<label>Alert name (optional)</label><input id="al-name" placeholder="e.g. Remote React jobs">'+
  '<label>Keywords or skills (separate with commas)</label><input id="al-kw" list="skl" autocomplete="off" value="'+esc(dr.kw)+'" placeholder="e.g. react, sql, electrician">'+
  '<label>Category</label><select id="al-cat">'+CATS.map(function(c){return opt(c,c==="All"?"Any category":c,dr.cat)}).join("")+'</select>'+
  '<label>Where</label><select id="al-scope">'+[["world","Worldwide"],["country","Nationwide"],["region","My region"],["local","Local"],["remote","Remote only"]].concat(MI.map(function(n){return ["d"+n,"Within "+n+" miles"]})).map(function(s){return opt(s[0],s[1],dr.scope)}).join("")+'</select>'+
  '<label>Location (for any option except Worldwide and Remote)</label><select id="al-place">'+opt("","Choose a city",dr.place)+Object.keys(PL).map(function(k){return opt(k,place(PL[k]),dr.place)}).join("")+'</select>'+
  '<label>Posted within</label><select id="al-age">'+[[0,"Any time"],[1,"Past 24 hours"],[7,"Past week"],[30,"Past month"]].map(function(s){return opt(s[0],s[1],dr.age)}).join("")+'</select>'+
  '<div class="row"><button class="btn" data-addalert="1">🔔 Create alert</button></div></div>'+
  '<h2>Your alerts ('+S.alerts.length+')</h2>';
  if(!S.alerts.length)h+='<div class="empty">No alerts yet. Create one above, or tap 🔔 on the Jobs tab.</div>';
  S.alerts.forEach(function(a){
    var m=amatch(a),nw=m.filter(function(j){return a.seen.indexOf(j.id)<0}).length,open=S.openAlert===String(a.id);
    h+='<div class="job"><div class="t"><b>'+esc(a.name)+'</b>'+(a.on?(nw?'<span class="tag" style="background:var(--acc);color:#fff">'+nw+' new</span>':''):'<span class="tag">Paused</span>')+'</div>'+
    '<div class="note" style="margin:6px 0 4px">'+esc(asum(a))+'</div><span class="tag">'+m.length+' match'+(m.length===1?'':'es')+'</span>'+
    '<div class="row"><button class="btn" data-viewal="'+a.id+'">'+(open?'Hide':'View matches')+'</button><button class="btn alt2" data-togal="'+a.id+'">'+(a.on?'Pause':'Resume')+'</button><button class="btn alt2" data-delal="'+a.id+'">Delete</button></div></div>';
    if(open)h+=m.length?m.map(function(j){return (S.newIds.indexOf(j.id)>-1?'<div class="note" style="color:var(--acc2);font-weight:700;margin:0 0 4px">● NEW</div>':'')+card(j)}).join(""):'<div class="empty">No matching jobs right now.</div>';
  });
  return h;
}
function site(j){return j.url||"https://example.com/"+j.co.toLowerCase().replace(/[^a-z0-9]+/g,"-")}
function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}
function prof(){try{return JSON.parse(store("hr-prof")||"{}")||{}}catch(e){return {}}}
function resumeField(){
  var n=S.resumes.length;
  return (n?'<select id="aresume" aria-label="Resume to attach">'+S.resumes.map(function(r,i){return '<option value="'+esc(r.name)+'"'+(i===n-1?' selected':'')+'>'+esc(r.name)+'</option>'}).join("")+'<option value="">Don’t attach a resume</option></select>':'')+
  '<label class="pick">'+(n?'Upload another resume':'📄 Upload resume')+'<input id="arf" type="file" accept=".pdf,.doc,.docx,.txt" class="vh"></label>'+
  '<div style="color:var(--mute);font-size:12px;margin-top:4px">PDF, Word or text, up to 5 MB. '+(APPLY_URL?'Sent with your application.':'Kept on this device; the file isn’t sent to the employer yet.')+'</div>';
}
function closeSheet(){$("sheet").innerHTML=""}
function openSheet(id){
  var j=JOBS.filter(function(x){return x.id==id})[0],p=prof();
  $("sheet").innerHTML='<div class="ov" id="ov"><div class="sh"><div style="display:flex;gap:12px;align-items:center">'+ava(j)+'<div><b>Apply: '+j.role+'</b><div style="color:var(--mute);font-size:13px">'+j.co+' · '+j.loc+'</div></div></div>'+
  '<div class="note" style="margin:10px 0 0">No video or resume needed. Just your name and email.</div>'+
  '<label>Full name</label><input id="an" autocomplete="name" value="'+esc(p.n)+'">'+
  '<label>Email</label><input id="ae" type="email" autocomplete="email" value="'+esc(p.e)+'">'+
  '<label for="aph">Phone number (optional)</label><input id="aph" type="tel" autocomplete="tel" value="'+esc(p.p||"")+'">'+
  '<label>Note to employer (optional)</label><input id="am" placeholder="Why you are a great fit">'+
  
  '<label>Resume (optional)</label><div id="rsl">'+resumeField()+'</div>'+
  '<label class="ck"><input type="checkbox" id="ar" checked> Remember my details for next time</label>'+
  '<div class="row"><button class="btn alt2" data-close="1">Cancel</button><button class="btn" data-submit="'+j.id+'">Apply</button></div>'+
  '<a class="wl" href="'+site(j)+'" target="_blank" rel="noopener noreferrer">Or visit the company website ↗</a></div></div>';
}
function view(){
  var h="",m=$("main");
  if(S.tab==="home"){
    var l=list();
    h=search()+locbar()+chips()+(l.length?l.map(reel).join(""):'<div class="empty">No jobs match.</div>');
  }else if(S.tab==="jobs"){
    var l2=list();
    h=search()+locbar()+chips()+'<h2>'+l2.length+' open jobs</h2><button class="btn alt2" style="width:100%;margin:-4px 0 12px" data-mkalert="1">🔔 Create an alert for this search</button>'+(l2.length?l2.map(card).join(""):'<div class="empty">No jobs match.</div>');
  }else if(S.tab==="resume"){h=''+resumeSec();
  }else if(S.tab==="alerts"){h=alertsView();
  }else if(S.tab==="recent"){
    h=recentView();
  }else if(S.tab==="applied"){
    var ap=JOBS.filter(function(j){return S.applied[j.id]}).sort(function(a,b){return ((S.applied[b.id]&&S.applied[b.id].at)||0)-((S.applied[a.id]&&S.applied[a.id].at)||0)});
    h='<h2>Jobs applied for ('+ap.length+')</h2><div class="note">'+(S.uid?'Saved to your account. These jobs stay marked as already applied.':'Saved on this device. Open this app while signed in to claude.ai to keep it with your account.')+'</div>'+(ap.length?ap.map(appCard).join(""):'<div class="empty">No applications yet. Tap Easy apply on any job.</div>');
  }else if(S.tab==="saved"){
    var s=JOBS.filter(function(j){return S.saved[j.id]});
    h='<h2>Saved jobs</h2>'+(s.length?s.map(card).join(""):'<div class="empty">Tap ♡ on a job to save it here.</div>');
  }else{
    var n=Object.keys(S.applied).length,sv=Object.keys(S.saved).length;
    h='<h2>Profile</h2><div class="sec"><div style="display:flex;gap:12px;align-items:center"><div class="ava" style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,var(--acc),var(--acc2))">'+esc((prof().n||"Y").charAt(0).toUpperCase())+'</div><div><b>'+(esc(prof().n)||"Your profile")+'</b><div style="color:var(--mute);font-size:13px">Applying never requires a video or audio intro. Add one only if you like</div></div></div>'+
    '<div class="row"><button class="btn" data-audopen="1">🎙 '+(S.audio?'Manage audio intro':'Add optional audio intro')+'</button></div></div>'+audioSec()+profForm()+resumeSec()+
    '<div class="sec"><b>'+n+'</b> applied · <b>'+sv+'</b> saved</div>'+
    '<div class="sec"><b>Job alerts</b><p>Get flagged when new jobs match your skills, trade and location.</p><div class="row"><button class="btn" data-tab="alerts">🔔 Manage job alerts ('+S.alerts.length+')</button></div></div>'+
    '<div class="sec"><b>Appearance</b><p>Dark is the default. Choose Light, or follow your device.</p><div class="seg">'+
    ["dark","light","system"].map(function(t){return '<button class="'+(S.theme===t?'on':'')+'" data-theme="'+t+'">'+t[0].toUpperCase()+t.slice(1)+'</button>'}).join("")+'</div></div>';
  }
  m.innerHTML=h;hookAudio();updBadge();
  var q=$("q");if(q){q.addEventListener("input",function(){S.q=q.value;var p=q.selectionStart;view();var q2=$("q");q2.focus();q2.setSelectionRange(p,p)})}
  var T=[["home","▶","Home"],["jobs","💼","Jobs"],["recent","🕒","Recent"],["applied","✓","Applied"],["saved","♥","Saved"],["resume","📄","My Resumes"],["me","👤","Profile"]];
  $("nav").innerHTML=T.map(function(t){return '<button class="'+(S.tab===t[0]?'on':'')+'" data-tab="'+t[0]+'"><span>'+t[1]+'</span>'+t[2]+'</button>'}).join("");
}

document.addEventListener("click",function(e){
  if(e.target.id==="ov"){closeSheet();return}
  var b=e.target.closest("button");if(!b)return;var d=b.dataset;
  if(d.tab){if(REC)stopRec();S.tab=d.tab;view();$("main").scrollTop=0}
  else if(d.mkalert){S.draft={kw:S.q,cat:S.cat,scope:(S.scope==="world"&&S.remote)?"remote":S.scope,place:S.home,age:0};S.tab="alerts";view();$("main").scrollTop=0}
  else if(d.addalert){addAlert()}
  else if(d.viewal){if(S.openAlert===d.viewal){S.openAlert=null}else{S.openAlert=d.viewal;var al1=findAlert(d.viewal);if(al1){var m1=amatch(al1);S.newIds=m1.filter(function(j){return al1.seen.indexOf(j.id)<0}).map(function(j){return j.id});m1.forEach(function(j){if(al1.seen.indexOf(j.id)<0)al1.seen.push(j.id)});saveAlerts()}}view()}
  else if(d.togal){var al2=findAlert(d.togal);if(al2){al2.on=!al2.on;saveAlerts();toast(al2.on?"Alert resumed":"Alert paused")}view()}
  else if(d.delal){S.alerts=S.alerts.filter(function(a){return String(a.id)!==d.delal});if(S.openAlert===d.delal)S.openAlert=null;saveAlerts();toast("Alert deleted");view()}
  else if(d.audopen){S.audOpen=true;view()}
  else if(d.closeaud){S.audOpen=false;view()}
  else if(d.recstart){startRec()}
  else if(d.recstop){stopRec()}
  else if(d.rmaud){delBlob("audio",function(){S.audio=null;S.audOpen=false;store("hr-audio","");toast("Audio intro removed");view()})}
  else if(d.rmres){delFile(d.rmres,function(){S.resumes=S.resumes.filter(function(x){return x.key!==d.rmres});saveResumes();toast("Resume removed");view()})}
  else if(d.gohome){S.tab="home";if(REC)stopRec();S.cat="All";S.q="";S.scope="world";S.home="";S.ll=null;S.remote=false;S.per="all";S.skills=[];saveLoc();saveSk();closeSheet();view();$("main").scrollTop=0}
  else if(d.geo){useDevice()}
  else if(d.saveaddr){var ad=$("addr").value.trim(),ak=addrPlace(ad);if(!ak){toast("We don't cover that city or ZIP code yet");return}store("hr-addr",ad);setNear(ak,null)}
  else if(d.rmskill){S.skills=S.skills.filter(function(x){return x!==d.rmskill});saveSk();view()}
  else if(d.clrskill){S.skills=[];saveSk();view()}
  else if(d.scope){S.scope=d.scope;saveLoc();view()}
  else if(d.remote){S.remote=!S.remote;if(S.remote&&isDist(S.scope)){S.scope="world";saveLoc()}view()}
  else if(d.per){S.per=d.per;view()}
  else if(d.cat){S.cat=d.cat;view()}
  else if(d.theme){S.theme=d.theme;store("hr-theme",d.theme);applyTheme();view()}
  else if(d.save){var i=d.save;if(S.saved[i]){delete S.saved[i];toast("Removed from saved")}else{S.saved[i]=1;toast("Job saved")}store("hr-saved",JSON.stringify(S.saved));view()}
  else if(d.apply){if(!canApply(d.apply))toast("You already applied");else openSheet(d.apply)}
  else if(d.close){closeSheet()}
  else if(d.submit){var n=$("an").value.trim(),em=$("ae").value.trim();if(!n||!/^\S+@\S+\.\S+$/.test(em)){toast("Enter your name and a valid email");return}
    if($("ar").checked)(function(){var p=prof();p.n=n;p.e=em;p.p=$("aph").value.trim();store("hr-prof",JSON.stringify(p))})();if(!canApply(d.submit)){closeSheet();toast("You already applied");return}
    var id=d.submit,ph=$("aph").value.trim(),note=$("am").value.trim(),res=$("aresume")?$("aresume").value:"";
    var finish=function(sent){recordApp(id,n,em,note,false,res,ph,sent);closeSheet();toast(sent?"Application sent!":"Saved on this device. Not sent to the employer");view()};
    if(!APPLY_URL){finish(false);return}
    b.disabled=true;sendApp(id,n,em,ph,note,res,function(ok){if(ok)finish(true);else{b.disabled=false;toast("Couldn't send. Please try again")}})}
  else if(d.play){var bar=$("bar"+d.play),w=0;b.style.display="none";var iv=setInterval(function(){w+=2;if(bar)bar.style.width=w+"%";if(w>=100){clearInterval(iv);b.style.display="";if(bar)bar.style.width="0"}},120)}
  else if(d.toast){toast(d.toast)}
});
view();
