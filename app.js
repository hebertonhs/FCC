const $=id=>document.getElementById(id);
const roles={GOL:'Goleiro',ZAG:'Zagueiro',LAT:'Lateral',VOL:'Volante',MEI:'Meia',ATA:'Atacante'};
const F={
'4-3-3':[[50,88,'GOL'],[13,70,'LAT'],[37,73,'ZAG'],[63,73,'ZAG'],[87,70,'LAT'],[23,50,'MEI'],[50,56,'VOL'],[77,50,'MEI'],[20,26,'ATA'],[50,19,'ATA'],[80,26,'ATA']],
'4-4-2':[[50,88,'GOL'],[13,70,'LAT'],[37,73,'ZAG'],[63,73,'ZAG'],[87,70,'LAT'],[15,48,'MEI'],[38,54,'VOL'],[62,54,'MEI'],[85,48,'MEI'],[36,22,'ATA'],[64,22,'ATA']],
'4-2-3-1':[[50,88,'GOL'],[13,72,'LAT'],[37,74,'ZAG'],[63,74,'ZAG'],[87,72,'LAT'],[35,57,'VOL'],[65,57,'VOL'],[18,35,'MEI'],[50,37,'MEI'],[82,35,'MEI'],[50,17,'ATA']],
'3-5-2':[[50,88,'GOL'],[23,73,'ZAG'],[50,76,'ZAG'],[77,73,'ZAG'],[12,48,'LAT'],[34,55,'MEI'],[50,42,'VOL'],[66,55,'MEI'],[88,48,'LAT'],[36,19,'ATA'],[64,19,'ATA']],
'3-4-3':[[50,88,'GOL'],[23,73,'ZAG'],[50,76,'ZAG'],[77,73,'ZAG'],[13,48,'MEI'],[38,54,'VOL'],[62,54,'MEI'],[87,48,'MEI'],[20,24,'ATA'],[50,17,'ATA'],[80,24,'ATA']]};
const STORAGE_KEY='fcc_elenco_v3';
const LEGACY_ROSTER=new Set(['pickford','ticolé','joao goleiro','trakina','marcos','joão','bryan','heberton','yan','micha','japa','vinninelli','leozin','cafu','taffarel','kelvin','rato','renato','lucas levi','paulista','salah','júlio césar','betão','croco','léo nane','jonilson','cláudio','pêpi','igor','rafael martins','th','calixto'].map(name=>name.toLocaleLowerCase('pt-BR')));
let players=[],team=Array(11).fill(null),active=null,editing=null,lastFormation=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){
 const formation=F[$('formation').value]||[];
 document.querySelectorAll('.slot').forEach(e=>e.remove());
 formation.forEach(([x,y,role],i)=>{
  const p=players.find(p=>p.id===team[i]),b=document.createElement('button');
  b.className='slot '+(p?'':'empty ')+(active===i?'active':'');b.style.left=x+'%';b.style.top=y+'%';
  const outline='M13 5 L20 8 L28 8 L35 5 L47 15 L40 25 L35 21 L35 44 L13 44 L13 21 L8 25 L1 15Z';
  const shirt=p?.role==='GOL'
   ?`<svg viewBox="0 0 48 48"><defs><clipPath id="shirt-${i}"><path d="${outline}"/></clipPath></defs><path d="${outline}" fill="#C76E00" stroke="white"/><path d="M20 8 Q24 14 28 8 L27 5 L21 5Z" fill="#00ff00"/><path d="M1 15 L8 25 L12 22 L7 12Z M47 15 L40 25 L36 22 L41 12Z" fill="#00ff00" clip-path="url(#shirt-${i})"/><path d="${outline}" fill="none" stroke="white"/></svg>`
   :`<svg viewBox="0 0 48 48"><defs><clipPath id="shirt-${i}"><path d="${outline}"/></clipPath></defs><path d="${outline}" fill="#16833c" stroke="white"/><path d="M-5 0 L55 0 L-5 48Z" fill="#d9272e" clip-path="url(#shirt-${i})"/><path d="${outline}" fill="none" stroke="white"/></svg>`;
  b.innerHTML=p?`${shirt}<b>${esc(p.name)}</b>`:`<i>+</i><b>${role}</b>`;
  b.onclick=()=>{active=i;$('filter').value='';$('hint').textContent=`Posição ${roles[role]}: escolha um jogador.`;render()};$('field').appendChild(b);
 });
 const n=team.filter(Boolean).length;$('count').textContent=n+'/11';$('finish').disabled=n!==11;$('players').innerHTML='';
 players.filter(p=>!$('filter').value||p.role===$('filter').value).forEach(p=>{
  const b=document.createElement('button');b.textContent=`${p.name} — ${roles[p.role]}`;
  b.disabled=team.includes(p.id)||(active!==null&&((active===0)!==(p.role==='GOL')));
  b.onclick=()=>{if(active===null){$('hint').textContent='Clique primeiro em uma posição do campo.';return}team[active]=p.id;active=null;$('hint').textContent=team.every(Boolean)?'Time completo!':'Jogador adicionado. Escolha a próxima posição.';render()};$('players').appendChild(b);
 });
 $('remove').classList.toggle('hidden',active===null||!team[active]);
 $('adminList').innerHTML=players.map(p=>`<tr><td>${esc(p.name)}</td><td>${roles[p.role]}</td><td><button data-edit="${p.id}">Editar</button><button data-del="${p.id}">Excluir</button></td></tr>`).join('');
}
function clearTeam(){team=Array(11).fill(null);active=null;$('result').textContent='';render()}
$('formation').onchange=()=>{if(team.some(Boolean)&&!confirm('Trocar formação e limpar o time?')){$('formation').value=Object.keys(F).find(k=>F[k]===lastFormation)||'';return}lastFormation=F[$('formation').value];clearTeam()};
$('filter').onchange=render;$('reset').onclick=clearTeam;
$('remove').onclick=()=>{team[active]=null;active=null;render()};
$('finish').onclick=()=>{if(team.some(v=>!v))return;$('result').textContent='Escalação montada: '+team.map(id=>players.find(p=>p.id===id).name).join(', ')+'. Neste protótipo nenhum voto é enviado ao servidor.'};
$('public').onclick=()=>{$('publicPage').classList.remove('hidden');$('adminPage').classList.add('hidden')};
$('admin').onclick=()=>{$('adminPage').classList.remove('hidden');$('publicPage').classList.add('hidden')};
function cancel(){editing=null;$('playerForm').reset()}
$('cancel').onclick=cancel;
$('playerForm').onsubmit=e=>{e.preventDefault();const p={id:editing||Date.now(),name:$('name').value.trim(),role:$('role').value};if(editing)players=players.map(x=>x.id===editing?p:x);else players.push(p);localStorage.setItem(STORAGE_KEY,JSON.stringify(players));cancel();render()};
$('adminList').onclick=e=>{const edit=Number(e.target.dataset.edit),del=Number(e.target.dataset.del);if(edit){const p=players.find(p=>p.id===edit);editing=edit;$('name').value=p.name;$('role').value=p.role}if(del&&confirm('Excluir jogador?')){players=players.filter(p=>p.id!==del);team=team.map(id=>id===del?null:id);localStorage.setItem(STORAGE_KEY,JSON.stringify(players));render()}};
async function init(){
 try{
  const response=await fetch('players.json');if(!response.ok)throw new Error('Não foi possível carregar players.json');
  const defaults=await response.json();players=defaults;
  const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');
  if(Array.isArray(saved)){
   const names=new Set(defaults.map(p=>p.name.toLocaleLowerCase('pt-BR')));
   const custom=saved.filter(p=>{const name=String(p.name||'').trim().toLocaleLowerCase('pt-BR');return !names.has(name)&&!LEGACY_ROSTER.has(name)&&roles[p.role]}).map(({id,name,role})=>({id,name,role}));
   players=[...defaults,...custom];
  }
  localStorage.setItem(STORAGE_KEY,JSON.stringify(players));
 }catch(error){console.warn('Elenco indisponível; usando lista vazia.',error)}
 Object.entries(roles).forEach(([k,v])=>{$('filter').add(new Option(v,k));$('role').add(new Option(v,k))});
 $('hint').textContent='Elenco disponível. Escolha uma formação e clique em uma posição.';render();
}
init();
