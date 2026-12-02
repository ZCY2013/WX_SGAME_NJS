import GameHub from './game-hub';
import * as three from './hub-graphics';
import * as render from './render';

GameGlobal.vehiclePlatform = { three, render };
new GameHub();
