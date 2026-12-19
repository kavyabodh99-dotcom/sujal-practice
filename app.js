(function(){
var V=document.getElementById("view"),pop=document.getElementById("pop"),KEY="sujal-v1",pc=false,U={};
var S={};try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
["done","ts","days","chk"].forEach(function(k){S[k]=S[k]||{}});S.ptr=S.ptr||0;S.att=S.att||0;S.cor=S.cor||0;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function dk(){return new Date().toLocaleDateString("en-CA")}
function D(){var k=dk();return S.days[k]=S.days[k]||{tasks:{}}}
function act(){D().any=1}
function H(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h}
function R(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function ri(r,a,b){return a+Math.floor(r()*(b-a+1))}
function shuf(r,a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=ri(r,0,i),t=a[i];a[i]=a[j];a[j]=t}return a}
var CHK='<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke-width="2.5" stroke="currentColor" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>';
var ALL=[];STAGES.forEach(function(st,si){st.t.forEach(function(t){ALL.push({id:t[0],n:t[1],s:t[2],si:si})})});
function cl(p){return "https://claude.ai/new?q="+encodeURIComponent(p)}
function mcq(r,q,ans,w,ap){var s=new Set([ans]),g=0;while(s.size<4&&g++<60){var d=ap?Math.max(5,Math.round(ans*[.1,.15,.25][ri(r,0,2)])):[1,2,5,10,ri(r,3,9),ri(r,11,30)][ri(r,0,5)],v=ans+(r()<.5?-d:d);if(v>0)s.add(v)}var o=shuf(r,Array.from(s));return{q:q,o:o.map(String),a:o.indexOf(ans),w:w}}
function sim(r){var t=ri(r,0,5),a,b,c,d,k;
if(t==0){d=ri(r,2,9);c=d*ri(r,5,20);a=ri(r,11,19);b=ri(r,3,9);return mcq(r,a+" × "+b+" + "+c+" ÷ "+d+" = ?",a*b+c/d,a+" × "+b+" = "+a*b+" and "+c+" ÷ "+d+" = "+c/d+", so "+(a*b+c/d)+".")}
if(t==1){a=ri(r,15,25);b=ri(r,8,14);return mcq(r,a+"² − "+b+"² = ?",a*a-b*b,a+"² = "+a*a+" and "+b+"² = "+b*b+", so "+(a*a-b*b)+".")}
if(t==2){c=ri(r,2,8);k=ri(r,8,15);a=ri(r,10,c*k-5);b=c*k-a;d=ri(r,2,6);return mcq(r,"("+a+" + "+b+") ÷ "+c+" × "+d+" = ?",k*d,a+" + "+b+" = "+c*k+", ÷ "+c+" = "+k+", × "+d+" = "+k*d+".")}
if(t==3){a=ri(r,12,19);b=ri(r,5,9);c=ri(r,5,9);d=ri(r,3,6);return mcq(r,a+" × "+b+" − "+c+" × "+d+" = ?",a*b-c*d,a*b+" − "+c*d+" = "+(a*b-c*d)+".")}
if(t==4){a=ri(r,11,20);b=ri(r,5,12);c=ri(r,3,9);return mcq(r,a+"² + "+b+" × "+c+" = ?",a*a+b*c,a+"² = "+a*a+" and "+b+" × "+c+" = "+b*c+", so "+(a*a+b*c)+".")}
c=ri(r,2,6);a=c*ri(r,2,8);b=ri(r,3,9);d=ri(r,10,40);return mcq(r,"("+a+" × "+b+") ÷ "+c+" + "+d+" = ?",a*b/c+d,a+" × "+b+" = "+a*b+", ÷ "+c+" = "+a*b/c+", plus "+d+" is "+(a*b/c+d)+".")}
function apx(r){var t=ri(r,0,3),p=function(x){return(x+[-.2,-.1,.1,.2][ri(r,0,3)]).toFixed(1)},a,b,c,ans,q,w;
if(t==0){a=ri(r,20,50);b=ri(r,3,9);ans=a*b;q=p(a)+" × "+p(b);w=a+" × "+b}
else if(t==1){b=ri(r,2,9);a=b*ri(r,5,15);c=ri(r,10,40);ans=a/b+c;q=p(a)+" ÷ "+p(b)+" + "+p(c);w=a+" ÷ "+b+" + "+c}
else if(t==2){a=20*ri(r,4,30);b=[10,20,25,40,50,60,75][ri(r,0,6)];ans=a*b/100;q=b+"% of "+p(a);w=b+"% of "+a}
else{a=ri(r,10,30);b=ri(r,12,25);c=ri(r,10,50);ans=a*b-c;q=p(a)+" × "+p(b)+" − "+p(c);w=a+" × "+b+" − "+c}
return mcq(r,"Approximately, "+q+" = ?",ans,"Round to friendly numbers: "+w+" = "+ans+".",1)}
function genWarm(){var r=R(H(dk()+"q")),o=[];for(var i=0;i<20;i++)o.push(i<14?sim(r):apx(r));return o}
function daily(){var r=R(H(dk()+"d")),p=[];["pct","calc","simp"].forEach(function(k){TOPICS[k].qs.forEach(function(x){p.push({q:x[0],o:x[1],a:x[2],w:x[3]})})});return shuf(r,p).slice(0,10)}
function wordItems(d){var r=R(H(dk()+"w"));return d.w.map(function(i){var o=[WORDS[i][1]],g=0;while(o.length<4&&g++<80){var m=WORDS[ri(r,0,WORDS.length-1)][1];if(o.indexOf(m)<0)o.push(m)}o=shuf(r,o);return{q:"What does “"+WORDS[i][0]+"” mean?",o:o,a:o.indexOf(WORDS[i][1]),w:"“"+WORDS[i][0]+"” means "+WORDS[i][1]+"."}})}
var Q;
function quiz(o){Q=o;Q.i=o.start||0;Q.c=o.c0||0;Q.ans=false;drawQ()}
function drawQ(){var q=Q.items[Q.i];if(!q)return endQ();
V.innerHTML=(Q.intro?'<p class="m" style="margin-bottom:10px">'+Q.intro+'</p>':"")+'<p class="m">Question '+(Q.i+1)+' of '+Q.items.length+'</p><div class="bar"><i style="width:'+Q.i/Q.items.length*100+'%"></i></div><div class="w"><h2>'+q.q+'</h2><div class="opts">'+q.o.map(function(t,j){return '<button class="opt" type="button" data-a="pick" data-j="'+j+'">'+t+'</button>'}).join("")+'</div><p class="fb" id="fb" aria-live="polite"></p></div><div id="nx"></div>'}
function endQ(){if(Q.onEnd)Q.onEnd(Q.c);var n=Q.items.length,p=Q.c/n,m=p>=.8?"You’re doing really well. Keep it up.":p>=.5?"A good base. A little more practice will make it quicker.":"This is a good place to begin. It gets easier with practice.";
V.innerHTML='<h1>Done!</h1><p class="s">You got '+Q.c+' of '+n+' right. '+m+'</p><a class="btn" href="'+Q.back[1]+'">'+Q.back[0]+'</a>'+(Q.more?'<div class="w" style="margin-top:14px"><h2>Want to practice more?</h2><p class="m" style="margin-bottom:10px">Ask Claude to prepare more questions for you.</p><a class="btn alt" href="'+cl(Q.more)+'" target="_blank" rel="noopener">Ask Claude for more questions</a><p class="m" style="margin-top:8px">A free Claude account is needed.</p></div>':"")}
function pick(j){if(Q.ans)return;Q.ans=true;var q=Q.items[Q.i],ok=j==q.a,b=V.querySelectorAll(".opt");
for(var i=0;i<b.length;i++)b[i].disabled=true;b[q.a].classList.add("right");if(!ok)b[j].classList.add("wrong");
S.att++;if(ok){S.cor++;Q.c++}if(Q.tid){var t=S.ts[Q.tid]=S.ts[Q.tid]||{a:0,c:0};t.a++;if(ok)t.c++}act();
if(Q.onAns)Q.onAns(Q.i+1,Q.c);save();
document.getElementById("fb").textContent=(ok?"Correct. ":"Not quite. The answer is “"+q.o[q.a]+"”. ")+q.w;
document.getElementById("nx").innerHTML='<button class="btn" type="button" data-a="next">'+(Q.i+1>=Q.items.length?"Finish":"Next")+'</button>'}
function wrow(l,m,dn,h){return '<div class="c">'+(dn?'<span class="o d">'+CHK+'</span>':'<span class="o"></span>')+'<a class="f" href="'+h+'"><b>'+l+'</b></a><span class="ch">'+m+'</span></div>'}
function plan(){function nx(s){return ALL.filter(function(t){return t.s==s&&!S.done[t.id]})[0]||ALL.filter(function(t){return t.s==s})[0]}
var m=nx("M"),r=nx("R"),e=nx("E");return[{k:"m",l:"Maths",c:"sM",n:m.n,h:"#/topic/"+m.id,m:20},{k:"r",l:"Reasoning",c:"sR",n:r.n,h:"#/topic/"+r.id,m:15},{k:"e",l:"English",c:"sE",n:e.n,h:"#/topic/"+e.id,m:15},{k:"q",l:"Daily questions",c:"",n:"10 mixed questions",h:"#/practice/daily",m:15},{k:"v",l:"Revision",c:"",n:"Tables and squares",h:"#/topic/calc",m:5}]}
function today(){var d=D(),wd=d.wd&&d.qd,h='<h1>Welcome, bro!</h1><p class="s">Let’s begin your day with some easy questions. Take a break whenever you need one.</p>';
h+='<div class="w"><h2>Warm-up first</h2><p class="m" style="margin-bottom:8px">'+(wd?"Warm-up done. Nice work, Sujal.":"Two short parts to get your brain going.")+'</p>'+wrow("10 new words","10 min",d.wd,"#/words")+wrow("Simplification and approximation: 20 questions","25 min",d.qd,"#/warmq")+'</div><h2 style="margin:16px 0 8px">Today’s plan</h2>';
var nd=0,nxt=null;plan().forEach(function(it){var dn=d.tasks[it.k];if(dn)nd++;else if(!nxt)nxt=it;
var tx='<span class="k '+it.c+'">'+it.l+'</span><b>'+it.n+'</b>';
h+=wd?'<div class="c"><button class="o'+(dn?" d":"")+'" type="button" data-a="tg" data-k="'+it.k+'" aria-label="Mark '+it.l+' done">'+(dn?CHK:"")+'</button><a class="f" href="'+it.h+'">'+tx+'</a><span class="ch">'+it.m+' min</span></div>':'<div class="c lk"><span class="o"></span><span class="f">'+tx+'</span><span class="ch">'+it.m+' min</span></div>'});
h+='<p class="m" style="margin:12px 0">'+(wd?nd+" of 5 done.":"Finish your warm-up to open today’s plan.")+'</p>';
var go=!d.wd?["Start the 10 new words","#/words"]:!d.qd?["Start simplification and approximation","#/warmq"]:nxt?["Start "+nxt.l,nxt.h]:null;
h+=go?'<a class="btn" href="'+go[1]+'">'+go[0]+'</a>':'<div class="w">All done for today. Proud of you, Sujal!</div>';V.innerHTML=h}
function words(){var d=D();if(!d.w){d.w=[];for(var i=0;i<10;i++)d.w.push((S.ptr+i)%WORDS.length);save()}
V.innerHTML='<a class="back" href="#/start">‹ Back</a><h1>10 new words</h1><p class="s">Read each word and its meaning. Then a quick check.</p>'+d.w.map(function(i){return '<div class="c"><div class="f"><b>'+WORDS[i][0]+'</b><span class="m">'+WORDS[i][1]+'</span></div></div>'}).join("")+'<a class="btn" href="#/wordquiz">I’ve read them. Quick check</a>'}
function wordquiz(){var d=D();if(!d.w)return words();quiz({items:wordItems(d),start:d.wd?0:d.wi||0,c0:d.wd?0:d.wc||0,onAns:function(n,c){if(!d.wd){d.wi=n;d.wc=c}},onEnd:function(){if(!d.wd){d.wd=1;S.ptr=(S.ptr+10)%WORDS.length}act();save()},back:["Continue","#/start"],more:"Give me 10 new vocabulary words useful for banking exams, with meanings and a short example sentence each."})}
function warmq(){var d=D();quiz({items:genWarm(),tid:"simp",start:d.qd?0:d.qi||0,c0:d.qd?0:d.qc||0,intro:"Simplification gives the exact answer. In approximation you round the numbers first, then calculate.",onAns:function(n,c){if(!d.qd){d.qi=n;d.qc=c}},onEnd:function(){d.qd=1;save()},back:["Continue","#/start"],more:"Give me 10 new easy to moderate simplification and approximation questions for banking exams, with answers and short explanations."})}
function practice(id){var t=ALL.filter(function(x){return x.id==id})[0],isd=id=="daily";if(!isd&&!(t&&TOPICS[id]))return today();
var items=isd?daily():TOPICS[id].qs.map(function(x){return{q:x[0],o:x[1],a:x[2],w:x[3]}});
quiz({items:items,tid:isd?null:id,onEnd:function(){if(isd){D().tasks.q=1;save()}},back:isd?["Back to Today","#/today"]:["Back to the topic","#/topic/"+id],more:"Give me 10 new easy to moderate "+(isd?"mixed Maths":t.n)+" questions for banking exams, with answers and short explanations."})}
function ref(){var h='<div class="w"><h2>Tables up to 20</h2><div class="sc"><table><thead><tr><th></th>';for(var m=1;m<=10;m++)h+="<th>×"+m+"</th>";h+="</tr></thead><tbody>";
for(var n=2;n<=20;n++){h+="<tr><th>"+n+"</th>";for(var k=1;k<=10;k++)h+="<td>"+n*k+"</td>";h+="</tr>"}h+='</tbody></table></div><h2>Squares up to 25</h2><div class="sq">';for(var j=1;j<=25;j++)h+="<span>"+j+"² = "+j*j+"</span>";return h+"</div></div>"}
function sec(a,b){return '<div class="w"><h2>'+a+'</h2><p>'+b+'</p></div>'}
function topic(id){var t=ALL.filter(function(x){return x.id==id})[0],c=TOPICS[id];if(!t)return today();
var h='<a class="back" href="#/journey">‹ My Journey</a><h1>'+t.n+'</h1><p class="s">Stage '+(t.si+1)+' · '+STAGES[t.si].n+'</p>';
var ask=cl("I’m a beginner preparing for banking exams. Teach me "+t.n+" step by step with simple examples, then give me 10 practice questions with answers.");
if(!c){V.innerHTML=h+'<div class="w"><h2>Coming soon</h2><p>This topic page is being prepared. Meanwhile, you can ask Claude to teach it step by step.</p></div><a class="btn alt" href="'+ask+'" target="_blank" rel="noopener">Ask Claude to teach '+t.n+'</a><p class="m" style="margin-top:8px">A free Claude account is needed.</p>';return}
h+=sec("What is it?",c.what)+sec("Why it matters",c.why)+'<div class="w"><h2>What to understand</h2>'+c.pts.map(function(x){return '<p style="margin-bottom:8px">• '+x+'</p>'}).join("")+'</div>';
if(c.ref)h+=ref();
h+='<div class="w"><h2>Learn it</h2><a class="btn alt" href="'+ask+'" target="_blank" rel="noopener">Ask Claude to explain '+t.n+'</a><p class="m" style="margin-top:8px">Opens Claude with a ready question. A free Claude account is needed.</p></div>';
h+='<div class="w"><h2>Solved example</h2><p><b>'+c.ex[0]+'</b></p><p class="m" style="margin-top:4px">'+c.ex[1]+'</p></div><a class="btn" href="#/practice/'+id+'">Start '+c.qs.length+' questions</a>';
h+='<div class="w" style="margin-top:10px"><h2>You’ve got this when you can</h2>'+c.ck.map(function(x,i){var on=S.chk[id+i];return '<div class="c" style="border:0;padding:4px 0;margin:0;background:none"><button class="o'+(on?" d":"")+'" type="button" data-a="ck" data-k="'+id+i+'" aria-label="'+x+'">'+(on?CHK:"")+'</button><span class="f">'+x+'</span></div>'}).join("")+'</div>';
V.innerHTML=h+'<button class="btn'+(S.done[id]?" alt":"")+'" type="button" data-a="fin" data-id="'+id+'">'+(S.done[id]?"Completed. Tap to undo":"I’ve finished this topic")+'</button>'}
function open(si){return si==0||STAGES[si-1].t.every(function(t){return S.done[t[0]]})}
function journey(){var h='<h1>My Journey</h1><p class="s">Four stages, one step at a time.</p>';
STAGES.forEach(function(st,si){if(!open(si)){h+='<div class="c lk"><div class="f"><b>Stage '+(si+1)+': '+st.n+'</b><span class="m">Opens after '+STAGES[si-1].n+'</span></div></div>';return}
var dn=st.t.filter(function(t){return S.done[t[0]]}).length,cur=st.t.filter(function(t){return!S.done[t[0]]})[0],list=U.all?st.t:st.t.slice(0,6);
h+='<div class="w"><div class="hd"><h2 style="margin:0">Stage '+(si+1)+': '+st.n+'</h2><span class="ch">'+dn+' of '+st.t.length+'</span></div><div class="bar"><i style="width:'+dn/st.t.length*100+'%"></i></div>'+list.map(function(t){return '<a class="tr" href="#/topic/'+t[0]+'">'+(S.done[t[0]]?'<span class="o d">'+CHK+'</span>':'<span class="o"></span>')+'<span class="f">'+t[1]+'</span>'+(cur&&cur[0]==t[0]?'<span class="ch you">You are here</span>':"")+'</a>'}).join("")+(st.t.length>6?'<button class="lnk" type="button" data-a="all">'+(U.all?"Show fewer":"Show all "+st.t.length+" topics")+'</button>':"")+'</div>'});
V.innerHTML=h}
function progress(){var dn=ALL.filter(function(t){return S.done[t.id]}).length,acc=S.att?Math.round(S.cor/S.att*100)+"%":"–",now=new Date(),dow=(now.getDay()+6)%7,wk=0,dots="";
["M","T","W","T","F","S","S"].forEach(function(l,i){var dt=new Date(now);dt.setDate(now.getDate()-dow+i);var d=S.days[dt.toLocaleDateString("en-CA")],on=d&&d.any;wk+=on?1:0;dots+='<span class="'+(on?"y":"")+'">'+l+'</span>'});
var rev=ALL.filter(function(t){var s=S.ts[t.id];return s&&s.a>=5&&s.c/s.a<.7});
V.innerHTML='<h1>Your progress</h1><p class="s">Every step counts, Sujal.</p><div class="w"><h2>'+(dn?"Nice work.":"Your journey starts here.")+'</h2><p class="m">'+(dn?"You’ve finished "+dn+" topic"+(dn>1?"s":"")+". Keep going at your own pace.":"One small step today is enough.")+'</p></div><div class="g"><div class="w"><span class="n">'+dn+' of '+ALL.length+'</span><span class="m">Topics completed</span></div><div class="w"><span class="n">'+S.att+'</span><span class="m">Questions attempted</span></div><div class="w"><span class="n">'+acc+'</span><span class="m">Accuracy</span></div><div class="w"><span class="n">'+wk+' of 7</span><span class="m">Days this week</span></div></div><div class="w"><h2>This week</h2><div class="days">'+dots+'</div><p class="m">Missed a day? That’s okay. Let’s continue where we left off.</p></div><div class="w"><h2>Worth a quick revision</h2>'+(rev.length?rev.map(function(t){return '<a class="tr" href="#/topic/'+t.id+'"><span class="f">'+t.n+'</span><span class="ch">Revise</span></a>'}).join(""):'<p class="m">Nothing to revise yet. Great.</p>')+'</div>'}
function start(){var d=D(),wd=d.wd&&d.qd,go=!d.wd?["Yes, let’s go","#/home"]:!d.qd?["Next: 20 quick questions","#/warmq"]:["Continue to my subjects","#/home"];
V.innerHTML='<div class="hero"><p class="hi st1">Welcome, bro!</p><h1 class="st2">'+(wd?"Warm-up done. Nice work!":"Let’s get started, shall we?")+'</h1><p class="s st3" style="margin:4px 0 6px">'+(wd?"Your brain is ready. Time to pick a subject.":"First, a quick look at what you’ll study. Then a short warm-up with 10 new words and 20 quick questions. Take your time, and breaks are always okay.")+'</p><p class="chips st3"><span class="ch">10 new words'+(d.wd?" ✓":"")+'</span><span class="ch">20 questions'+(d.qd?" ✓":"")+'</span></p><a class="btn st4" href="'+go[1]+'" style="margin-top:12px">'+go[0]+'</a></div>'}
function home(){var d=D(),wd=d.wd&&d.qd,SUB=[["E","English","Words, grammar and reading."],["R","Reasoning","Puzzles, patterns and logic."],["M","Maths","Numbers, speed and accuracy."]];
var h='<h1>Your three subjects</h1><p class="s">'+(wd?"Hey Sujal, here’s how this works. You’ll study three subjects: English, Reasoning and Maths. Tap a subject to see its topics, then pick one to begin.":"Hey Sujal, this is your syllabus. You’ll study three subjects: English, Reasoning and Maths. Tap a subject to see its topics. After a short warm-up, you can start any topic.")+'</p>';
SUB.forEach(function(s){var l=ALL.filter(function(t){return t.s==s[0]}),dn=l.filter(function(t){return S.done[t.id]}).length,op=U.o==s[0];
h+='<div class="w"><button class="sh" type="button" data-a="sub" data-s="'+s[0]+'" aria-expanded="'+op+'"><span class="f"><span class="sn">'+s[1]+'</span><span class="m">'+s[2]+'</span></span><span class="ch">'+dn+' of '+l.length+'</span><span class="chev" aria-hidden="true">⌄</span></button>';
if(op)h+='<div class="sublist">'+l.map(function(t){return '<'+(wd?'a class="tr" href="#/topic/'+t.id+'"':'span class="tr"')+'>'+(S.done[t.id]?'<span class="o d">'+CHK+'</span>':'<span class="o"></span>')+'<span class="f">'+t.n+'</span><span class="m">Stage '+(t.si+1)+'</span></'+(wd?'a':'span')+'>'}).join("")+'</div>';
h+='</div>'});
V.innerHTML=h+(wd?'<a class="btn alt" href="#/today">See today’s plan</a>':'<a class="btn" href="'+(d.wd?"#/warmq":"#/words")+'">Okay, now the warm-up</a>')}
V.addEventListener("click",function(e){var t=e.target.closest("[data-a]");if(!t)return;var a=t.dataset.a;
if(a=="pick")pick(+t.dataset.j);else if(a=="next"){Q.i++;Q.ans=false;drawQ()}
else if(a=="tg"){var d=D(),k=t.dataset.k;d.tasks[k]=d.tasks[k]?0:1;if(d.tasks[k])d.any=1;save();today()}
else if(a=="ck"){S.chk[t.dataset.k]=!S.chk[t.dataset.k];save();route()}
else if(a=="fin"){var i=t.dataset.id;S.done[i]=!S.done[i];if(S.done[i])act();save();route()}
else if(a=="all"){U.all=!U.all;journey()}
else if(a=="sub"){U.o=U.o==t.dataset.s?"":t.dataset.s;home()}});
var pt,pt2,pt3;document.getElementById("px").onclick=function(){pc=true;pop.classList.remove("show")};
function popCtl(n){clearTimeout(pt);clearTimeout(pt2);clearTimeout(pt3);pop.classList.remove("show");pop.classList.remove("out");if(n=="start"&&!pc)pt=setTimeout(function(){pop.classList.add("show");pt2=setTimeout(function(){pop.classList.add("out");pt3=setTimeout(function(){pop.classList.remove("show");pop.classList.remove("out");pc=true},600)},4200)},2000)}
var cat=document.getElementById("cat"),ct;
function catCtl(n,hid){clearTimeout(ct);cat.classList.remove("say");cat.classList.toggle("up",!hid);if(n=="home"){cat.classList.add("say");ct=setTimeout(function(){cat.classList.remove("say")},7000)}}
var GATE={start:1,home:1,words:1,wordquiz:1,warmq:1},HIDE={start:1,words:1,wordquiz:1,warmq:1},VW={start:start,home:home,today:today,journey:journey,progress:progress,topic:topic,practice:practice,words:words,wordquiz:wordquiz,warmq:warmq},TAB={home:0,today:0,words:0,wordquiz:0,warmq:0,journey:1,topic:1,practice:1,progress:2};
function route(){var p=(location.hash.slice(2)||"start").split("/"),n=VW[p[0]]?p[0]:"start",d=D();
if(!GATE[n]&&!(d.wd&&d.qd)){location.hash="#/start";n="start";p=["start"]}
VW[n](p[1]);V.classList.remove("fi");void V.offsetWidth;V.classList.add("fi");window.scrollTo(0,0);
var tb=document.getElementById("tabs"),a=tb.querySelectorAll("a");var hid=!!HIDE[n]||(n=="home"&&!(d.wd&&d.qd));tb.hidden=hid;for(var i=0;i<a.length;i++)a[i].classList.toggle("on",i==TAB[n]);popCtl(n);catCtl(n,hid)}
window.addEventListener("hashchange",route);route();
})();
