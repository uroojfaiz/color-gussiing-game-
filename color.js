

const gameContainer = document.getElementById('result');
const scoreDisplay = document.getElementById('score');
const highestDisplay = document.getElementById('highest');
const levelDisplay = document.getElementById('level');
const targetDisplay = document.getElementById('target');
const startBtn = document.getElementById('start');
const nextLevelBtn = document.getElementById('nextlevel');

const levels = {
  1: { name: "Easy", colors: ['pink','blue','green','gray'] },
  2: { name: "Medium", colors: ['pink','blue','green','purple','orange','black'] },
  3: { name: "Hard", colors: ['pink','blue','green','purple','orange','yellow','brown','skyblue','hotpink','red','aqua','black'] }
};

let score = 0, wrong = 0, targetColor = '', level = 1, isGameRunning = false;
let highest = localStorage.getItem("highest") || 0;
let timer, totalSeconds = 0;
let levelStartTime, levelTimes = {};

highestDisplay.textContent = `Highest: ${highest}`;

// 🎨 Box create
function createBox(color){
  const box = document.createElement('div');
  box.className = 'newdiv';
  box.style.backgroundColor = color;
  box.onclick = () => checkColor(color);
  gameContainer.appendChild(box);
}

// ✅ Check color
function checkColor(color){
  if(!isGameRunning) return;

  if(color === targetColor){
    score++;
    scoreDisplay.textContent = `Score: ${score}`;
    if(score % 5 === 0) {
      isGameRunning = false;

      // ⏱ calculate level time
      let levelTime = Math.floor(performance.now()/1000 - levelStartTime);
      `levelTimes[Level ${level}] = levelTime`;

      if(level < 3) {
        alert(`🎉 Level ${levels[level].name} Clear!\n⏱ Time Taken: ${levelTime}s\nClick Next Level`);
        nextLevelBtn.style.display = "inline-block";
      } else {
        endGame();
      }
    } else {
      playRound();
    }
  } else {
    wrong++;
    alert(`❌ Wrong!`);
    playRound();
  }
}

// ▶ Play round
function playRound(){
  gameContainer.innerHTML = '';
  const colors = levels[level].colors;
  targetColor = colors[Math.floor(Math.random()*colors.length)];
  targetDisplay.textContent = `🎯 Time Running...`;
  colors.forEach(c => createBox(c));
}

// ▶ Start Game
function startGame(){
  score = wrong = 0; level = 1; isGameRunning = true;
  scoreDisplay.textContent = "Score: 0";
  levelDisplay.textContent = `Level: ${levels[level].name}`;
  targetDisplay.textContent = "🎯 Game Started!";
  startBtn.style.display = "none"; nextLevelBtn.style.display = "none";

  // Reset times
  totalSeconds = 0;
  levelTimes = {};
  clearInterval(timer);

  // Global timer
  timer = setInterval(()=>{
    totalSeconds++;
    targetDisplay.textContent = `⏳ Time: ${totalSeconds}s`;
  },1000);

  // Start first level timer
  levelStartTime = performance.now()/1000;
  playRound();
}

// ⏭ Next level
function goToNextLevel(){
  level++; isGameRunning = true;
  scoreDisplay.textContent = `Score: ${score}`;
  levelDisplay.textContent = `Level: ${levels[level].name}`;
  nextLevelBtn.style.display = "none";

  // Reset timer for new level start
  levelStartTime = performance.now()/1000;

  playRound();
}

// 🏆 End game
function endGame(){
  isGameRunning = false;
  clearInterval(timer);

  if(score > highest){
    highest = score;
    localStorage.setItem("highest", highest);
  }
  highestDisplay.textContent = `Highest: ${highest}`;

  // Summary message
  let summary = `🏆 Game Over!\n✔ Correct: ${score}\n❌ Wrong: ${wrong}\nHighest: ${highest}\n\n⏱ Time Summary:\n`;
  for (let lvl in levelTimes){
    summary += `${lvl}: ${levelTimes[lvl]}s\n`;
  }
  summary += `\nTotal Time: ${totalSeconds}s`;

  alert(summary);

  if(confirm("🔄 New Game?")){
    startGame();
  } else {
    startBtn.style.display = "inline-block";
  }
}

startBtn.onclick = startGame;
nextLevelBtn.onclick = goToNextLevel;