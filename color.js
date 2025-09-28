
const gameContainer = document.getElementById('result');
const scoreDisplay = document.getElementById('score');
const levelDisplay = document.getElementById('level');
const startBtn = document.getElementById('start');
const nextLevelBtn = document.getElementById('nextlevel');

const levels = {
  1: { name: "Easy", colors: ['pink','blue','green','gray'] },
  2: { name: "Medium", colors: ['pink','blue','green','purple','orange','black'] },
  3: { name: "Hard", colors: ['pink','blue','green','purple','orange','yellow','brown','skyblue','hotpink','red','aqua','black'] }
};

let score = 0;
let targetColor = '';
let level = 1;
let isGameRunning = false;

function createbox(color){
  const box = document.createElement('div');
  box.classList.add('newdiv');
  box.style.backgroundColor = color;
  box.addEventListener('click', colorchecker);
  gameContainer.appendChild(box);
  return box;
}

function colorchecker(event){
  if(!isGameRunning) return;

  if(event){
    const clickedBox = event.target;
    const clickedColor = window.getComputedStyle(clickedBox).backgroundColor;

    const tempDiv = document.createElement('div');
    tempDiv.style.backgroundColor = targetColor;
    document.body.appendChild(tempDiv);
    const targetRgb = window.getComputedStyle(tempDiv).backgroundColor;
    document.body.removeChild(tempDiv);

    if(clickedColor === targetRgb){
      score++;
      scoreDisplay.textContent = `Score : ${score}`;
      alert('WoW ! You Won 🎉');

      // ✅ 5 sahi hone par next level ka button dikhaye
      if(score === 5 && level < 3){
        isGameRunning = false;
        nextLevelBtn.style.display = "inline-block";
        alert(`🎯 Congratulations! You cleared Level ${levels[level].name}. Click Next Level to continue.`);
        return;
      }

      // ✅ Agar Level 3 complete ho jaye
      if(score === 5 && level === 3){
        isGameRunning = false;
        alert("🏆 Game Over! You completed all levels. 🎉");
        return;
      }

    } else {
      alert(`Oops! ${targetColor} Try Again`);
      return;
    }
  }

  // Naya round
  gameContainer.innerHTML = '';
  const colors = levels[level].colors;
  targetColor = colors[Math.floor(Math.random() * colors.length)];
 

  for(let i = 0; i < colors.length; i++){
    createbox(colors[i]);
  }
}

function startGame(){
  score = 0;
  level = 1;
  isGameRunning = true;
  scoreDisplay.textContent = "Score : 0";
  levelDisplay.textContent = ` ${levels[1].name}`;
  startBtn.style.display = "none";
  nextLevelBtn.style.display = "none";
  colorchecker();
}

function goToNextLevel(){
  level++;
  score = 0;
  isGameRunning = true;
  scoreDisplay.textContent = 'Score : 0';
  levelDisplay.textContent = ` ${levels[level].name}`;
  nextLevelBtn.style.display = "none";
  colorchecker();
}

startBtn.addEventListener('click', startGame);
nextLevelBtn.addEventListener('click', goToNextLevel);


// Popup functions
function showPopup(message) {
  document.getElementById("popup-message").textContent = message;
  document.getElementById("popup").style.display = "flex";
}

function hidePopup() {
  document.getElementById("popup").style.display = "none";
}

document.getElementById("popup-btn").addEventListener("click", hidePopup);

