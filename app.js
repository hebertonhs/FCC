const $=id=>document.getElementById(id);
const roles={GOL:'Goleiro',ZAG:'Zagueiro',LAT:'Lateral',VOL:'Volante',MEI:'Meia',ATA:'Atacante'};
const F={
'4-3-3':[[50,88,'GOL'],[13,70,'LAT'],[37,73,'ZAG'],[63,73,'ZAG'],[87,70,'LAT'],[23,50,'MEI'],[50,56,'VOL'],[77,50,'MEI'],[20,26,'ATA'],[50,19,'ATA'],[80,26,'ATA']],
'4-4-2':[[50,88,'GOL'],[13,70,'LAT'],[37,73,'ZAG'],[63,73,'ZAG'],[87,70,'LAT'],[15,48,'MEI'],[38,54,'VOL'],[62,54,'MEI'],[85,48,'MEI'],[36,22,'ATA'],[64,22,'ATA']],
'4-2-3-1':[[50,88,'GOL'],[13,72,'LAT'],[37,74,'ZAG'],[63,74,'ZAG'],[87,72,'LAT'],[35,57,'VOL'],[65,57,'VOL'],[18,35,'MEI'],[50,37,'MEI'],[82,35,'MEI'],[50,17,'ATA']],
'3-5-2':[[50,88,'GOL'],[23,73,'ZAG'],[50,76,'ZAG'],[77,73,'ZAG'],[12,48,'LAT'],[34,55,'MEI'],[50,42,'VOL'],[66,55,'MEI'],[88,48,'LAT'],[36,19,'ATA'],[64,19,'ATA']],
'3-4-3':[[50,88,'GOL'],[23,73,'ZAG'],[50,76,'ZAG'],[77,73,'ZAG'],[13,48,'MEI'],[38,54,'VOL'],[62,54,'MEI'],[87,48,'MEI'],[20,24,'ATA'],[50,17,'ATA'],[80,24,'ATA']]};
const DEFAULT_PLAYERS=[{"id":1,"name":"Pickford","role":"GOL","number":1},{"id":2,"name":"ticolé","role":"GOL","number":2},{"id":3,"name":"joao goleiro","role":"GOL","number":3},{"id":4,"name":"Trakina","role":"ZAG","number":1},{"id":5,"name":"Marcos","role":"ZAG","number":3},{"id":6,"name":"João","role":"LAT","number":4},{"id":7,"name":"Bryan","role":"VOL","number":5},{"id":8,"name":"Heberton","role":"MEI","number":6},{"id":9,"name":"yan","role":"MEI","number":7},{"id":10,"name":"Micha","role":"MEI","number":8},{"id":11,"name":"Japa","role":"ZAG","number":9},{"id":12,"name":"VinniNelli","role":"VOL","number":10},{"id":13,"name":"leozin","role":"MEI","number":11},{"id":14,"name":"Cafu","role":"LAT","number":12},{"id":15,"name":"Taffarel","role":"ATA","number":13},{"id":16,"name":"Kelvin","role":"MEI","number":14},{"id":17,"name":"Rato","role":"ZAG","number":15},{"id":18,"name":"Renato","role":"MEI","number":16},{"id":19,"name":"Lucas Levi","role":"LAT","number":17},{"id":20,"name":"paulista","role":"ATA","number":18},{"id":21,"name":"Salah","role":"MEI","number":19},{"id":22,"name":"Júlio César","role":"ZAG","number":20},{"id":23,"name":"Betão","role":"ATA","number":21},{"id":24,"name":"croco","role":"VOL","number":22},{"id":25,"name":"Léo NaNe","role":"ATA","number":23},{"id":26,"name":"Jonilson","role":"ATA","number":24},{"id":27,"name":"Cláudio","role":"ATA","number":25},{"id":28,"name":"Pêpi","role":"VOL","number":26},{"id":29,"name":"Igor","role":"ATA","number":27},{"id":30,"name":"Rafael Martins","role":"VOL","number":28},{"id":31,"name":"TH","role":"VOL","number":29},{"id":32,"name":"CALIXTO","role":"MEI","number":30}];
const STORAGE_KEY='fcc_elenco_v3';
let players=DEFAULT_PLAYERS.map(p=>({...p})),team=Array(11).fill(null),active=null,editing=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){
const formation=F[$('formation').value]||[];
document.querySelectorAll('.slot').forEach(e=>e.remove());
formation.forEach(([x,y,role],i)=>{
const p=players.find(p=>p.id===team[i]);const b=document.createElement('button');
b.className='slot '+(p?'':'empty ')+(active===i?'active':'');b.style.left=x+'%';b.style.top=y+'%';
b.innerHTML=p?`<svg viewBox="0 0 48 48"><path d="M13 5 L20 8 L28 8 L35 5 L47 15 L40 25 L35 21 L35 44 L13 44 L13 21 L8 25 L1 15Z" fill="${i===0?'#d99a17':'#173b78'}" stroke="white"/><text x="24" y="30" fill="white" text-anchor="middle" font-size="16">${p.number}</text></svg><b>${esc(p.name)}</b>`:`<i>+</i><b>${role}</b>`;
b.onclick=()=>{active=i;$('filter').value='';$('hint').textContent='Posição '+roles[role]+': escolha um jogador.';render()};$('field').appendChild(b);
});
const n=team.filter(Boolean).length;$('count').textContent=n+'/11';$('finish').disabled=n!==11;
$('players').innerHTML='';
players.filter(p=>!$('filter').value||p.role===$('filter').value).forEach(p=>{
const b=document.createElement('button');b.textContent=p.number+' · '+p.name+' — '+p.role;
b.disabled=team.includes(p.id)||(active!==null&&((active===0)!==(p.role==='GOL')));
b.onclick=()=>{if(active===null){$('hint').textContent='Clique primeiro em uma posição do campo.';return}team[active]=p.id;active=null;$('hint').textContent=team.every(Boolean)?'Time completo!':'Jogador adicionado. Escolha a próxima posição.';render()};$('players').appendChild(b);
});
$('remove').classList.toggle('hidden',active===null||!team[active]);
$('adminList').innerHTML=players.map(p=>`<tr><td>${esc(p.name)}</td><td>${p.number}</td><td>${p.role}</td><td><button data-edit="${p.id}">Editar</button><button data-del="${p.id}">Excluir</button></td></tr>`).join('');
}
function clearTeam(){team=Array(11).fill(null);active=null;$('result').textContent='';render()}
$('formation').onchange=()=>{if(team.some(Boolean)&&!confirm('Trocar formação e limpar o time?')){$('formation').value=Object.keys(F).find(k=>F[k]===lastFormation)||'';return}lastFormation=F[$('formation').value];clearTeam()};
let lastFormation=null;
$('filter').onchange=render;$('reset').onclick=clearTeam;
$('remove').onclick=()=>{team[active]=null;active=null;render()};
$('finish').onclick=()=>{if(team.some(v=>!v))return;$('result').textContent='Escalação montada: '+team.map(id=>players.find(p=>p.id===id).name).join(', ')+'. Neste protótipo nenhum voto é enviado ao servidor.'};
$('public').onclick=()=>{$('publicPage').classList.remove('hidden');$('adminPage').classList.add('hidden')};
$('admin').onclick=()=>{$('adminPage').classList.remove('hidden');$('publicPage').classList.add('hidden')};
function cancel(){editing=null;$('playerForm').reset()}
$('cancel').onclick=cancel;
$('playerForm').onsubmit=e=>{e.preventDefault();const p={id:editing||Date.now(),name:$('name').value.trim(),number:Number($('number').value),role:$('role').value};if(editing)players=players.map(x=>x.id===editing?p:x);else players.push(p);localStorage.setItem(STORAGE_KEY,JSON.stringify(players));cancel();render()};
$('adminList').onclick=e=>{const edit=Number(e.target.dataset.edit),del=Number(e.target.dataset.del);if(edit){const p=players.find(p=>p.id===edit);editing=edit;$('name').value=p.name;$('number').value=p.number;$('role').value=p.role}if(del&&confirm('Excluir jogador?')){players=players.filter(p=>p.id!==del);team=team.map(id=>id===del?null:id);localStorage.setItem(STORAGE_KEY,JSON.stringify(players));render()}};
function init(){
 try {
  const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');
  if(Array.isArray(saved)){
   players=saved;
  } else {
   // Recupera somente jogadores adicionais da versão anterior.
   const old=JSON.parse(localStorage.getItem('elenco_v2')||'[]');
   const legacy=JSON.parse(localStorage.getItem('elenco')||'[]');
   const known=new Set(players.map(p=>p.name.toLocaleLowerCase('pt-BR')));
   for(const p of [...(Array.isArray(old)?old:[]),...(Array.isArray(legacy)?legacy:[])]){
    if(!p || typeof p.name!=='string' || !roles[p.role]) continue;
    const name=p.name.trim().toLocaleLowerCase('pt-BR');
    if(!name||known.has(name))continue;
    known.add(name);
    players.push({id:Math.max(...players.map(x=>Number(x.id)||0))+1,name:p.name.trim(),number:Number(p.number)||0,role:p.role});
   }
   localStorage.setItem(STORAGE_KEY,JSON.stringify(players));
  }
 } catch(error){console.warn('Elenco local indisponível; usando elenco inicial.',error);}
 Object.entries(roles).forEach(([k,v])=>{$('filter').add(new Option(v,k));$('role').add(new Option(v,k))});
 $('hint').textContent='Elenco disponível. Escolha uma formação e clique em uma posição.';
 render();
}
init();
