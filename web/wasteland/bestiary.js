const { families, monsters, traits } = wasteland;
const list=document.getElementById('list'), filter=document.getElementById('filter');
families.forEach((family, group)=>{
  filter.add(new Option(family.name,String(group)));
  const section=document.createElement('section'), title=document.createElement('h2'), desc=document.createElement('small');
  const stage=wasteland.stages.find(s=>s.groups.includes(group));
  title.textContent=family.name;desc.textContent=stage.name+' · '+family.behaviour;title.append(desc);section.append(title);
  const grid=document.createElement('div');grid.className='records';
  for(const e of monsters.filter(m=>m.group===group)){
    const row=document.createElement('div');row.className='record';
    const art=document.createElement('span');art.className='portrait';art.style.backgroundPosition=(e.sprite%10*100/9)+'% '+Math.floor(e.sprite/10)*10+'%';
    const info=document.createElement('div'),num=document.createElement('small'),name=document.createElement('strong'),effect=document.createElement('p'),stats=document.createElement('p');
    num.textContent=String(e.id).padStart(3,'0');name.textContent=e.name;effect.textContent=traits[e.trait][0]+' · '+traits[e.trait][1];
    const values=wasteland.stageStats(e,stage);
    stats.textContent='耐久 '+values.hp+' / 移速 '+values.speed+' / 伤害 '+values.damage;
    info.append(num,name,effect,stats);row.append(art,info);grid.append(row);
  }
  section.append(grid);list.append(section);
});
filter.onchange=()=>Array.from(list.children).forEach((s,i)=>{s.hidden=filter.value!=='all'&&Number(filter.value)!==i;});
