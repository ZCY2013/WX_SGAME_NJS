import { rounded } from './hub-drawing';
import { hitchAngle } from './driving-world';

function drawLevels(hub, card) {
  const { ctx: c, width: w, height: h } = hub;
  const { mode, rules, levelButtons } = hub.session;
  const { title, color, background } = card;
  c.fillStyle = background; c.fillRect(0, 0, w, h);
  hub.label(`${title} · 选关`, w / 2, 51, 24, '#173F47', 'center', w - 44);
  for (const b of levelButtons) {
    const level = rules.levels[b.id];
    const mapWidth = Math.min(73, b.w * 0.34);
    const mx = b.x + 9, my = b.y + 8, mh = b.h - 16;
    rounded(c, b.x, b.y, b.w, b.h, 15, '#FFFCF2');
    rounded(c, mx, my, mapWidth, mh, 8, background);
    drawLevelPreview(hub, mode, level, mx, my, mapWidth, mh, color);
    const tx = mx + mapWidth + 9;
    const copyWidth = b.x + b.w - tx - 8;
    hub.label(`${b.id + 1}. ${level.title}`, tx, b.y + b.h * 0.29, 17, '#173F47', 'left', copyWidth);
    hub.label(level.detail, tx, b.y + b.h * 0.56, 11, '#526B67', 'left', copyWidth);
    const goal = mode === 'cargo' ? `至少送达 ${level.minimum} 箱` : mode === 'parking'
      ? `车位宽 ${(level.bay.right - level.bay.left).toFixed(1)} 米`
      : '把两辆对手撞出擂台';
    hub.label(goal, tx, b.y + b.h * 0.79, 11, color, 'left', copyWidth);
  }
}

function drawLevelPreview(hub, mode, level, x, y, w, h, color) {
  const c = hub.ctx;
  c.strokeStyle = color;
  c.lineWidth = 2.4;
  if (mode === 'arena') {
    const centerX = x + w / 2, centerY = y + h / 2;
    c.beginPath();
    c.arc(centerX, centerY, Math.min(w, h) / 2 - 7, 0, Math.PI * 2);
    c.stroke();
    const symbol = { flat: '—', tilt: '↘', turntable: '↺', wind: '≈' }[level.terrain];
    hub.label(symbol, centerX, centerY, 26, color, 'center');
    return;
  }
  const scale = Math.min((w - 8) / level.width, (h - 8) / level.depth);
  const px = value => x + w / 2 + value * scale;
  const py = value => y + h / 2 + value * scale;
  if (mode === 'parking') {
    const { bay } = level;
    c.fillStyle = '#68A9BE';
    c.fillRect(px(bay.left), py(bay.front), (bay.right - bay.left) * scale, (bay.back - bay.front) * scale);
    c.fillStyle = color;
    for (const wall of level.walls) {
      c.fillRect(px(wall.left), py(wall.front), Math.max(1, (wall.right - wall.left) * scale), Math.max(1, (wall.back - wall.front) * scale));
    }
    rounded(c, px(level.start[0]) - 2.5, py(level.start[1]) - 3.5, 5, 7, 1.5, '#CF8B22');
    return;
  }
  c.beginPath();
  c.moveTo(px(level.start[0]), py(level.start[1]));
  for (const [gx, gz] of level.guide) c.lineTo(px(gx), py(gz));
  c.lineTo(px(level.finish.x), py(level.finish.z));
  c.stroke();
}

export function drawDriving(hub, card) {
  const { mode, rules, game, buttons, touches, steeringPad, steering } = hub.session;
  if (!game) { drawLevels(hub, card); return; }
  const { ctx: c, width: w, height: h } = hub;
  const speed = `${Math.round(Math.abs(game.car.speed) * 3.6)} km/h`;
  const gauge = mode === 'cargo' ? [`货箱 ${game.crates.filter(crate => !crate.loose).length}/3`, speed]
    : mode === 'parking' ? [`挂车折角 ${Math.round(hitchAngle(game) * 180 / Math.PI)}°`, speed]
      : [`淘汰 ${game.rivals.filter(rival => rival.out).length}/${game.rivals.length}`, game.cooldown > 0 ? `${game.cooldown.toFixed(1)} 秒` : '冲刺就绪'];
  const gaugeX = w >= 620 ? 122 : w < 440 ? w - 188 : w / 2 - 88;
  rounded(c, gaugeX, 12, 176, 36, 12, '#FFFCF2');
  hub.label(gauge[0], gaugeX + 50, 30, 14, '#173F47', 'center');
  hub.label(gauge[1], gaugeX + 132, 30, 13, '#526B67', 'center');
  if (game.won === null) {
    rounded(c, gaugeX, 54, 176, 26, 10, '#FFFCF2');
    hub.label(`第 ${game.levelIndex + 1} 关 · ${rules.levels[game.levelIndex].title}`, gaugeX + 88, 67, 12, '#173F47', 'center');
    if (game.terrainHint) {
      rounded(c, gaugeX, 86, 176, 26, 10, '#FFFCF2');
      hub.label(game.terrainHint, gaugeX + 88, 99, 12, '#78415D', 'center');
    }
    if (mode === 'arena') {
      rounded(c, 12, 141, 80, 26, 10, '#FFFCF2');
      hub.label(game.edgeGuard ? '护边 1 次' : '护边已用', 52, 154, 12, '#78415D', 'center');
    }
  }
  if (game.won !== null) {
    c.fillStyle = '#223B4285'; c.fillRect(0, 0, w, h);
    const panelWidth = Math.min(332, w - 32);
    rounded(c, (w - panelWidth) / 2, h / 2 - 77, panelWidth, 170, 18, '#FFFCF2');
    hub.label(rules.titles[game.won ? 0 : 1], w / 2, h / 2 - 45, 24, '#173F47', 'center');
    hub.label(game.summary, w / 2, h / 2 - 6, 13, '#526B67', 'center', panelWidth - 24);
    drawDrivingActions(hub);
    return;
  }
  const active = new Set(touches.values());
  for (const button of buttons) {
    const pressed = active.has(button.id);
    const color = button.id === 'boost' && game.cooldown === 0 ? '#FFA0AF' : button.id === 'gas' ? '#FFAD68' : '#FFFCF2';
    rounded(c, button.x, button.y, button.w, button.h, 16, pressed ? '#173F47' : color);
    hub.label(button.title, button.x + button.w / 2, button.y + button.h / 2, 16, pressed ? '#FFFFFF' : '#173F47', 'center');
  }
  const { x, y, w: padWidth, h: padHeight } = steeringPad;
  rounded(c, x, y, padWidth, padHeight, 16, '#FFFCF2');
  rounded(c, x + 15, y + padHeight * 0.35 - 2, padWidth - 30, 4, 2, '#B5C7C2');
  const knobX = x + padWidth / 2 + (padWidth / 2 - 24) * (steering?.value ?? 0);
  c.beginPath(); c.arc(knobX, y + padHeight * 0.35, 8, 0, Math.PI * 2);
  c.fillStyle = steering ? '#3A8069' : '#173F47'; c.fill();
  hub.label('横拖转向', x + padWidth / 2, y + padHeight * 0.73, 13, '#173F47', 'center');
  drawDrivingActions(hub);
  const gapStart = x + padWidth + 8;
  const gapEnd = buttons[0].x - 8;
  const fitsBetweenControls = gapEnd - gapStart >= 280;
  const noticeWidth = Math.min(330, fitsBetweenControls ? gapEnd - gapStart : w - 24);
  const noticeX = fitsBetweenControls ? (gapStart + gapEnd) / 2 : w / 2;
  const noticeY = fitsBetweenControls ? h - 53 : y - 42;
  rounded(c, noticeX - noticeWidth / 2, noticeY, noticeWidth, 33, 12, '#FFFCF2');
  hub.label(game.status, noticeX, noticeY + 16.5, 13, '#173F47', 'center', noticeWidth - 16);
}

function drawDrivingActions(hub) {
  for (const button of hub.session.actions()) {
    const primary = button.id === 'next' || (button.id === 'restart' && hub.session.game.won !== null);
    rounded(hub.ctx, button.x, button.y, button.w, button.h, 12, primary ? '#3A8069' : '#FFFCF2');
    hub.label(button.title, button.x + button.w / 2, button.y + button.h / 2, 14, primary ? '#FFFFFF' : '#173F47', 'center');
  }
}
