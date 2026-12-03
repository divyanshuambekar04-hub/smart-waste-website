const W={A:{b:25,m:5,r:2.4,c:84,s:84,k:4,v:[16,22],cat:[40,25,22,13]},B:{b:45,m:8,r:3.0,c:80,s:76,k:6,v:[19,26],cat:[46,27,18,9]},C:{b:78,m:13,r:4.2,c:70,s:63,k:11,v:[23,31],cat:[52,29,12,7]},D:{b:38,m:7,r:2.8,c:82,s:79,k:5,v:[17,24],cat:[44,26,19,11]}};
const MN="JFMAMJJASOND".split(""),MON=[5,6,7,8],CATS=["Missed pickup","Overflow","Irregular schedule","Other"],MAT=[["Paper",38],["Plastic",32],["Steel",16],["Wood",14]];
const mm=w=>MN.map((_,i)=>W[w].m*(MON.includes(i)?1.6:1)*(1+0.08*Math.sin(i*1.7+W[w].b)));
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
const idx=p=>MN.map((_,i)=>i).filter(i=>p==="all"||(p==="mon")===MON.includes(i));
const bars=(items,max,fmt,hl)=>{let h=items.length*34+8,s='<svg viewBox="0 0 320 '+h+'" role="img">';items.forEach((it,i)=>{const y=i*34+4,w=Math.max(4,it[1]/max*170);s+='<text x="0" y="'+(y+17)+'">'+it[0]+'</text><rect x="110" y="'+y+'" width="'+w+'" height="22" rx="4" class="'+(hl&&hl(it)?'fw':'fa')+'" style="'+(hl&&hl(it)===0?'opacity:.35':'')+'"/><text x="'+(116+w)+'" y="'+(y+17)+'" style="fill:var(--ink);font-weight:700">'+fmt(it[1])+'</text>'});return s+'</svg>'};
function draw(){
const ws=document.getElementById("ward").value,p=document.getElementById("period").value;
const sel=ws==="All"?["A","B","C","D"]:[ws],ix=idx(p),sh=ix.filter(i=>MON.includes(i)).length/ix.length;
const miss=avg(sel.map(w=>avg(ix.map(i=>mm(w)[i])))),res=avg(sel.map(w=>W[w].r))*(1+.15*sh),clo=avg(sel.map(w=>W[w].c))-6*sh,srs=avg(sel.map(w=>W[w].s))-6*sh;
const K=[["Collection regularity",(100-miss).toFixed(0)+"%"],["Missed pickups",miss.toFixed(1)+"%"],["Median resolution",res.toFixed(1)+" days"],["Closure rate",clo.toFixed(0)+"%"],["Reliability Score",srs.toFixed(0)+" / 100"]];
document.getElementById("kpis").innerHTML=K.map(k=>'<div class="kpi"><small>'+k[0]+'</small><div>'+k[1]+'</div></div>').join("");
const low=Math.min(...["A","B","C","D"].map(w=>W[w].s));
document.getElementById("c1").innerHTML=bars(["A","B","C","D"].map(w=>["Ward "+w,W[w].s-6*sh]),100,v=>v.toFixed(0),it=>(ws==="All"||it[0]==="Ward "+ws)?(it[1]<=low-6*sh+0.01?1:null):0);
const v=MN.map((_,i)=>avg(sel.map(w=>mm(w)[i]))),mx=Math.max(...v)*1.15;
let l='<svg viewBox="0 0 320 190" role="img"><rect x="'+(20+5*24)+'" y="8" width="'+(4*24)+'" height="150" class="fm"/>';
l+='<polyline fill="none" stroke="var(--accent)" stroke-width="2.5" points="'+v.map((y,i)=>(26+i*24)+","+(158-y/mx*140)).join(" ")+'"/>';
v.forEach((y,i)=>{l+='<circle cx="'+(26+i*24)+'" cy="'+(158-y/mx*140)+'" r="'+(ix.includes(i)?3.5:2)+'" class="fa"/><text x="'+(26+i*24)+'" y="176" text-anchor="middle">'+MN[i]+'</text>'});
document.getElementById("c2").innerHTML=l+'<text x="'+(20+7*24)+'" y="22" text-anchor="middle">Monsoon</text></svg>';
document.getElementById("c3").innerHTML=bars(CATS.map((c,i)=>[c,avg(sel.map(w=>W[w].cat[i]))]),60,v=>v.toFixed(0)+"%");
let sc='<svg viewBox="0 0 320 190" role="img"><line x1="30" y1="160" x2="310" y2="160" stroke="var(--line)"/><line x1="30" y1="10" x2="30" y2="160" stroke="var(--line)"/>';
["A","B","C","D"].forEach(w=>{const x=30+W[w].b/100*270,y=160-W[w].k/14*140,on=sel.includes(w);sc+='<circle cx="'+x+'" cy="'+y+'" r="8" class="'+(w==="C"?'fw':'fa')+'" style="opacity:'+(on?1:.3)+'"/><text x="'+(x+12)+'" y="'+(y+4)+'" style="fill:var(--ink)">'+w+'</text>'});
document.getElementById("c4").innerHTML=sc+'<text x="170" y="184" text-anchor="middle">Garbage Burden Index →</text><text x="4" y="16">Cases</text></svg>';
const lo=avg(sel.map(w=>W[w].v[0])),hi=avg(sel.map(w=>W[w].v[1]));
document.getElementById("c5").innerHTML=bars(MAT,45,v=>v+"%")+'<p style="margin:8px 0 0;color:var(--amber);font-weight:700">Estimated value: INR '+lo.toFixed(0)+'k to '+hi.toFixed(0)+'k per ward per month (demo)</p>';
}
document.getElementById("ward").onchange=draw;document.getElementById("period").onchange=draw;draw();
