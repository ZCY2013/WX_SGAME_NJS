const snow = '#F7F5E9', orange = '#FF7847', pine = 'rgba(15,42,39,.88)';
function label(ctx, value, x, y, size, color = snow, weight = 650) {
  ctx.font = weight + ' ' + size + 'px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillStyle = color; ctx.textBaseline = 'middle'; ctx.fillText(value, x, y);
}
function plate(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(x + 4, y);
  ctx.arcTo(x + w, y, x + w, y + h, 4); ctx.arcTo(x + w, y + h, x, y + h, 4);
  ctx.arcTo(x, y + h, x, y, 4); ctx.arcTo(x, y, x + w, y, 4); ctx.fill();
}
function arrow(ctx, x, y, color, direction) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(direction);
  ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.moveTo(1, -5); ctx.lineTo(6, 0); ctx.lineTo(1, 5); ctx.stroke();
  ctx.restore();
}
export function trailLayout(w, h, safe) {
  const fits = safe && safe.right <= w && safe.bottom <= h && safe.right - safe.left > w * .7 && safe.bottom - safe.top > h * .7;
  const left = fits ? safe.left : 0, right = fits ? w - safe.right : 0, top = fits ? safe.top : 0, bottom = fits ? h - safe.bottom : 0;
  const x = Math.max(w * .06, left + 12), y = h - Math.max(h * .11, bottom + 10) - 46;
  const size = Math.min(68, Math.max(52, Math.round(w * .08)));
  const edge = w - Math.max(w * .04, right + 12), foot = h - Math.max(h * .06, bottom + 8);
  return { w, h, left, top, gear: [x, y - 54, 234, 44], start: [x, y, 122, 46], mountain: [x + 130, y, 104, 46],
    jump: [edge - size * 2 - 10, foot - size, size, size], tuck: [edge - size, foot - size, size, size],
    speed: [Math.max(w * .04, left + 12), foot - 45, 132, 45] };
}
function drawGear(c, box, snowboard) {
  const [x, y, w, h] = box, half = w / 2;
  plate(c, ...box, pine);
  plate(c, x + (snowboard ? half : 0) + 3, y + 3, half - 6, h - 6, snow);
  for (const board of [false, true]) {
    const cx = x + (board ? half : 0) + half / 2, cy = y + h / 2;
    const active = board === snowboard, ink = active ? '#12312D' : snow;
    c.save(); c.translate(cx - 24, cy); c.rotate(.32);
    c.lineCap = 'round'; c.strokeStyle = ink; c.lineWidth = board ? 9 : 3;
    c.beginPath();
    for (const dx of board ? [0] : [-3, 3]) {
      c.moveTo(dx, board ? -8 : -11); c.lineTo(dx, board ? 8 : 11);
    }
    c.stroke();
    c.fillStyle = active ? orange : '#12312D';
    c.fillRect(-5, -4, 10, 2); c.fillRect(-5, 2, 10, 2);
    c.restore();
    label(c, board ? '单板' : '双板', cx - 7, cy, 16, ink, active ? 750 : 600);
  }
}
export function drawTrailMenu(c, b, mountain, index, count, message, loading, snowboard) {
  const [x, y] = b.start, gearY = b.gear[1], size = Math.min(64, Math.max(34, b.h * .17));
  const shade = c.createLinearGradient(0, 0, b.w * .85, 0);
  shade.addColorStop(0, 'rgba(8,28,23,.78)'); shade.addColorStop(1, 'rgba(8,28,23,0)');
  c.fillStyle = shade; c.fillRect(0, 0, b.w, b.h); c.textAlign = 'left';
  label(c, (index + 1) + ' / ' + count, Math.max(x, b.left + 122), b.top + 31, 14);
  if (gearY - size - 43 > b.top + 59) {
    c.fillStyle = orange; c.fillRect(x, gearY - size - 45, 22, 4);
    label(c, '雪迹', x + 31, gearY - size - 43, 16);
  }
  label(c, mountain, x, gearY - size / 2 - 22, size, snow, 800);
  drawGear(c, b.gear, snowboard);
  if (!loading) {
    plate(c, ...b.start, orange); plate(c, ...b.mountain, pine);
    label(c, '自由滑', x + 17, y + 23, 17, '#1E201B', 700);
    arrow(c, x + 98, y + 23, '#1E201B', 0);
    label(c, '换雪场', b.mountain[0] + 13, y + 23, 16);
    arrow(c, b.mountain[0] + 83, y + 23, snow, 0);
  }
  const tip = snowboard ? '按住加速起步 · 横拖转向' : '横拖转向 · 按住蓄力，松开跳跃';
  if (message || b.h >= 320) label(c, message || tip, x, loading ? y + 23 : y + 61, 12);
}
export function drawBoardStart(c, b) {
  const [x, y, size] = b.tuck, right = x + size;
  plate(c, right - 136, y - 44, 136, 34, pine);
  c.textAlign = 'left';
  label(c, '按住加速起步', right - 122, y - 27, 14);
  arrow(c, right - size / 2, y - 27, orange, Math.PI / 2);
}
export function drawTrailSpeed(c, x, y, value) {
  plate(c, x, y, 132, 45, pine);
  c.fillStyle = orange; c.fillRect(x, y + 1, 4, 43);
  c.textAlign = 'right'; label(c, String(value), x + 79, y + 22, 34, snow, 750);
  c.textAlign = 'left'; label(c, 'km/h', x + 86, y + 27, 12);
}
export function drawTrailKey(c, box, jump, level) {
  const [x, y, size] = box, r = size / 2, cx = x + r, cy = y + r;
  c.beginPath(); c.arc(cx, cy, r - 1, 0, 2 * Math.PI);
  c.fillStyle = pine; c.fill(); c.strokeStyle = 'rgba(247,245,233,.65)'; c.lineWidth = 1; c.stroke();
  if (level > 0) {
    c.beginPath(); c.arc(cx, cy, r - 3, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * level);
    c.lineWidth = 3; c.strokeStyle = orange; c.stroke();
  }
  arrow(c, cx, cy - 9, snow, jump ? -Math.PI / 2 : -.12 * Math.PI);
  c.textAlign = 'center'; label(c, jump ? '跳跃' : '加速', cx, cy + 10, 13);
}
