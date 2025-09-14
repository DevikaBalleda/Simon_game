let gameseq = [];
let userseq = [];

let started = false;
let level = 0;

let btns = ["yellow", "purple", "red", "green"];

let h2 = document.querySelector("h2");
document.addEventListener("keypress", function () {
  if (started == false) {
    console.log("Game is started");
    started = true;
    levelup();
  }
});
function gameflash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
}

function userflash(btn) {
  btn.classList.add("userflash");
  setTimeout(function () {
    btn.classList.remove("userflash");
  }, 250);
}

function levelup() {
  userseq = [];
  level++;
  h2.innerText = `level${level}`;
  let randomidx = Math.floor(Math.random() * 3);
  let randomcolor = btns[randomidx];
  let randombtn = document.querySelector(`.${randomcolor}`);
  //random btn choose
  // console.log(randomidx);
  // console.log(randomcolor);
  // console.log(randombtn);
  gameseq.push(randomcolor);
  console.log(gameseq);
  gameflash(randombtn);
}
function checkans(idx) {
  // console.log("cuttent level", level);

  if (userseq[idx] == gameseq[idx]) {
    if (userseq.length == gameseq.length) {
      setTimeout(levelup, 1000);
    }
  } else {
    h2.innerHTML = `game over! your score was <b>${level}</b><br> press any key to start`;
    document.querySelector("body").style.backgroundColorcolor = "red";
    setTimeout(function () {
      document.querySelector("body").style.backgroundColorcolor = "white";
    }, 150);
    reset();
  }
}
function btnpress() {
  // console.log(this);
  let btn = this;
  userflash(btn);

  usercolour = btn.getAttribute("id");
  userseq.push(usercolour);
  checkans(userseq.length - 1);
}
let allbtns = document.querySelectorAll(".btn");
for (btn of allbtns) {
  btn.addEventListener("click", btnpress);
}
function reset() {
  started = false;
  gameseq = [];
  userseq = [];
  level = 0;
}
