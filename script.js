let choices = document.querySelectorAll('.sub img');
let userBox = document.querySelector('#us .content');
let compBox = document.querySelector('#comp .content');
let result = document.querySelector('.winner');

let options = ['rock', 'paper', 'scissor'];

choices.forEach((img, index) => {
  img.addEventListener('click', () => {
    let userChoice = options[index];

    let randomIndex = Math.floor(Math.random() * 3);
    let compChoice = options[randomIndex];

    userBox.innerText = userChoice;
    compBox.innerText = compChoice;

    if (userChoice === compChoice) {
      result.innerText = "It's a Draw!";
    } else if (
      (userChoice === 'rock' && compChoice === 'scissor') ||
      (userChoice === 'paper' && compChoice === 'rock') ||
      (userChoice === 'scissor' && compChoice === 'paper')
    ) {
      result.innerText = 'You Win!';
    } else {
      result.innerText = 'Computer Wins ';
    }
  });
});
