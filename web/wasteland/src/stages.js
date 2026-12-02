export const stages = [
  {name:'风蚀驿道', groups:[0,1], tip:'滚甲加速，猎犬从两翼包抄', duration:60, health:1.0, speed:.96, damage:.9, gap:[1.6,.88], tint:'#c48d410c', accent:'#edb75d'},
  {name:'盐壳裂谷', groups:[2,3], tip:'硬壳抗机炮，蠕虫潜沙减伤', duration:75, health:1.40, speed:1.02, damage:1, gap:[1.45,.80], tint:'#e5e7cf36', accent:'#cddabb'},
  {name:'余晖坡地', groups:[4,5], tip:'灯蛾绕行，堡龟抵抗爆炸', duration:90, health:1.70, speed:1.10, damage:1.10, gap:[1.35,.71], tint:'#c2553c24', accent:'#f49968'},
  {name:'失电中继站', groups:[6,7], tip:'优先集火远程机偶与治疗水母', duration:105, health:1.90, speed:1.12, damage:1.15, gap:[1.34,.70], tint:'#274e5440', accent:'#87c9be'},
  {name:'熔炉矿道', groups:[8,9], tip:'拦下近车钻机，提防针尾毒伤', duration:120, health:2.0, speed:1.20, damage:1.30, gap:[1.30,.65], tint:'#713c3534', accent:'#f38762'},
];

export function stageStats(spec, stage) {
  return { hp:Math.round(spec.hp*stage.health), speed:Math.round(spec.speed*stage.speed), damage:Math.round(spec.damage*stage.damage) };
}

// At each interval a formation joins from the two shoulders, closer to the car.
export const assaults = [
  {every:17, count:4, y:278}, {every:17, count:5, y:310},
  {every:16, count:6, y:327}, {every:16, count:6, y:365},
  {every:17, count:7, y:355},
];
