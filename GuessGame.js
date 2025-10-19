const squareElement = document.querySelector('.js-square');
const circleElement = document.querySelector('.js-circle');
const resultElement = document.querySelector('.js-result');
const scoreElement = document.querySelector('.js-score');
const choiceElement = document.querySelector('.js-choice');
const highestElement = document.querySelector('.js-highest');
const resetElement = document.querySelector('.js-reset');
const txtElement = document.querySelector('.js-txt');
const animElement = document.querySelector('.js-anim');
const anim2Element = document.querySelector('.js-anim2');
let highestScore = localStorage.getItem('highest');
let score = 0;
let timer = 'no';
let animation = '0';
highestElement.innerHTML = `your highest: ${highestScore}`;

function text() {
  if (score == 0) {
    txtElement.innerHTML = 'Red or Blue?'
  }else if (score == 1) {
    txtElement.innerHTML = 'One down... can you get another?'
  }else if (score == 2) {
    txtElement.innerHTML = 'Splendid - not a problem!'
  }else if (score == 3) {
    txtElement.innerHTML = 'Yay, 3 in a row...'
  }else if (score == 4) {
    txtElement.innerHTML = 'Crazy - 4 correct guesses?!'
  }else if (score == 5) {
    txtElement.innerHTML = 'Amazing!'
  }else if (score >= 6) {
    txtElement.innerHTML = 'Seriously - No more!!!'
  }
}

function randomNum() {
  let randomNum = Math.random();
  let result;
  if (randomNum < 1/2) {
    result = 'circle';
  }else if (randomNum >= 1/2) {
    result = 'square';
  }
  return result;
}

resetElement.addEventListener('click', () => {
  highestScore = 0;
  setHighest(highestScore);
  highestElement.innerHTML = `your highest: ${highestScore}`;
})

let length = 0;

squareElement.addEventListener('click', () => {
  //if (timer === 'no') {
  randomNum();
  if (randomNum() === 'circle') {
    resultElement.innerHTML = 'false';
    score = 0;
  }else {
    resultElement.innerHTML = 'correct';
    score ++;
  }
  setHighest(score);
  scoreElement.innerHTML = score;
  highestElement.innerHTML = `your highest: ${highestScore}`;
  if (resultElement.innerHTML === 'correct') {
    if (length > 7) {
      choiceElement.innerHTML = '';
      length = 0;
      console.log(length);
    };
    choiceElement.innerHTML += '<img src="../Guess Game/img/download (1).jpg" class="square-choice">';
    length ++;
    console.log(length);
  }else {
    choiceElement.innerHTML = '';
    length = 0;
  }
  text();
  timer = 'yes';
  //animElement.innerHTML = '<button class="square js-square"><img src="../Guess Game/img/download (1).jpg" class="square-img2"></button>'}
  //setTimeout(function(){
    //timer = 'no';
    //animElement.innerHTML = '<button class="square js-square"><img src="../Guess Game/img/download (1).jpg" class="square-img"></button>'
  //}, 2000);
});
console.log(animation);

circleElement.addEventListener('click',() => {
  //if (timer === 'no') {
  randomNum();
  if (randomNum() === 'square') {
    resultElement.innerHTML = 'false';
    score = 0;
  }else {
    resultElement.innerHTML = 'correct';
    score ++;
  }
  setHighest(score);
  scoreElement.innerHTML = score;
  highestElement.innerHTML = `your highest: ${highestScore}`;
  if (resultElement.innerHTML === 'correct') {
    if (length > 7) {
      choiceElement.innerHTML = '';
      length = 0;
    }
    choiceElement.innerHTML += '<img src="../Guess Game/img/download.jpg" class="circle-choice">';
    length ++;
  }else {
    choiceElement.innerHTML = '';
    length = 0;
  }
  text();
  //timer = 'yes';}
  //setTimeout(function(){
    //timer = 'no';
  //}, 2000);
});

function setHighest(score) {
  if (score > highestScore) {
    highestScore = score;
    let json = JSON.stringify(highestScore);
    localStorage.setItem('highest', json);
  }
}