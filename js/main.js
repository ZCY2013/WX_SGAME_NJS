import { hudCanvas as canvas } from './render';
import Music from './runtime/music';
import RaceScene from './race-scene';
import VehicleMotion from './vehicle-motion';
import ObstaclePhysics from './obstacle-physics';
import CameraRig from './camera-rig';
import { GATES, FINISH, CAR_DISTANCE, BOOST_SECONDS, NITRO_CHARGES, RAMPS, WORLD_SCALE, COURSE_ID, STAGES, SPEED, SUB_ROUTE, LANE_SCALE, RACE_SECONDS, CLOCK_RATE, stageAt, clamp } from './track';
import { startDive, stepDive } from './submarine-motion';
import { createRunLayout, newRunSeed } from './run-layout';
import { ReplayLibrary, RACE_SPLITS, timeDifference } from './race-replay';
import { sampleFlight, FLIGHT_LANDING_TIME } from './flight-motion';
import { sampleWaterSection } from './water-motion';
import { drawWind } from './gentle-wind';
import { advanceSpeed } from './speed-control';
import { createRivals, stepRival, updateDraft, DRAFT } from './race-rivals';
import { newDrift, cancelDrift, stepDrift, releaseDrift, driftHint } from './hairpin-drift';
import { hairpinDistanceScale } from './track';
import { FEATURES, newCourseEvents, railPose, railForm, railSpeed, iceGrip, stepCrossings, crossingHit, easeIn } from './course-events';

const ctx = canvas.getContext('2d');

const MODE_ROWS = [
  { mode: 'simple', top: .48, name: '简单模式', hint: '左右驾驶 · 自动加速', colors: ['#ffe891', '#ffc34e', '#493b35'] },
  { mode: 'advanced', top: .71, name: '复杂模式', hint: '手动油门刹车 · 点按氮气', colors: ['#b0f1cf', '#6dd0aa', '#244c4a'] },
];
const boostNames = { nitro: '氮气', draft: '尾流', drift: '漂移', fruit: '加速' };

function clockText(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function rect(x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.fill();
}

function panel(x, y, w, h, r, top, bottom = top) {
  const gradient = ctx.createLinearGradient(x, y, x, y + h);
  gradient.addColorStop(0, top);
  gradient.addColorStop(1, bottom);
  ctx.save();
  ctx.shadowColor = '#16364b66';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  rect(x, y, w, h, r, gradient);
  ctx.restore();
}

function text(value, x, y, size, color = '#fff', align = 'center') {
  ctx.fillStyle = color;
  ctx.font = `bold ${size}px sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

export default class Main {
  constructor({ manual = false, renderer, audioBase = '' } = {}) {
    this.manual = manual;
    this.state = 'menu';
    this.mode = 'simple';
    this.music = new Music(audioBase);
    this.scene = new RaceScene({ renderer });
    this.motion = new VehicleMotion();
    this.physics = new ObstaclePhysics();
    this.cameraRig = new CameraRig();
    this.replayLibrary = new ReplayLibrary(wx);
    this.last = 0;
    this.hidden = false;
    this.startState();
    if (!manual) this.bindEvents();
  }

  bindEvents() {
    wx.onTouchStart(e => this.touchStart(e));
    wx.onTouchMove(e => this.touchMove(e));
    wx.onTouchEnd(e => this.touchEnd(e));
    wx.onTouchCancel(e => this.touchEnd(e, true));
    wx.onHide(() => {
      this.hidden = true;
      this.clearControls();
      this.music.stop();
    });
    wx.onShow(() => {
      this.hidden = false;
      this.last = 0;
      if (this.state === 'race') this.music.start();
    });
    if (wx.onWindowResize) wx.onWindowResize(({ windowWidth, windowHeight }) => {
      this.resize(windowWidth, windowHeight);
    });
    this.scene.renderer?.domElement.addEventListener('webglcontextrestored', () => { this.renderedState = null; });
    requestAnimationFrame(t => this.loop(t));
  }

  resize(width, height) {
    this.scene.resize(width, height);
    this.renderedState = null;
    this.clearControls();
  }

  clearControls() {
    this.steer = this.gas = this.brake = null;
    cancelDrift(this.drift);
  }

  startState(seed = newRunSeed(this.seed)) {
    this.renderedState = null;
    this.seed = seed >>> 0;
    this.replay = this.replayLibrary.start(this.mode, this.seed);
    const layout = createRunLayout(this.seed);
    this.events = newCourseEvents(this.seed);
    this.obstacles = layout.obstacles.map(item => ({ ...item, hit: false }));
    this.gates = layout.gates;
    this.flights = layout.flights;
    this.waters = layout.waters;
    this.waterPose = null;
    this.dive = null;
    this.subPose = null;
    this.hatchOpen = 0;
    this.recovered = false;
    this.wheelDistance = 0;
    this.windPhase = 0;
    this.flight = null;
    this.flightPose = sampleFlight(null, 0);
    this.timedOut = false;
    this.progress = 0;
    this.elapsed = 0;
    this.lane = 0;
    this.targetLane = 0;
    this.speed = this.mode === 'simple' ? SPEED.simple : 0;
    this.motion.reset(this.speed);
    this.physics.reset(this.obstacles, this.waters);
    this.scene.resetLayout(this.obstacles, this.gates, this.waters);
    this.cameraRig.reset(this);
    this.boost = 0;
    this.boostSource = null;
    this.nitroCharges = 0;
    this.rivals = createRivals(this.mode);
    this.place = this.rivals.length + 1;
    this.draft = { target: null, charge: 0 };
    this.draftBoosts = 0;
    this.drift = newDrift();
    this.bump = 0;
    this.collisionRecovery = null;
    this.jump = 0;
    this.rampsUsed = RAMPS.map(() => false);
    this.gatesDone = GATES.map(() => false);
    this.gateFeedback = null;
    this.fruitHits = 0;
    this.collisions = 0;
    this.best = null;
    this.steer = null;
    this.gas = null;
    this.brake = null;
  }

  touchStart(e) {
    const w = canvas.width;
    const h = canvas.height;
    let nitroTap = false;
    for (const finger of e.changedTouches) {
      if (this.state !== 'race') {
        let replaySeed;
        if (this.state === 'menu') {
          const row = MODE_ROWS.find(item => finger.clientY >= h * item.top && finger.clientY <= h * item.top + this.modeRowHeight(h, item.top));
          if (!row) return;
          const { left, right, latest } = this.modeButtons(row.mode);
          const x = finger.clientX / w;
          if (latest && x >= .57 && x <= .755) replaySeed = latest.seed;
          else if (x < left || x > right) return;
          this.mode = row.mode;
        } else {
          const { top, height } = this.resultButtons(h);
          if (finger.clientY < top || finger.clientY > top + height) return;
          const x = finger.clientX / w;
          if (x >= .60 && x <= .765) {
            this.music.stop();
            this.state = 'menu';
            this.startState();
            return;
          }
          if (x >= .415 && x <= .585) replaySeed = this.seed;
          else if (x < .235 || x > .40) return;
        }
        this.startState(replaySeed);
        this.state = 'race';
        this.music.start();
        return;
      }
      if (this.mode === 'advanced' && finger.clientX > w * 0.73) {
        const pad = Math.min(8, h * 0.025);
        const pedalX = finger.clientX >= w * 0.79 - pad && finger.clientX <= w * 0.97 + pad;
        if (pedalX && finger.clientY >= h * .27 - pad && finger.clientY <= h * .42 + pad) nitroTap = true;
        else if (pedalX && finger.clientY >= h * 0.49 - pad && finger.clientY <= h * 0.66 + pad) this.gas = finger.identifier;
        else if (pedalX && finger.clientY >= h * 0.72 - pad && finger.clientY <= h * 0.89 + pad) {
          this.brake = finger.identifier;
          cancelDrift(this.drift);
        }
      } else if (!this.steer && !this.events.onRail && (!this.dive || this.dive.canSteer)) {
        this.steer = { id: finger.identifier, x: finger.clientX, lane: this.targetLane };
      }
    }
    if (nitroTap) this.useNitro();
  }

  canUseNitro() {
    return this.mode === 'advanced' && this.nitroCharges > 0 && this.brake === null
      && !this.events.onRail && !this.dive && !this.collisionRecovery
      && (this.boost <= 0 || this.boostSource === 'nitro');
  }

  useNitro() {
    if (this.state !== 'race' || !this.canUseNitro()) return;
    this.nitroCharges--;
    this.boost += BOOST_SECONDS / NITRO_CHARGES;
    this.boostSource = 'nitro';
    this.music.playCue();
  }

  touchMove(e) {
    if (!this.steer || this.state !== 'race') return;
    for (const finger of e.touches) {
      if (finger.identifier === this.steer.id) {
        this.targetLane = clamp(this.steer.lane + (finger.clientX - this.steer.x) / (canvas.width * 0.26), -0.82, 0.82);
        break;
      }
    }
  }

  touchEnd(e, cancelled = false) {
    for (const finger of e.changedTouches) {
      if (this.steer && finger.identifier === this.steer.id) {
        if (cancelled) cancelDrift(this.drift);
        else releaseDrift(this);
        this.steer = null;
      }
      if (finger.identifier === this.gas) this.gas = null;
      if (finger.identifier === this.brake) this.brake = null;
    }
  }

  update(dt, clockDelta = dt) {
    if (this.state !== 'race') return;
    const previousElapsed = this.elapsed;
    dt = Math.min(dt, Math.max(0, RACE_SECONDS - this.elapsed));
    this.elapsed = Math.min(RACE_SECONDS, this.elapsed + clockDelta);
    if (this.gateFeedback) {
      this.gateFeedback.time -= dt;
      if (this.gateFeedback.time <= 0) this.gateFeedback = null;
    }
    if (this.collisionRecovery) {
      this.collisionRecovery.time = Math.max(0, this.collisionRecovery.time - dt);
      this.boost = 0;
      if (this.collisionRecovery.time < 0.000001) this.collisionRecovery = null;
    }
    const previousWorld = this.progress + CAR_DISTANCE;
    let diveDelta = dt;
    if (!this.dive) {
      let forwardScale=1;
      if(this.events.onRail){
        this.speed=railSpeed(previousWorld,this.speed,this.events.railPace,dt);
        forwardScale=1/this.events.railPose.stretch;
      }else{
        this.speed = advanceSpeed(this, dt);
        this.motion.update(this, dt);
        forwardScale = hairpinDistanceScale(previousWorld, this.lane) + .12 * iceGrip(previousWorld, this.lane);
      }
      this.progress += this.speed * dt * forwardScale;
      this.wheelDistance += this.speed * dt * WORLD_SCALE;
      const trigger = SUB_ROUTE.entrance - 7;
      if (!this.flightPose.airborne && previousWorld < trigger && this.progress + CAR_DISTANCE >= trigger
        && Math.abs(this.lane - SUB_ROUTE.lane)*LANE_SCALE <= SUB_ROUTE.halfWidth - .9) {
        const overshoot = this.progress + CAR_DISTANCE - trigger;
        this.wheelDistance -= overshoot * WORLD_SCALE;
        diveDelta = overshoot / this.speed;
        this.dive = startDive(trigger,this.lane,this.speed);
        if (this.steer) this.steer.lane += SUB_ROUTE.lane-this.targetLane;
        this.targetLane=SUB_ROUTE.lane;
        this.boost = 0;
        this.motion.reset(this.speed);
      }
    }
    if (this.dive) this.updateSubmarine(diveDelta);
    this.boost = Math.max(0, this.boost - dt);
    this.bump = Math.max(0, this.bump - dt);
    const world = this.progress + CAR_DISTANCE;
    stepDrift(this, world, dt);
    this.updateRail(previousWorld,world);
    stepCrossings(this.events,previousWorld,world,dt);
    const water = this.waters.find(slot => world >= slot.start && world < slot.end);
    this.waterPose = water ? sampleWaterSection(water, world, this.elapsed) : null;
    this.windPhase += dt * (.32 + .38 * clamp((this.speed - 85) / 200, 0, 1));
    let flightDelta = dt;
    this.flights.forEach((recipe, index) => {
      const { at } = recipe;
      if (!this.rampsUsed[index] && this.progress + CAR_DISTANCE >= at) {
        this.rampsUsed[index] = true;
        if (previousWorld <= at && (!this.flight || this.flight.elapsed >= this.flight.recipe.duration)) {
          // Only the part of this frame beyond the ramp counts as airborne time.
          flightDelta = (this.progress + CAR_DISTANCE - at) / Math.max(this.speed, 1);
          this.flight = { recipe, elapsed: 0 };
          this.music.playCue();
        }
      }
    });
    if (this.flight) {
      const wasAirborne = this.flight.elapsed < this.flight.recipe.duration;
      this.flight.elapsed += flightDelta;
      this.jump = Math.max(0, this.flight.recipe.duration - this.flight.elapsed);
      this.flightPose = sampleFlight(this.flight.recipe, this.flight.elapsed, this.speed * WORLD_SCALE);
      if (wasAirborne && !this.flightPose.airborne) {
        this.motion.land();
        this.music.playCue();
      }
      if (this.flight.elapsed >= this.flight.recipe.duration + FLIGHT_LANDING_TIME) {
        this.flight = null;
        this.flightPose = sampleFlight(null, 0);
      }
    } else {
      this.jump = 0;
      this.flightPose = sampleFlight(null, 0);
    }
    for (const [index, item] of this.obstacles.entries()) {
      if (!this.dive && !this.events.onRail && !item.hit && this.jump === 0 && Math.abs(this.progress + CAR_DISTANCE - item.at) < 20 && Math.abs(this.lane - item.lane) < (item.big ? 0.32 : 0.27)) {
        item.hit = true;
        this.physics.hit(index, this.lane, this.speed);
        this.applyImpact(item.big,item.lane);
      }
    }
    if(!this.dive && !this.flightPose.airborne){
      const hit=crossingHit(this.events,this.lane,world,this.elapsed,this.waterPose?.boat);
      if(hit && !this.events.hits.has(hit.id)){
        this.events.hits.add(hit.id);
        this.applyImpact(hit.heavy,hit.x/LANE_SCALE,hit.name);
      }
    }
    // Stop all racers at the instant the player crosses, even on a shared finish frame.
    const raceStep = world > FINISH && world > previousWorld
      ? dt * clamp((FINISH - previousWorld) / (world - previousWorld), 0, 1) : dt;
    this.place = 1;
    this.hatchOpen = this.subPose?.hatchOpen || 0;
    for (const rival of this.rivals) {
      stepRival(rival, this, raceStep);
      this.hatchOpen = Math.max(this.hatchOpen,rival.subPose?.hatchOpen || 0);
      if (rival.world >= Math.min(FINISH, world)) this.place++;
    }
    this.physics.setHatch(this.hatchOpen);
    this.physics.update(dt);
    this.gates.forEach((gate, index) => {
      if (!this.gatesDone[index] && this.progress + CAR_DISTANCE >= gate.at) {
        this.gatesDone[index] = true;
        const hit = Math.abs(this.lane - gate.lane) < 0.3;
        const braking = this.mode === 'advanced' && this.brake !== null;
        const blockedBy = braking ? 'brake' : this.collisionRecovery ? 'collision' : null;
        this.gateFeedback = { index, hit, time: 1.6, blockedBy, fruitName: gate.fruit.name };
        if (hit) {
          this.fruitHits++;
          if (this.mode === 'advanced') {
            this.nitroCharges = NITRO_CHARGES;
          } else if (!blockedBy) {
            this.boost = BOOST_SECONDS;
            this.boostSource = 'fruit';
          }
          this.music.playCue();
        }
      }
    });
    updateDraft(this, world, dt);
    this.replay.update(this, previousWorld, world, previousElapsed);
    if (this.progress + CAR_DISTANCE >= FINISH || this.elapsed >= RACE_SECONDS) {
      this.timedOut = this.progress + CAR_DISTANCE < FINISH;
      if (!this.timedOut) this.progress = FINISH;
      this.state = 'finish';
      if (!this.timedOut) this.replayLibrary.save(this.replay, this.elapsed);
      const key = `raceBest_${COURSE_ID}_${this.mode}`;
      let previous;
      try { previous = wx.getStorageSync(key); } catch (_) { /* The race can finish without persistent storage. */ }
      this.best = typeof previous === 'number' && previous > 0 ? Math.min(previous, this.elapsed) : this.elapsed;
      if (!this.timedOut && this.best === this.elapsed) {
        try { wx.setStorageSync(key, this.elapsed); } catch (_) { /* Keep the result visible. */ }
      }
      this.music.stop();
      this.music.playCue();
    }
    this.cameraRig.update(this, dt);
  }

  applyImpact(heavy,lane,label) {
    cancelDrift(this.drift);
    const impactSpeed=this.speed;
    this.collisions++;
    this.bump=.45;
    this.motion.impact(this.lane>=lane?1:-1,this.speed);
    this.speed=Math.min(this.speed*(heavy ? .18 : .30),heavy ? 40 : 65);
    const duration=heavy?2.6:1.8;
    this.collisionRecovery={time:duration,duration,initialSpeed:this.speed,heavy:Boolean(heavy),label,
      loss:impactSpeed>0?Math.round((1-this.speed/impactSpeed)*100):0,cancelledBoost:this.boost>0};
    this.boost=0;
    this.gateFeedback=null;
    this.music.playImpact();
    if(wx.vibrateShort) wx.vibrateShort({type:'light'});
  }

  updateRail(before,world) {
    const mine=FEATURES.mine, events=this.events;
    if(before<mine.start && world>=mine.start && !this.dive && !this.flightPose.airborne
      && Math.abs(this.lane-mine.lane)<.20){
      events.onRail=true;
      events.entryLane=this.lane;
      events.railPace=clamp(this.speed,115,205);
      this.motion.reset(this.speed);
      this.steer=null;
      this.music.playRail();
    }
    if(!events.onRail) return;
    const align=easeIn((world-mine.start)/32);
    const pose=railPose(world);
    events.railPose=pose;
    this.lane=this.targetLane=events.entryLane+(pose.lane-events.entryLane)*align;
    events.railBlend=railForm(world);
    if(world>=mine.end){
      events.onRail=false;
      events.railPose=null;
      this.motion.reset(this.speed);
    }
  }

  updateSubmarine(dt) {
    const dive = this.dive;
    const pose = stepDive(dive,this.lane,this.targetLane,dt);
    this.speed = pose.speed;
    this.progress = pose.progress - CAR_DISTANCE;
    this.lane = pose.lane;
    if (dive.jet && !this.events.jetUsed) {
      this.events.jetUsed = true;
      this.music.playCue();
    }
    if (dive.jet || pose.phaseAge>=5.85) {
      this.steer = null;
      this.targetLane = pose.lane;
    }
    this.subPose = pose;
    if (pose.done) {
      this.dive = this.subPose = null;
      this.recovered = true;
      this.motion.reset(this.speed);
    }
  }

  upcomingGate() {
    const world = this.progress + CAR_DISTANCE;
    return this.gates.find((gate, index) => !this.gatesDone[index]
      && gate.at >= world && gate.at - world <= Math.max(420, this.speed * 2.8));
  }

  currentStage() {
    return stageAt(this.progress + CAR_DISTANCE);
  }

  gateNotice() {
    if (this.state !== 'race') return null;
    if (this.collisionRecovery) {
      const recovery = this.collisionRecovery;
      return { phase: 'collision', direction: 0, positive: false,
        title: `${recovery.label || (recovery.heavy ? '重撞路障' : '碰撞减速')}${recovery.cancelledBoost ? ' · 加速中断' : ''}`,
        detail: `速度 -${recovery.loss}% · 恢复 ${recovery.time.toFixed(1)} s` };
    }
    if (this.gateFeedback) {
      const hit = this.gateFeedback.hit;
      const fruitName = this.gateFeedback.fruitName;
      if (this.mode === 'advanced') {
        return { phase: hit ? 'hit' : 'miss', direction: 0, positive: hit,
          title: hit ? `${fruitName}命中` : '错过氮气补给',
          detail: hit ? '氮气已补给 · 点氮气用一格' : '下次对准绿色车道' };
      }
      const fruitBoost = this.boost > 0 && this.boostSource === 'fruit';
      return {
        phase: hit ? 'hit' : 'miss', direction: 0, positive: hit,
        title: hit ? (fruitBoost ? '加速成功' : `${fruitName}命中`) : '错过加速',
        detail: hit ? (fruitBoost ? `${fruitName}命中 · 加速剩余 ${this.boost.toFixed(1)} s`
          : this.gateFeedback.blockedBy === 'collision' ? '碰撞影响 · 本次加速未触发' : '刹车优先 · 已取消加速')
          : '下次对准绿色车道',
      };
    }
    const gate = this.upcomingGate();
    if (!gate) return null;
    const aligned = Math.abs(this.lane - gate.lane) < 0.3;
    const side = gate.lane < 0 ? '左侧' : gate.lane > 0 ? '右侧' : '中间';
    const distance = Math.ceil((gate.at - this.progress - CAR_DISTANCE) * WORLD_SCALE);
    return { phase: 'approach', direction: Math.sign(gate.lane), positive: aligned,
      title: `${aligned ? '保持' : '驶入'}${side} · ${gate.fruit.name}车道`,
      detail: `距目标 ${distance} m · ${aligned ? '已对准' : '沿绿色箭头行驶'}` };
  }

  dashboard() {
    const h = canvas.height;
    const displayRadius = Math.min(44, h * 0.12);
    const screenX = displayRadius + 14;
    const screenY = displayRadius + 72;
    const x = 0, y = 0, r = 50;
    ctx.save();
    ctx.translate(screenX, screenY);
    ctx.scale(displayRadius / r, displayRadius / r);
    ctx.save();
    ctx.shadowColor = '#14344c88'; ctx.shadowBlur = 15;
    ctx.fillStyle = '#16446deb';
    ctx.beginPath(); ctx.arc(x, y, r + 8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#e8fbff';
    ctx.beginPath(); ctx.arc(x, y, r + 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#214c73';
    ctx.beginPath(); ctx.arc(x, y, r - 3, 0, Math.PI * 2); ctx.fill();
    const start = Math.PI * 0.75;
    const sweep = Math.PI * 1.5;
    ctx.lineCap = 'round';
    ctx.lineWidth = 7;
    ctx.strokeStyle = '#5883a4';
    ctx.beginPath(); ctx.arc(x, y, r - 11, start, start + sweep); ctx.stroke();
    ctx.strokeStyle = this.speed > 245 ? '#ff8b55' : this.speed > 170 ? '#ffd35d' : '#7de2c3';
    ctx.beginPath(); ctx.arc(x, y, r - 11, start, start + sweep * clamp(this.speed / 320, 0, 1)); ctx.stroke();
    for (let i = 0; i <= 8; i++) {
      const angle = start + sweep * i / 8;
      ctx.strokeStyle = '#d9f1f7'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + Math.cos(angle) * (r - 22), y + Math.sin(angle) * (r - 22));
      ctx.lineTo(x + Math.cos(angle) * (r - 17), y + Math.sin(angle) * (r - 17)); ctx.stroke();
    }
    const needle = start + sweep * clamp(this.speed / 320, 0, 1);
    ctx.strokeStyle = '#ffcf5b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y - 5);
    ctx.lineTo(x + Math.cos(needle) * (r - 25), y + Math.sin(needle) * (r - 25)); ctx.stroke();
    ctx.fillStyle = '#ffcf5b';
    ctx.beginPath(); ctx.arc(x, y - 5, 4, 0, Math.PI * 2); ctx.fill();
    text(`${Math.round(this.speed)}`, x, y + 4, 23, '#fff9d7');
    text('km/h', x, y + 24, 10, '#bfe9f1');
    ctx.restore();
    const badgeY = screenY + displayRadius + 16;
    if (this.boost > 0) {
      panel(12, badgeY, 132, 28, 12, '#d9ff9d', '#72d872');
      const source = boostNames[this.boostSource] || '加速';
      text(`${source} ${this.boost.toFixed(1)} s`, 78, badgeY + 14, 14, '#24583b');
    } else if (this.draft.target) {
      const ready = this.draft.charge >= DRAFT.seconds;
      panel(12, badgeY, 132, 31, 12, ready ? '#ffdf87' : '#c4f1ff', ready ? '#ffbd59' : '#81cde6');
      text(ready ? '← 变道冲刺 →' : '尾流蓄力', 78, badgeY + 12, 14, '#203e55');
      rect(23, badgeY + 23, 110, 3, 1, '#52788a');
      rect(23, badgeY + 23, 110 * this.draft.charge / DRAFT.seconds, 3, 1, '#fff5cb');
    }
  }

  hud() {
    const w = canvas.width;
    const h = canvas.height;
    if (this.state === 'race') {
      const fadeIn = this.boostSource === 'fruit' ? (BOOST_SECONDS - this.boost) / .25 : 1;
      const boost = clamp(Math.min(fadeIn, this.boost / .35), 0, 1);
      drawWind(ctx, w, h, this.windPhase, this.speed, boost, true,this.events.windOffset/.42);
    }
    const progressWidth = clamp(w * 0.3, 162, 260);
    panel(12, 12, progressWidth, 42, 14, '#24597ddd', '#173c61dd');
    text(`赛段 ${this.currentStage().number}/${STAGES.length}`, 24, 27, 15, '#fff', 'left');
    text(`第 ${this.place} / ${this.rivals.length + 1} 名`, progressWidth, 27, 14, '#fff3ce', 'right');
    rect(24, 40, progressWidth - 24, 5, 3, '#ffffff66');
    rect(24, 40, (progressWidth - 24) * this.progress / FINISH, 5, 3, '#ffda65');
    panel(w - 106, 12, 94, 42, 14, '#24597ddd', '#173c61dd');
    const seconds = Math.ceil((RACE_SECONDS - this.elapsed) * CLOCK_RATE);
    text(clockText(seconds), w - 59, 33, 21, '#fff6d8');
    this.dashboard();
    if (this.state === 'race' && (this.replay.noticeUntil > this.elapsed || (this.replay.best && this.elapsed < 2.8))) {
      const i = this.replay.splits.length - 1;
      const caption = i < 0 ? '淡蓝车影 · 同图最佳' : RACE_SPLITS[i].label + ' · ' + this.replay.splitText(i);
      const width = Math.min(212, w * .38);
      panel(w / 2 - width / 2, 98, width, 25, 10, '#20566de8');
      text(caption, w / 2, 111, Math.min(14, w * .023), '#d4fffe');
    }
    const status=this.trackHint();
    if(status){
      const width=Math.min(252,w*.5);
      panel(w/2-width/2,65,width,27,12,'#ddffffed','#a3d6d9ed');
      text(status,w/2,79,13,'#205361');
    }
    const notice = this.gateNotice();
    if (notice) {
      const availableWidth = w - progressWidth - 142;
      const noticeWidth = Math.min(310, availableWidth);
      const noticeX = progressWidth + 24 + (availableWidth - noticeWidth) / 2;
      const collision = notice.phase === 'collision';
      panel(noticeX, 12, noticeWidth, 42, 14, collision ? '#ffe1cf' : notice.positive ? '#d9ffb9' : '#fff5d7',
        collision ? '#ffb693' : notice.positive ? '#9de1a3' : '#ffe4a2');
      const icon = collision ? '!' : notice.direction < 0 ? '←' : notice.direction > 0 ? '→'
        : notice.phase === 'approach' ? '↑' : notice.positive ? '✓' : '—';
      text(icon, noticeX + 23, 33, 25, collision ? '#873b26' : '#24583b');
      text(notice.title, noticeX + 45, 25, 15, collision ? '#74311f' : '#244837', 'left');
      text(notice.detail, noticeX + 45, 43, 11, collision ? '#873b26' : '#365c46', 'left');
    }
    if (this.mode === 'advanced') {
      const ready = this.canUseNitro();
      panel(w * .79, h * .27, w * .18, h * .15, 16, ready ? '#91ebf2' : '#546f80', ready ? '#3da6bd' : '#3b5364');
      text('氮气', w * .88, h * .325, Math.min(19, h * .055), ready ? '#164456' : '#d2dfe6');
      const cell = w * .035;
      for (let i = 0; i < NITRO_CHARGES; i++) {
        rect(w * .88 + (i - NITRO_CHARGES / 2) * (cell + 3), h * .377, cell, Math.max(3, h * .012), 2,
          i < this.nitroCharges ? '#fff4ac' : '#283f50');
      }
      panel(w * 0.79, h * 0.49, w * 0.18, h * 0.17, 18, this.gas !== null ? '#a0ed9b' : '#55bd83', '#2b9869');
      text('油门', w * 0.88, h * 0.575, 21);
      panel(w * 0.79, h * 0.72, w * 0.18, h * 0.17, 18, this.brake !== null ? '#ffc297' : '#f49476', '#d9635d');
      text('刹车', w * 0.88, h * 0.805, 21);
    } else if (!this.events.onRail && (!this.dive || this.dive.canSteer)) {
      panel(14, h - 49, 152, 34, 16, '#24597dbb', '#173c61bb');
      text('← 左右拖动 →', 90, h - 32, 15);
    }
  }

  trackHint() {
    const world=this.progress+CAR_DISTANCE;
    const turnHint = driftHint(this.drift, world);
    if (turnHint) return turnHint;
    if(this.subPose) return this.subPose.label;
    if(this.events.onRail) return this.events.railPose.height>.25?'矿车 · 螺旋穿越':'矿车 · 自动牵引';
    if(world>SUB_ROUTE.entrance-320 && world<SUB_ROUTE.entrance && !this.flightPose.airborne) return '右侧方格洞 · 驶入潜水或绕行';
    if(world>FEATURES.mine.start-200 && world<FEATURES.mine.start) return '左侧接轨变矿车 · 中右侧走公路';
    if(world>FEATURES.rock-245 && world<FEATURES.rock+18) return '山坡落石 · 避开地面阴影';
    if(this.flightPose.airborne && world>FEATURES.wind.start-60 && world<FEATURES.wind.end)
      return this.events.windSide>0?'侧风向右 → 向左修正':'侧风向左 ← 向右修正';
    if(world>FEATURES.truck-330 && world<FEATURES.truck+24 && this.events.truckTime<4.2) return '运木车横穿 · 从红布车尾绕过';
    if(this.waterPose && world>FEATURES.log-160 && world<FEATURES.log+20) return '水面浮木 · 绕过旋转的木头';
    if(world>FEATURES.ice.start-130 && world<FEATURES.ice.end) return '右侧冰面近路 · 提前收方向';
    if(this.flight) return `${this.flightPose.label} · ${this.flightPose.airTime.toFixed(1)}s`;
    return this.waterPose?.label;
  }

  resultButtons(h) {
    const height = Math.max(42, h * .16);
    // The shared mini-game lobby owns a button at the bottom centre.
    return { top: this.manual ? Math.min(h * .72, h - 50 - height) : h * .72, height };
  }

  modeButtons(mode) {
    const latest = this.replayLibrary.recordsFor(mode)[0];
    return { latest, left: latest ? .245 : .30, right: latest ? .555 : .70 };
  }

  modeRowHeight(h, top) {
    return this.manual ? Math.min(h * .16, h * (1 - top) - 49) : h * .16;
  }

  overlay() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = '#102a44b8'; ctx.fillRect(0, 0, w, h);
    panel(w * 0.22, h * 0.07, w * 0.56, h * 0.86, 24, '#3675a8', '#1c446f');
    if (this.state === 'menu') {
      text('★  小小赛车手  ★', w / 2, h * 0.21, 39, '#fff4cc');
      text(`三车竞速 · 倒计时 ${clockText(RACE_SECONDS * CLOCK_RATE)}`, w / 2, h * 0.32, Math.min(18, w * 0.027), '#d5f5ff');
      text('跟住车尾蓝线蓄力，变金后横移冲刺', w / 2, h * 0.405, Math.min(15, w * .023), '#fff1b7');
      for (const { mode, name, hint, top, colors } of MODE_ROWS) {
        const { left, right, latest } = this.modeButtons(mode);
        const x = w * (left + right) / 2;
        const rowHeight = this.modeRowHeight(h, top);
        panel(w * left, h * top, w * (right - left), rowHeight, 16, colors[0], colors[1]);
        text(name, x, h * top + rowHeight * .345, Math.min(22,rowHeight*.4), colors[2]);
        text(hint, x, h * top + rowHeight * .75, Math.min(14,w*.022,rowHeight*.29), colors[2]);
        if (latest) {
          panel(w * .57, h * top, w * .185, rowHeight, 16, '#98cedd', '#68a6c4');
          text('上次赛道', w * .6625, h * top + rowHeight * .345, Math.min(17,w*.027,rowHeight*.4), '#173c57');
          text('最佳 ' + clockText(Math.floor(latest.time * CLOCK_RATE)), w * .6625, h * top + rowHeight * .75, Math.min(13,rowHeight*.27), '#204a61');
        }
      }
    } else {
      text(this.timedOut ? '时间到！' : `冲线 · 第 ${this.place} 名`, w / 2, h * 0.155, Math.min(33,h*.09), '#fff4cc');
      const seconds = Math.floor(this.elapsed * CLOCK_RATE);
      const best = Math.floor((this.best || this.elapsed) * CLOCK_RATE);
      text(`比赛用时  ${clockText(seconds)}`, w / 2, h * .28, Math.min(21,h*.055), '#fff1b7');
      const result = this.timedOut ? `完成进度  ${Math.floor(this.progress / FINISH * 100)}%`
        : this.replay.best ? '比同图最佳' + timeDifference(this.elapsed, this.replay.best.time)
        : `本模式最佳  ${clockText(best)}`;
      text(result, w / 2, h * .37, Math.min(17,h*.048), '#c8f9fa');
      text(`水果 ${this.fruitHits}/${GATES.length}    尾流冲刺 ${this.draftBoosts}    碰撞 ${this.collisions}`, w / 2, h * .47, Math.min(17, w * .025,h*.047), '#e4f9ff');
      const splits = RACE_SPLITS.map((s, i) => s.label + ' ' + this.replay.splitText(i)).join('    ');
      text(splits, w / 2, h * .58, Math.min(15, w * .021,h*.042), '#d1e8f7');
      const { top, height } = this.resultButtons(h);
      const size = Math.min(18, w * .025);
      panel(w * .235, top, w * .165, height, 14, '#a4d4e7', '#5c9ab8');
      text('换张赛道', w * .3175, top + height / 2, size);
      panel(w * .415, top, w * .17, height, 14, '#ffe891', '#ffc34e');
      text('同图再跑', w * .50, top + height / 2, size, '#4b3a35');
      panel(w * .60, top, w * .165, height, 14, '#a4d4e7', '#5c9ab8');
      text('回到主页', w * .6825, top + height / 2, size);
    }
  }

  shouldRender() {
    return !this.last || this.state === 'race' || this.state !== this.renderedState;
  }

  loop(time) {
    const clockDelta = this.last ? Math.max(0, (time - this.last) / 1000) : 0;
    const dt = Math.min(clockDelta, .05);
    if (!this.hidden && this.shouldRender()) {
      this.update(dt, clockDelta);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      this.hud();
      if (this.state !== 'race') this.overlay();
      this.scene.render(this);
      this.renderedState = this.state;
    }
    this.last = time;
    if (!this.manual) requestAnimationFrame(next => this.loop(next));
  }
}
