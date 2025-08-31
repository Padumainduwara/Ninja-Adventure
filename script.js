
const man = document.getElementById("man");
const timeDisplay = document.getElementById("time-value");

let currentAction = "idle";
let previousAction = "idle";
let frameIndex = 0;
let frameTimer = 0;
let posX = 50;
let runMode = false;
let lastTimestamp = 0;


const actions = {
  idle:   { frames: 10, fps: 5,  speed: 0, loop: true,
            pattern: i => `Idle__${i+1}.png` },
  run:    { frames: 10, fps: 12, speed: 3, loop: true,
            pattern: i => `Run__${String(i).padStart(3,"0")}.png` },
  attack: { frames: 10, fps: 15, speed: 0, loop: false,
            pattern: i => `Attack__${String(i).padStart(3,"0")}.png` },
  jump:   { frames: 10, fps: 12, speed: 0, loop: false,
            pattern: i => `Jump__${String(i).padStart(3,"0")}.png` },
  throw:  { frames: 10, fps: 15, speed: 0, loop: false,
            pattern: i => `Throw__${String(i).padStart(3,"0")}.png` },
  slide:  { frames: 10, fps: 15, speed: 0, loop: false,
            pattern: i => `Slide__${String(i).padStart(3,"0")}.png` },
  climb:  { frames: 10, fps: 10, speed: 0, loop: true,
            pattern: i => `Climb__${String(i).padStart(3,"0")}.png` },
  glide:  { frames: 10, fps: 12, speed: 0, loop: true,
            pattern: i => `Glide__${String(i).padStart(3,"0")}.png` },
  dead:   { frames: 10, fps: 8,  speed: 0, loop: false,
            pattern: i => `Dead__${String(i).padStart(3,"0")}.png` },
};


function setAction(name) {
  if (name === currentAction) return;
  previousAction = currentAction;
  currentAction = name;
  frameIndex = 0;
  frameTimer = 0;
}

function maybeReturn() {
  const act = actions[currentAction];
  if (!act.loop && frameIndex >= act.frames) {
    setAction(runMode ? "run" : "idle");
  }
}


function onKeyDown(e) {
  switch (e.code) {
    case "Enter":   runMode = !runMode; setAction(runMode ? "run" : "idle"); break;
    case "Space":   setAction("attack"); break;
    case "KeyJ":    setAction("jump");   break;
    case "KeyK":    setAction("throw");  break;
    case "KeyS":    setAction("slide");  break;
    case "KeyC":    setAction("climb");  break;
    case "KeyG":    setAction("glide");  break;
    case "KeyD":    setAction("dead");   break;
  }
}


function gameLoop(ts) {
  const dt = ts - lastTimestamp;
  lastTimestamp = ts;

  const act = actions[currentAction];
  const interval = 1000 / act.fps;
  frameTimer += dt;

  if (frameTimer >= interval) {
    frameTimer -= interval;
    frameIndex++;
    if (frameIndex >= act.frames) {
      if (act.loop) frameIndex = 0;
      else maybeReturn();
    }
  }


  const idx = Math.min(frameIndex, act.frames - 1);
  man.src = `resource/${ act.pattern(idx) }`;

  // move horizontally
  if (act.speed) {
    posX += act.speed;
    man.style.left = posX + "px";
  }

  requestAnimationFrame(gameLoop);
}


function startTimer() {
  let t = 100;
  setInterval(() => {
    if (t > 0) timeDisplay.textContent = --t;
  }, 1000);
}


function initGame() {
  window.addEventListener("keydown", onKeyDown);
  startTimer();
  requestAnimationFrame(ts => {
    lastTimestamp = ts;
    gameLoop(ts);
  });
}
