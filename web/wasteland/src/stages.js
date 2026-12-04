export const stages = [
  {name:'风蚀驿道', groups:[0,1], tip:'滚甲加速，猎犬从两翼包抄', duration:60, health:1.0, speed:.96, damage:.9, gap:[1.6,.88], tint:'#c48d410c', accent:'#edb75d',
    story:{title:'三声车铃', objective:'守住驿口，等末班车驶离卫生所。', reply:'车铃响了三声。末班车上路了。',
      radio:[
        {speaker:'岑姨 · 末班车司机', lines:['沙墙快到卫生所了。','护士还在抬最后一副担架。','护路车，你那边听得见吗？']},
        {speaker:'阿禾 · 随车学徒', lines:['喇叭坏了，我把自行车铃拴在窗边了。','听见三声，就是人齐了。','再替我们守一会儿，好吗？']},
      ]}},
  {name:'盐壳裂谷', groups:[2,3], tip:'硬壳抗机炮，蠕虫潜沙减伤', duration:75, health:1.40, speed:1.02, damage:1, gap:[1.45,.80], tint:'#e5e7cf36', accent:'#cddabb',
    story:{title:'盐上的脚印', objective:'守住谷口，等末班车脱离软盐。', reply:'轮胎咬上了硬地。阿禾跳回踏板。',
      radio:[
        {speaker:'岑姨 · 末班车司机', lines:['右后轮陷进去了。病人刚睡着，','我不敢猛踩油门。']},
        {speaker:'阿禾 · 随车学徒', lines:['我把行李架的木板拆了，垫在轮子底下。','你看住谷口。车出来，我就摇铃。']},
      ]}},
  {name:'余晖坡地', groups:[4,5], tip:'灯蛾绕行，堡龟抵抗爆炸', duration:90, health:1.70, speed:1.10, damage:1.10, gap:[1.35,.71], tint:'#c2553c24', accent:'#f49968',
    story:{title:'借一盏灯', objective:'守住坡顶，让末班车跟着你的尾灯过弯。', reply:'末班车转过坡顶。岑姨闪了两下车灯。',
      radio:[
        {speaker:'岑姨 · 末班车司机', lines:['天还亮着，我却看不见弯道了。','那些蛾子把两盏车灯扑得严严实实。']},
        {speaker:'阿禾 · 随车学徒', lines:['我看见你的尾灯了，就在坡顶。','别熄啊。岑姨说，只要那一点红还在，','她闭着眼也认得这个弯。']},
      ]}},
  {name:'失电中继站', groups:[6,7], tip:'优先集火远程机偶与治疗水母', duration:105, health:1.90, speed:1.12, damage:1.15, gap:[1.34,.70], tint:'#274e5440', accent:'#87c9be',
    story:{title:'有人应答', objective:'守住中继站，把末班车的消息送进矿道。', reply:'喇叭里终于有了人声。“南门给你们留着。”',
      radio:[
        {speaker:'阿禾 · 随车学徒', lines:['我喊了半路，矿道里一直没人应。','中继站的蓄电池是空的。岑姨，借个电？']},
        {speaker:'岑姨 · 末班车司机', lines:['接上了。你再喊一遍，慢点说。','护路车，帮我守着站门。他们听见了，','才知道南门外还有一车人。']},
      ]}},
  {name:'熔炉矿道', groups:[8,9], tip:'拦下近车钻机，提防针尾毒伤', duration:120, health:2.0, speed:1.20, damage:1.30, gap:[1.30,.65], tint:'#713c3534', accent:'#f38762',
    story:{title:'给你留个座', objective:'守住南门，护送最后一副担架进站。', reply:'三声铃响。车门还开着。阿禾往里挪了一个座。',
      radio:[
        {speaker:'南门值班员', lines:['看见你们了！轮椅走左边，担架递给我。','护路车，门外那段再拜托你一会儿。']},
        {speaker:'阿禾 · 随车学徒', lines:['岑姨让我再数一遍。我数了，还差一个。','差你呀。听见三声铃就回来，','靠窗的座位给你留着。']},
      ]}},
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
