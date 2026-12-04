var W=["AI","the cloud","smart devices","5G","AR and VR","cybersecurity","blockchain"],wi=0,ci=0,del=false,tw=document.getElementById("tw");
function ty(){var w=W[wi];ci+=del?-1:1;tw.textContent=w.slice(0,ci);var d=del?45:90;if(!del&&ci===w.length){del=true;d=1300}else if(del&&ci===0){del=false;wi=(wi+1)%W.length;d=300}setTimeout(ty,d)}ty();
var m="AI ✦ CLOUD ✦ IoT ✦ 5G ✦ AR/VR ✦ CYBERSECURITY ✦ BLOCKCHAIN ✦ ";document.getElementById("mq").textContent=m+m+m+m;
var T=[["🤖","AI","Systems that learn from data to write, code, translate, and analyze.","Speeds up research, but must be used honestly."],
["☁️","Cloud","Storage and software delivered over the internet.","Lets us collaborate and access files anywhere."],
["📡","IoT","Everyday devices connected online, like watches and sensors.","Shows how data is collected, and why privacy matters."],
["📶","5G","Faster mobile networks with lower delay.","Smoother online classes where coverage exists."],
["🥽","AR / VR","Digital layers or whole worlds on top of reality.","Safe practice for skills such as virtual labs."],
["🔐","Security","Protecting systems and data from attacks.","Keeps our accounts and school data safe."],
["⛓️","Blockchain","Shared records that are very hard to change.","A common topic in finance and IT courses."]];
var cd=document.getElementById("cd");
T.forEach(function(t){var d=document.createElement("div");d.className="fc";d.innerHTML='<div class="in"><div class="fa"><span>'+t[0]+'</span><b>'+t[1]+'</b></div><div class="fb"><div class="bh"><span>'+t[0]+'</span><b>'+t[1]+'</b></div><p>'+t[2]+'</p><h4>For our studies</h4><p>'+t[3]+'</p></div></div>';
d.onclick=function(){d.classList.toggle("f")};cd.appendChild(d)});
var I={s:[["Digital divide","Not everyone has equal access to devices, internet, or digital skills."],["Misinformation","Fake news and deepfakes spread quickly and are hard to spot."],["Job changes","Automation removes some tasks and creates new roles."],["E-waste","Old electronics harm the environment if not recycled."]],
l:[["Data privacy","The Philippine Data Privacy Act (RA 10173) and the EU’s GDPR govern personal data."],["Cybercrime","Hacking, identity theft, and online fraud are punishable, for example under RA 10175."],["Intellectual property","Copyright protects creators from unauthorized copying."]]};
var ig=document.getElementById("ig");function ri(k){ig.innerHTML=I[k].map(function(c){return '<div class="glass"><h3>'+c[0]+'</h3><p>'+c[1]+'</p></div>'}).join("")}ri("s");
document.querySelectorAll("[data-k]").forEach(function(b){b.onclick=function(){document.querySelectorAll("[data-k]").forEach(function(x){x.classList.remove("on")});b.classList.add("on");ri(b.dataset.k)}});
var S=[].slice.call(document.querySelectorAll("section")),cur=0,bar=document.getElementById("bar"),ds=document.getElementById("ds");
S.forEach(function(_,k){var d=document.createElement("i");d.onclick=function(){go(k)};ds.appendChild(d)});
function go(n){cur=Math.max(0,Math.min(S.length-1,n));S.forEach(function(x,k){x.classList.toggle("on",k===cur)});[].forEach.call(ds.children,function(d,k){d.classList.toggle("on",k===cur)});bar.style.width=((cur+1)/S.length*100)+"%";S[cur].scrollTop=0;}
document.querySelectorAll("[data-g]").forEach(function(a){a.onclick=function(e){e.preventDefault();go(+a.dataset.g)}});
var FC=[].slice.call(document.querySelectorAll(".fc")),ti=-1,ik="s",ic=0;
function ot(k){FC.forEach(function(c,j){c.classList.toggle("f",j===k)});ti=k}
FC.forEach(function(c,k){c.onclick=function(){ot(c.classList.contains("f")?-1:k)}});
function sk(k,n){ik=k;ic=n;ri(k);document.querySelectorAll("[data-k]").forEach(function(x){x.classList.toggle("on",x.dataset.k===k)});void ig.offsetHeight;for(var i=0;i<n;i++)ig.children[i].classList.add("on")}
document.querySelectorAll("[data-k]").forEach(function(b){b.onclick=function(){sk(b.dataset.k,I[b.dataset.k].length)}});
function fw(){if(cur===2&&ti<FC.length-1){ot(ti+1);return}if(cur===3){if(ic<I[ik].length){ic++;ig.children[ic-1].classList.add("on");return}if(ik==="s"){sk("l",1);return}}go(cur+1)}
function bk(){if(cur===2&&ti>=0){ot(ti-1);return}if(cur===3){if(ic>0){ic--;ig.children[ic].classList.remove("on");return}if(ik==="l"){sk("s",I.s.length);return}}go(cur-1)}
var _go=go;go=function(n){var p=cur;_go(n);if(cur===2)ot(-1);if(cur===3){if(p===4)sk("l",I.l.length);else sk("s",0)}};
addEventListener("keydown",function(e){if(e.key==="ArrowRight"||e.key==="PageDown"){e.preventDefault();fw()}if(e.key==="ArrowLeft"||e.key==="PageUp"){e.preventDefault();bk()}});
var tx=0;addEventListener("touchstart",function(e){tx=e.touches[0].clientX});addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>80)go(cur+(d<0?1:-1))});
go(0);
function boom(){var c=document.getElementById("cf"),x=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;var p=[],cl=["#ff3d9a","#19e3ff","#ffe14d","#3dffa6"];for(var i=0;i<120;i++)p.push({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-.5)*16,vy:Math.random()*-14-2,c:cl[i%4],s:Math.random()*8+4});
var n=0;(function f(){x.clearRect(0,0,c.width,c.height);p.forEach(function(q){q.x+=q.vx;q.y+=q.vy;q.vy+=.35;x.fillStyle=q.c;x.fillRect(q.x,q.y,q.s,q.s)});if(++n<140)requestAnimationFrame(f);else x.clearRect(0,0,c.width,c.height)})()}
