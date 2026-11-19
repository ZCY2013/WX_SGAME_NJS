const games = {
  race: ['小小赛车手', 'web/race.html'],
};
const game = games[new URLSearchParams(location.search).get('game')];
const player = document.getElementById('player');
if (game) {
  document.title = game[0] + ' · 小小游乐场';
  document.getElementById('game-title').textContent = game[0];
  const frame = document.createElement('iframe');
  frame.className = 'player-frame'; frame.title = game[0]; frame.src = game[1];
  frame.allow = 'fullscreen; autoplay';
  frame.addEventListener('load', () => frame.contentWindow.focus());
  player.append(frame);
} else {
  player.className = 'player-error';
  player.innerHTML = '<p>没有找到这个游戏。</p><a href="index.html">返回大厅，重新选择</a>';
}
