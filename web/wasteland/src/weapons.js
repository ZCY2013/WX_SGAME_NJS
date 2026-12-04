// The rack, reward cards and combat all read the same weapon definitions.
function mod(name, note, stat, amount, multiply = false) {
  return { name, note, stat, amount, multiply };
}

export const weapons = {
  gun: {
    name:'速射机炮', color:'#ffc263', note:'快速打击单个目标', damage:9, range:425, delay:.32, mag:12, reload:1.35, focusBonus:0,
    mods:[mod('连发节拍','射击间隔缩短 20%','delay',.8,true), mod('扩容弹带','弹匣容量 +6','mag',6), mod('追击标记','手动集火伤害 +8','focusBonus',8)],
  },
  arc: {
    name:'电弧线圈', color:'#6bf2de', note:'闪电在邻近敌人间跳跃', damage:8, range:425, delay:.95, mag:5, reload:1.6, jumps:2, leap:102, tail:0,
    mods:[mod('串联节点','额外跳跃 1 次','jumps',1),mod('跨距放电','跳跃距离 +34','leap',34),mod('末端电涌','末端小范围伤害 +10','tail',10)],
  },
  shock: {
    name:'震荡炮',color:'#ff925f',note:'命中后向外扩散震波',damage:17,range:425,delay:1.3,mag:4,reload:1.65,radius:65,echo:0,core:0,
    mods:[mod('扩张波环','震波半径 +20','radius',20),mod('回声震荡','追加余震伤害 +8','echo',8),mod('震心增压','震中心区伤害 +14','core',14)],
  },
  ice: {
    name:'冷凝束',color:'#a2dfff',note:'用冷凝光束减速目标',damage:10,range:425,delay:.66,mag:7,reload:1.45,slowTime:2,slowRatio:.51,split:0,
    mods:[mod('迟滞晶体','减速持续 +1 秒','slowTime',1),mod('深冷棱镜','减速增加 9 个百分点','slowRatio',.09),mod('折光分束','多命中 1 个邻敌','split',1)],
  },
  rail: {
    name:'磁轨针',color:'#d4a4ff',note:'沿直线贯穿敌群',damage:17,range:425,delay:1.12,mag:6,reload:1.5,width:19,pierce:0,bossBonus:0,
    mods:[mod('展宽磁轨','贯穿半宽 +6','width',6),mod('穿阵加速','每穿过一敌增伤 +6','pierce',6),mod('巨兽猎针','对首领伤害 +26','bossBonus',26)],
  },
  orbit: {
    name:'回旋环刃',color:'#80e7ca',note:'刃环绕车收放，切过近敌',damage:23,orbit:78,count:2,spin:2.6,blade:13,
    mods:[mod('增设卫刃','环绕刀刃 +1','count',1),mod('疾转轴承','每秒多转 45°','spin',Math.PI/4),mod('加宽刃缘','刀刃命中半径 +6','blade',6)],
  },
  scatter: {
    name:'碎星散射器',color:'#ffd785',note:'近程扇射，多枚可叠中',damage:7,range:157,delay:.78,mag:6,reload:1.55,pellets:5,angle:.32,close:0,
    mods:[mod('分星弹簇','每次散射弹丸 +2','pellets',2),mod('广角导槽','散射全角增加 12°','angle',Math.PI/30),mod('贴身冲击','近身每枚伤害 +5','close',5)],
  },
  frost: {
    name:'霜潮发生器',color:'#84defc',note:'释放环形寒潮，群体减速',damage:14,range:202,delay:2.6,mag:3,reload:2.8,slowTime:2.1,slowRatio:.53,linger:0,shatter:0,
    mods:[mod('寒潮扩界','寒潮半径 +28','range',28),mod('冻土残留','留下霜场 +1 秒','linger',1),mod('碎冰共振','对已减速敌人增伤 +12','shatter',12)],
  },
  flame: {
    name:'赤焰喷流',color:'#ff975c',note:'近程锥形喷流，附加灼烧',damage:2.3,range:166,delay:.16,mag:18,reload:1.75,angle:.35,burn:4,
    mods:[mod('长焰喷口','喷流长度 +28','range',28),mod('分流火舌','喷流全角增加 16°','angle',Math.PI*8/180),mod('灼痕蓄热','每秒灼伤 +5','burn',5)],
  },
  heavy: {
    name:'蓄能重炮',color:'#ffbf82',note:'每次蓄能后打出一记重击',damage:96,range:465,delay:0,mag:1,reload:4.8,opening:0,
    mods:[mod('重锤核心','单发伤害 +32','damage',32),mod('飞轮充能','蓄能时间缩短 18%','reload',.82,true),mod('先手震击','对半血以上增伤 +30','opening',30)],
  },
  beacon: {
    name:'星落信标',color:'#ffa9d8',note:'标记落点，延迟大范围轰击',damage:29,range:480,delay:2.85,mag:3,reload:3.4,radius:110,warning:.78,satellites:0,
    mods:[mod('宽域标定','轰击半径 +22','radius',22),mod('快响应脉冲','落点等待缩短 25%','warning',.75,true),mod('伴星齐落','追加 1 个小型落点','satellites',1)],
  },
};

export const MOD_CAP = 3;

export function mount(id) {
  const def = weapons[id];
  return { ...def, id, level:1, ranks:[0,0,0], ammo:def.mag, clock:0, reloading:false, phase:0 };
}

export function tune(slot, index) {
  const m = slot.mods[index];
  if (!m || slot.ranks[index] >= MOD_CAP) return;
  const before = slot[m.stat];
  slot[m.stat] = m.multiply ? before*m.amount : before+m.amount;
  if (m.stat === 'mag' && !slot.reloading) slot.ammo += m.amount;
  if (m.stat === 'reload' && slot.reloading) slot.clock *= slot.reload/before;
  slot.ranks[index]++;
  slot.level++;
}

export function bladePositions(slot, car) {
  const radius=slot.orbit*(.74+.26*Math.cos(slot.phase*.66));
  return Array.from({length:slot.count}, (_, i) => {
    const angle = slot.phase + i * Math.PI * 2 / slot.count;
    return { angle, radius, x:car.x+Math.cos(angle)*radius, y:car.y+Math.sin(angle)*radius };
  });
}
