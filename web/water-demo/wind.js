import { drawWind as drawStreaks } from '../../js/gentle-wind';
export function drawWind(context, width, height, time, speed, boost, enabled) {
  context.clearRect(0, 0, width, height);
  drawStreaks(context, width, height, time * .5, speed, boost, enabled);
}
