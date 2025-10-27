let coins = 0;
let energy = 200;
const coinsPerClick = 5; 
const energyCost = 5;    

const coinsCountElement = document.getElementById('coins-count');
const energyCountElement = document.getElementById('energy-count');
const hamsterButton = document.getElementById('hamster-button');

function updateUI() {
    coinsCountElement.textContent = coins;
    energyCountElement.textContent = energy;

    hamsterButton.classList.remove('blue-bg', 'green-bg', 'purple-bg');

    if (coins < 50) {
        hamsterButton.classList.add('blue-bg'); 
    } else if (coins >= 50 && coins <= 100) {
        hamsterButton.classList.add('green-bg'); 
    } else { 
        hamsterButton.classList.add('purple-bg');
    }
}
function handleHamsterClick() {
    if (energy >= energyCost) {
        coins += coinsPerClick;
        energy -= energyCost;
        updateUI();
    } else {
        console.log("Энергия закончилась!");
    }
}
hamsterButton.addEventListener('click', handleHamsterClick);
updateUI();