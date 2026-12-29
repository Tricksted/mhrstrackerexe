const MONSTERS=[{"id": 1, "name": "Great Izuchi", "icon": "assets/monsters/01_greatizuchi.webp", "type": "Bird Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 2, "name": "Arzuros", "icon": "assets/monsters/02_arzuros.webp", "type": "Fanged Beast", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 3, "name": "Great Baggi", "icon": "assets/monsters/03_greatbaggi.webp", "type": "Bird Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 4, "name": "Lagombi", "icon": "assets/monsters/04_lagombi.webp", "type": "Fanged Beast", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 5, "name": "Aknosom", "icon": "assets/monsters/05_aknosom.webp", "type": "Bird Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 6, "name": "Tetranadon", "icon": "assets/monsters/06_tetranadon.webp", "type": "Amphibian", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 7, "name": "Kulu-Ya-Ku", "icon": "assets/monsters/07_kuluyaku.webp", "type": "Bird Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 8, "name": "Barroth", "icon": "assets/monsters/08_barroth.webp", "type": "Brute Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 9, "name": "Great Wroggi", "icon": "assets/monsters/09_greatwroggi.webp", "type": "Bird Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 10, "name": "Royal Ludroth", "icon": "assets/monsters/10_royalludroth.webp", "type": "Leviathan", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 11, "name": "Khezu", "icon": "assets/monsters/11_khezu.webp", "type": "Flying Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 12, "name": "Bishaten", "icon": "assets/monsters/12_bishaten.webp", "type": "Fanged Beast", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 13, "name": "Rathian", "icon": "assets/monsters/13_rathian.webp", "type": "Flying Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 14, "name": "Somnacanth", "icon": "assets/monsters/14_somnacanth.webp", "type": "Leviathan", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 15, "name": "Barioth", "icon": "assets/monsters/15_barioth.webp", "type": "Flying Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 16, "name": "Tobi-Kadachi", "icon": "assets/monsters/16_tobikadachi.webp", "type": "Fanged Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 17, "name": "Volvidon", "icon": "assets/monsters/17_volvidon.webp", "type": "Fanged Beast", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 18, "name": "Basarios", "icon": "assets/monsters/18_basarios.webp", "type": "Flying Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 19, "name": "Pukei-Pukei", "icon": "assets/monsters/19_pukeipukei.webp", "type": "Bird Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 20, "name": "Magnamalo", "icon": "assets/monsters/20_magnamalo.webp", "type": "Fanged Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 21, "name": "Nargacuga", "icon": "assets/monsters/21_nargacuga.webp", "type": "Flying Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 22, "name": "Zinogre", "icon": "assets/monsters/22_zinogre.webp", "type": "Fanged Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 23, "name": "Anjanath", "icon": "assets/monsters/23_anjanath.webp", "type": "Brute Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 24, "name": "Mizutsune", "icon": "assets/monsters/24_mizutsune.webp", "type": "Leviathan", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 25, "name": "Rathalos", "icon": "assets/monsters/25_rathalos.webp", "type": "Flying Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 26, "name": "Almudron", "icon": "assets/monsters/26_almudron.webp", "type": "Leviathan", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 27, "name": "Goss Harag", "icon": "assets/monsters/27_gossharag.webp", "type": "Fanged Beast", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 28, "name": "Tigrex", "icon": "assets/monsters/28_tigrex.webp", "type": "Flying Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 29, "name": "Diablos", "icon": "assets/monsters/29_diablos.webp", "type": "Flying Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 30, "name": "Jyuratodus", "icon": "assets/monsters/30_jyuratodus.webp", "type": "Piscine Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 31, "name": "Rakna-Kadaki", "icon": "assets/monsters/31_raknakadaki.webp", "type": "Temnoceran", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 32, "name": "Thunder Serpent Narwa", "icon": "assets/monsters/32_thunderserpentnarwa.webp", "type": "Elder Dragon", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 33, "name": "Chameleos", "icon": "assets/monsters/33_chameleos.webp", "type": "Elder Dragon", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 34, "name": "Kushala Daora", "icon": "assets/monsters/34_kushaladaora.webp", "type": "Elder Dragon", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 35, "name": "Teostra", "icon": "assets/monsters/35_teostra.webp", "type": "Elder Dragon", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 36, "name": "Wind Serpent Ibushi", "icon": "assets/monsters/36_windserpentibushi.webp", "type": "Elder Dragon", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 37, "name": "Crimson Glow Valstrax", "icon": "assets/monsters/37_crimsonglowvalstrax.webp", "type": "Elder Dragon", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 38, "name": "Rajang", "icon": "assets/monsters/38_rajang.webp", "type": "Fanged Beast", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 39, "name": "Bazelgeuse", "icon": "assets/monsters/39_bazelgeuse.webp", "type": "Flying Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 40, "name": "Apex Arzuros", "icon": "assets/monsters/40_apexarzuros.webp", "type": "Fanged Beast", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 41, "name": "Apex Rathian", "icon": "assets/monsters/41_apexrathian.webp", "type": "Flying Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 42, "name": "Apex Mizutsune", "icon": "assets/monsters/42_apexmizutsune.webp", "type": "Leviathan", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 43, "name": "Apex Rathalos", "icon": "assets/monsters/43_apexrathalos.webp", "type": "Flying Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 44, "name": "Apex Diablos", "icon": "assets/monsters/44_apexdiablos.webp", "type": "Flying Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 45, "name": "Apex Zinogre", "icon": "assets/monsters/45_apexzinogre.webp", "type": "Fanged Wyvern", "kind": "BASE GAME", "game": "JOGO BASE"}, 
                {"id": 46, "name": "Daimyo Hermitaur", "icon": "assets/monsters/46_daimyohermitaur.webp", "type": "Carapaceon", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 47, "name": "Blood Orange Bishaten", "icon": "assets/monsters/47_bloodorangebishaten.webp", "type": "Fanged Beast", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 48, "name": "Shogun Ceanataur", "icon": "assets/monsters/48_shogunceanataur.webp", "type": "Carapaceon", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 49, "name": "Garangolm", "icon": "assets/monsters/49_garangolm.webp", "type": "Fanged Beast", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 50, "name": "Aurora Somnacanth", "icon": "assets/monsters/50_aurorasomnacanth.webp", "type": "Leviathan", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 51, "name": "Seregios", "icon": "assets/monsters/51_seregios.webp", "type": "Flying Wyvern", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 52, "name": "Magma Almudron", "icon": "assets/monsters/52_magmaalmudron.webp", "type": "Leviathan", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 53, "name": "Astalos", "icon": "assets/monsters/53_astalos.webp", "type": "Flying Wyvern", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 54, "name": "Gore Magala", "icon": "assets/monsters/54_goremagala.webp", "type": "Unknown", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 55, "name": "Pyre Rakna-Kadaki", "icon": "assets/monsters/55_pyreraknakadaki.webp", "type": "Temnoceran", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 56, "name": "Lunagaron", "icon": "assets/monsters/56_lunagaron.webp", "type": "Fanged Wyvern", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 57, "name": "Espinas", "icon": "assets/monsters/57_espinas.webp", "type": "Flying Wyvern", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 58, "name": "Malzeno", "icon": "assets/monsters/58_malzeno.webp", "type": "Elder Dragon", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 59, "name": "Shagaru Magala", "icon": "assets/monsters/59_shagarumagala.webp", "type": "Elder Dragon", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 60, "name": "Gaismagorm", "icon": "assets/monsters/60_gaismagorm.webp", "type": "Elder Dragon", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 61, "name": "Furious Rajang", "icon": "assets/monsters/61_furiousrajang.webp", "type": "Fanged Beast", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 62, "name": "Scorned Magnamalo", "icon": "assets/monsters/62_scornedmagnamalo.webp", "type": "Fanged Wyvern", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 63, "name": "Seething Bazelgeuse", "icon": "assets/monsters/63_seethingbazelgeuse.webp", "type": "Flying Wyvern", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 64, "name": "Gold Rathian", "icon": "assets/monsters/64_goldrathian.webp", "type": "Flying Wyvern", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 65, "name": "Silver Rathalos", "icon": "assets/monsters/65_silverrathalos.webp", "type": "Flying Wyvern", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 66, "name": "Lucent Nargacuga", "icon": "assets/monsters/66_lucentnargacuga.webp", "type": "Flying Wyvern", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 67, "name": "Flaming Espinas", "icon": "assets/monsters/67_flamingespinas.webp", "type": "Flying Wyvern", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 68, "name": "Violet Mizutsune", "icon": "assets/monsters/68_violetmizutsune.webp", "type": "Leviathan", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 69, "name": "Chaotic Gore Magala", "icon": "assets/monsters/69_chaoticgoremagala.webp", "type": "Unknown", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 70, "name": "Velkhana", "icon": "assets/monsters/70_velkhana.webp", "type": "Elder Dragon", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 71, "name": "Primordial Malzeno", "icon": "assets/monsters/71_primordialmalzeno.webp", "type": "Elder Dragon", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 72, "name": "Risen Chameleos", "icon": "assets/monsters/72_risenchameleos.webp", "type": "Elder Dragon", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 73, "name": "Risen Kushala Daora", "icon": "assets/monsters/73_risenkushaladaora.webp", "type": "Elder Dragon", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 74, "name": "Risen Teostra", "icon": "assets/monsters/74_risenteostra.webp", "type": "Elder Dragon", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 75, "name": "Risen Crimson Glow Valstrax", "icon": "assets/monsters/75_risencrimsonglowvalstrax.webp", "type": "Elder Dragon", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 76, "name": "Risen Shagaru Magala", "icon": "assets/monsters/76_risenshagarumagala.webp", "type": "Elder Dragon", "kind": "DLC", "game": "SUNBREAK"}, 
                {"id": 77, "name": "Amatsu", "icon": "assets/monsters/77_amatsu.webp", "type": "Elder Dragon", "kind": "DLC", "game": "SUNBREAK"}];
const KEY="sunbreak-hunter-log-v2", $=id=>document.getElementById(id);
let data={hunts:[],goals:[]},rank="HR",selected=null;
try{let d=JSON.parse(localStorage.getItem(KEY));if(d&&Array.isArray(d.hunts)&&Array.isArray(d.goals))data=d}catch{}
let now=new Date();$("date").value=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function save(){localStorage.setItem(KEY,JSON.stringify(data));render()}
function initials(n){return n.replace(/^(Apex |Risen )/,"").split(/\s+/).map(x=>x[0]).slice(0,3).join("").toUpperCase()}
function monsterIcon(m){return `<img class="monster-icon" src="${esc(m.icon)}" alt="" loading="lazy">`}
function kills(n,r){return data.hunts.filter(h=>h.monster===n&&h.rank===r).reduce((s,h)=>s+h.quantity,0)}
function total(r){return data.hunts.filter(h=>h.rank===r).reduce((s,h)=>s+h.quantity,0)}
function drawPicker(){let q=$("searchMonster").value.trim().toLowerCase(),k=$("kindFilter").value;let list=MONSTERS.filter(m=>(!q||m.name.toLowerCase().includes(q)||m.type.toLowerCase().includes(q))&&(!k||m.game===k));$("rosterCount").textContent=list.length+" de "+MONSTERS.length+" monstros";$("monsterPicker").innerHTML=list.map(m=>`<button type="button" class="opt ${selected===m.id?"selected":""}" data-monster="${m.id}">${monsterIcon(m)}<span style="min-width:0"><b>${esc(m.name)}</b><small>${esc(m.game)} · ${esc(m.type)}</small></span></button>`).join("")||'<div class="empty">Nenhum monstro encontrado.</div>'}
function render(){ $("hrTotal").textContent=total("HR");$("mrTotal").textContent=total("MR");$("allTotal").textContent=total("HR")+total("MR");
let q=$("statsSearch").value.trim().toLowerCase(),list=MONSTERS.filter(m=>(kills(m.name,"HR")+kills(m.name,"MR")>0)&&m.name.toLowerCase().includes(q));$("monsterCount").textContent=list.length+" com registros";$("monsterStats").innerHTML=list.length?list.map(m=>`<article class="item"><div class="row"><div class="monster-title">${monsterIcon(m)}<b>${esc(m.name)}</b></div><span class="pill">${kills(m.name,"HR")+kills(m.name,"MR")} total</span></div><small>HR: ${kills(m.name,"HR")} · MR: ${kills(m.name,"MR")}</small></article>`).join(""):'<div class="empty">Seus monstros registrados aparecerão aqui.</div>';
$("goals").innerHTML=data.goals.length?data.goals.map((g,i)=>{let n=kills(g.monster,g.rank),p=Math.min(100,n/g.target*100);return `<article class="item"><div class="row"><div class="monster-title">${monsterIcon(MONSTERS.find(m=>m.name===g.monster)||MONSTERS[0])}<b>${esc(g.monster)}</b></div><span class="pill">${g.rank}</span></div><div class="row"><small>${Math.min(n,g.target)} / ${g.target} abates</small><small>${Math.round(p)}%</small></div><div class="progress"><div style="width:${p}%"></div></div><div class="row"><small>${n>=g.target?"Meta concluída!":"Em progresso"}</small><button class="danger" data-del-goal="${i}">Excluir</button></div></article>`}).join(""):'<div class="empty">Nenhuma meta cadastrada.</div>';
$("history").innerHTML=data.hunts.length?data.hunts.map((h,i)=>`<article class="item"><div class="row"><div class="monster-title">${monsterIcon(MONSTERS.find(m=>m.name===h.monster)||MONSTERS[0])}<b>${esc(h.monster)}</b></div><span class="pill">+${h.quantity} · ${h.rank}</span></div><small>${esc(h.date)} · ${esc(h.weapon)}</small>${h.notes?`<p class="muted">${esc(h.notes)}</p>`:""}<div class="actions"><button class="danger" data-del-hunt="${i}">Excluir registro</button></div></article>`).join(""):'<div class="empty">Nenhuma caçada registrada.</div>';drawPicker()}
$("searchMonster").addEventListener("input",drawPicker);$("kindFilter").addEventListener("change",drawPicker);$("statsSearch").addEventListener("input",render);
$("monsterPicker").addEventListener("click",e=>{let b=e.target.closest("[data-monster]");if(!b)return;selected=Number(b.dataset.monster);let m=MONSTERS.find(x=>x.id===selected);$("selectedMonster").textContent="Selecionado: "+m.name+" · "+m.game;if(m.game==="SUNBREAK"){rank="MR";$("selectedMonster").textContent+=" · Ranque Mestre obrigatório";}document.querySelectorAll("[data-rank]").forEach(x=>{x.disabled=m.game==="SUNBREAK"&&x.dataset.rank==="HR";x.classList.toggle("active",x.dataset.rank===rank);});drawPicker()});
document.querySelectorAll("[data-rank]").forEach(b=>b.addEventListener("click",()=>{if(selected&&MONSTERS.find(x=>x.id===selected).game==="SUNBREAK"&&b.dataset.rank==="HR")return;rank=b.dataset.rank;document.querySelectorAll("[data-rank]").forEach(x=>x.classList.toggle("active",x===b))}));
$("huntForm").addEventListener("submit",e=>{e.preventDefault();let m=MONSTERS.find(x=>x.id===selected),q=Number($("quantity").value);if(!m||!Number.isInteger(q)||q<1){alert("Selecione um monstro e uma quantidade válida.");return}const finalRank=m.game==="SUNBREAK"?"MR":rank;data.hunts.unshift({monster:m.name,quantity:q,rank:finalRank,date:$("date").value,weapon:$("weapon").value,notes:$("notes").value.trim()});$("quantity").value=1;$("notes").value="";save()});
$("goalMonster").innerHTML=MONSTERS.map(m=>`<option>${esc(m.name)}</option>`).join("");
$("goalForm").addEventListener("submit",e=>{e.preventDefault();let t=Number($("goalTarget").value);if(!Number.isInteger(t)||t<1)return;data.goals.push({monster:$("goalMonster").value,rank:$("goalRank").value,target:t});$("goalTarget").value=10;save()});
document.addEventListener("click",e=>{let h=e.target.dataset.delHunt,g=e.target.dataset.delGoal;if(h!==undefined&&confirm("Excluir este registro?")){data.hunts.splice(Number(h),1);save()}if(g!==undefined&&confirm("Excluir esta meta?")){data.goals.splice(Number(g),1);save()}});
$("export").onclick=()=>{let b=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download="sunbreak-hunter-log-backup.json";a.click();URL.revokeObjectURL(u)};
$("importFile").addEventListener("change",async e=>{let f=e.target.files[0];if(!f)return;try{let d=JSON.parse(await f.text());if(!Array.isArray(d.hunts)||!Array.isArray(d.goals))throw Error();if(confirm("Substituir os dados atuais pelo backup?")){data=d;save();alert("Backup importado.")}}catch{alert("Backup inválido.")}e.target.value=""});
if("serviceWorker"in navigator&&location.protocol!=="file:")addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));render();
