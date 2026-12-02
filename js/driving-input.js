export function contains(button, finger) {
  const x = finger.clientX ?? finger.x;
  const y = finger.clientY ?? finger.y;
  return x >= button.x && x <= button.x + button.w && y >= button.y && y <= button.y + button.h;
}

export function dragSteer(distance, range) {
  const amount = Math.max(0, Math.abs(distance) - 5) / (range - 5);
  return Math.sign(distance) * Math.min(1, amount);
}
