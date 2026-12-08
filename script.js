var PEOPLE=["J","S","C","M","N","YZ"];
var KID=[
["Clothing",["T-shirts x4","Shorts / pants x3","Underwear x5","Socks x5","Pajamas x2","Sleeping tights and socks","Warm layer (fleece / hoodie)","Rain jacket","Sneakers / closed shoes","Sandals or camp shoes"]],
["Swimwear",["Swimsuit x2","Swim shirt / rash guard","Water shoes","Quick-dry towel","Wet bag for damp swimwear"]],
["Outdoor gear",["Sling bag","Sunglasses","Cap / sun hat","Water bottle","Headlamp / small flashlight"]],
["Sleep and toiletries",["Sleeping bag","Inflatable pillow","Toothbrush","Toothpaste","Small dry towel","Hairbrush","Comfort toy"]]];
var ADULT=KID.concat([["Adult essentials",["Phone","Wallet / ID","Personal medication","Camera (with ziplock bag)"]]]);
var FAMILY=[
["Health and first aid",["Medication bag","First aid kit","Thermometer","Kids' fever / pain medicine","Allergy and insect-bite relief","Sunblock","Bug spray","Hand sanitizer","Wet wipes"]],
["Tech and entertainment",["Family iPad (audiobooks downloaded)","iPad charger and cable","Charging accessories","Power bank","Headphones"]],
["Camp and hygiene",["Laundry bag for dirty clothes","Trash bags","Toilet paper","Ziplock bags","Camping reservation / permit"]]];
var store={checked:{},extra:{},removed:{},renamed:{},secnames:{},secRemoved:{},customSecs:{},n:0};
try{var s=localStorage.getItem("pack-v1");if(s){store=Object.assign(store,JSON.parse(s))}}catch(e){}
function save(){try{localStorage.setItem("pack-v1",JSON.stringify(store))}catch(e){}}
var tab="fam",editing=false,fx=false;
function lists(t){
 var src=t==="fam"?FAMILY:(t==="N"||t==="YZ"?ADULT:KID);
 var out=src.map(function(g,i){var id=t+i;return{id:id,orig:g[0],title:store.secnames[id]||g[0],items:g[1].concat(store.extra[id]||[]).filter(function(it){return !store.removed[id+"|"+it]})}}).filter(function(l){return !store.secRemoved[l.id]});
 (store.customSecs[t]||[]).forEach(function(c){out.push({id:c.id,orig:c.title,title:store.secnames[c.id]||c.title,items:(store.extra[c.id]||[]).filter(function(it){return !store.removed[c.id+"|"+it]})})});
 return out;
}
function count(t){var d=0,n=0;lists(t).forEach(function(l){l.items.forEach(function(it){n++;if(store.checked[l.id+"|"+it])d++})});return[d,n]}
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function progress(){[].forEach.call(document.querySelectorAll(".tab"),function(b){var c=count(b.dataset.t);b.querySelector("small").textContent=c[0]+"/"+c[1];b.setAttribute("aria-selected",b.dataset.t===tab)});var c=count(tab);document.getElementById("fill").style.width=(c[1]?c[0]/c[1]*100:0)+"%"}
function render(){
 var ids=["fam"].concat(PEOPLE);
 var tb=document.getElementById("tabs");
 if(!tb.children.length)tb.innerHTML=ids.map(function(t){return '<button class="tab" role="tab" data-t="'+t+'">'+(t==="fam"?"Family":t)+'<small></small></button>'}).join("");
 progress();
 var c=count(tab);document.getElementById("fill").style.width=(c[1]?c[0]/c[1]*100:0)+"%";
 var h='<div class="whorow"><p class="who">'+(tab==="fam"?"Family items":esc(tab))+'</p><button class="btn'+(editing?' done':'')+'" data-edit="1">'+(editing?"Done":"Edit")+'</button></div>';
 lists(tab).forEach(function(l){
  h+="<section><h2>"+(editing?'<input class="ren sec" data-sec="'+l.id+'" data-o="'+esc(l.orig)+'" value="'+esc(l.title)+'" aria-label="Edit section name"><button class="rm" data-rmsec="'+l.id+'" aria-label="Remove section">&times;</button>':esc(l.title))+"</h2>"+l.items.map(function(it){var k=l.id+"|"+it,on=!!store.checked[k];
   if(editing)return '<div class="irow"><input class="ren" data-ren="'+esc(k)+'" value="'+esc(nm(l.id,it))+'" aria-label="Edit item name"><button class="rm" data-rm="'+esc(k)+'" aria-label="Remove item">&times;</button></div>';
   return '<div class="irow"><label class="item'+(on?" on":"")+'"><input type="checkbox" data-k="'+esc(k)+'"'+(on?" checked":"")+"><span>"+esc(nm(l.id,it))+'</span></label>'+(editing?'<button class="rm" data-rm="'+esc(k)+'" aria-label="Remove '+esc(it)+'">&times;</button>':"")+'</div>'}).join("")+
  (editing?'<div class="add"><input placeholder="Add an item" data-a="'+l.id+'"><button data-add="'+l.id+'">Add</button></div>':"")+"</section>";
 });
 if(editing)h+='<div class="add secadd"><input placeholder="New section name" data-asec="1"><button data-addsec="1">Add section</button></div>';
 document.getElementById("view").innerHTML=h;buildPrint();var v=document.getElementById("view");v.classList.remove("fx");if(fx){void v.offsetWidth;v.classList.add("fx");fx=false}document.getElementById("restore").style.display=editing?"":"none";
}
function nm(id,it){return store.renamed[id+"|"+it]||it}
function row(l,it){var on=store.checked[l.id+"|"+it];return '<div class="row"><span class="bx">'+(on?"&#10003;":"")+'</span><span>'+esc(nm(l.id,it))+'</span></div>'}
function block(t){return lists(t).map(function(l){return '<div class="grp"><h2>'+esc(l.title)+'</h2>'+l.items.map(function(it){return row(l,it)}).join("")+'</div>'}).join("")}
function buildPrint(){
 var h='<h1>Family packing list</h1><div class="cols">'+block("fam")+'</div>';
 [["J","C"],["S","M"],["N","YZ"]].forEach(function(p){
  h+='<div class="pg pair">'+p.map(function(t){return '<div><h3>'+t+'</h3>'+block(t)+'</div>'}).join("")+'</div>';
 });
 document.getElementById("printview").innerHTML=h;
}
document.addEventListener("click",function(e){
 var t=e.target.closest("[data-t]");if(t){tab=t.dataset.t;fx=true;render();return}
 if(e.target.closest("[data-edit]")){editing=!editing;fx=true;render();return}
 var rs=e.target.closest("[data-rmsec]");if(rs){var sid=rs.dataset.rmsec,cs=store.customSecs[tab]||[];if(cs.some(function(c){return c.id===sid}))store.customSecs[tab]=cs.filter(function(c){return c.id!==sid});else store.secRemoved[sid]=1;save();render();return}
 if(e.target.closest("[data-addsec]"))addSec();
 var r=e.target.closest("[data-rm]");if(r){store.removed[r.dataset.rm]=1;delete store.checked[r.dataset.rm];save();render();return}
 var a=e.target.closest("[data-add]");if(a)addItem(a.dataset.add);
});
document.addEventListener("change",function(e){
 var sc=e.target.dataset.sec;if(sc){var v2=e.target.value.trim();if(v2&&v2!==e.target.dataset.o)store.secnames[sc]=v2;else{delete store.secnames[sc];e.target.value=e.target.dataset.o}save();buildPrint();return}
 var rn=e.target.dataset.ren;if(rn){var o=rn.slice(rn.indexOf("|")+1),v=e.target.value.trim();if(v&&v!==o)store.renamed[rn]=v;else{delete store.renamed[rn];e.target.value=o}save();buildPrint();return}
 var k=e.target.dataset.k;if(k){if(e.target.checked)store.checked[k]=1;else delete store.checked[k];save();e.target.closest("label").classList.toggle("on",e.target.checked);progress();buildPrint()}
});
document.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.dataset.asec)addSec();if(e.key==="Enter"&&(e.target.dataset.ren||e.target.dataset.sec))e.target.blur();if(e.key==="Enter"&&e.target.dataset.a)addItem(e.target.dataset.a)});
function addSec(){var inp=document.querySelector("[data-asec]"),v=inp.value.trim();if(!v)return;(store.customSecs[tab]=store.customSecs[tab]||[]).push({id:tab+"c"+(++store.n),title:v});save();render()}
function addItem(id){
 var inp=document.querySelector('[data-a="'+id+'"]'),v=inp.value.trim();if(!v)return;
 (store.extra[id]=store.extra[id]||[]).push(v);save();render();
}
document.getElementById("reset").onclick=function(){store.checked={};save();render()};
document.getElementById("restore").onclick=function(){store.removed={};store.secRemoved={};save();render()};
render();
