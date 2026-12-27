let gameSeq = [];
let userSeq = [];

let btns = ["yellow","red","green","blue"];

let startGame = false;
let level = 0;
let highestScore = 0;

let txt1 = document.querySelector('.txt1');
let currentScore = document.getElementById('currentScore');
let highestScoreEl = document.getElementById('highestScore');

document.addEventListener('keypress',() =>{
    if(startGame == false){
        console.log("Game started");
        startGame = true;

        levelUp()
    }
});

function updateHighestScore(){
    if (highestScore < level) {
        highestScore = level;
    }
    if (highestScoreEl) {
        highestScoreEl.textContent = highestScore;
    }
}
function gameFlash(btn){
    btn.classList.add('flash')
    setTimeout(()=>{
        btn.classList.remove('flash');
    },300);
}
function userFlash(btn){
    btn.classList.add('userflash')
    setTimeout(()=>{
        btn.classList.remove('userflash');
    },300);
}

function levelUp(){
    userSeq = [];
    level++;
    txt1.textContent = `Level ${level}`;
    
    let rdmIdx = Math.floor(Math.random() * 3);
    let rdmcolor = btns[rdmIdx];
    let rdmBtn = document.querySelector(`.${rdmcolor}`);
    gameSeq.push(rdmcolor)
    console.log(gameSeq);


    gameFlash(rdmBtn);
}
function checkAns(idx){
    
    if(userSeq[idx] == gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
            currentScore.textContent = level;
        }
    }else{
        txt1.innerHTML = `Game Over!<br><br>Press any key to Restart`;
        
        
        reset();
    }
}

function btnPressed(){
    let btn = this;

    let userColor = btn.getAttribute('id');
    userSeq.push(userColor);
    userFlash(btn);

    checkAns(userSeq.length-1)

}

let allBtns = document.querySelectorAll('.btn');
for(let btn of allBtns){
    btn.addEventListener('click',btnPressed);
}

function reset(){
    updateHighestScore();
    startGame = false;
    userSeq = [];
    gameSeq = [];
    level = 0;
    currentScore.textContent = 0;
}