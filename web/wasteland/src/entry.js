import { createSession } from './screen.js';
import { families, traits, monsters } from './roster.js';
import { weapons } from './combat.js';
import { stages, stageStats } from './stages.js';

GameGlobal.wasteland = { createSession, families, traits, monsters, weapons, stages, stageStats };
