let gameSeq=[];
let userSeq=[];
let highestScore=0;

let btns=["yellow","red","purple","green"];

let started=false;
let level=0;
let h3=document.querySelector('h3');
document.addEventListener("keypress", function () {
    if(started==false){
        console.log("game is started");
        started=true;

        levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    },250);
}

function levelUp(){
    userSeq=[];
    level++;
    h3.innerText=`Level ${level}`;
    h3.style.color="black";
    let randIdx=Math.floor(Math.random()*3);
    let randColor=btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        h3.innerHTML = `Game Over! Your score was <b>${level}</b> <br> Press any key to start`;
        h3.style.color="red";
        document.querySelector('body').classList.remove('bg');
        document.querySelector('body').style.backgroundColor="red";

        highestScore=Math.max(highestScore,level);
        document.querySelector('#highest-score').innerText=`Highest Score = ${highestScore}`;
        setTimeout(function(){
            document.querySelector("body").classList.add('bg');
        },150);
        reset();
    }
}

function btnPress(){
    let btn=this;
    userFlash(btn);

    userColor=btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function reset () {
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}