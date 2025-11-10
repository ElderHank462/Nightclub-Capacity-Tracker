const MAX_THRESHOLDS = [100, 50, 20, 52];
const YELLOW_THRESHOLDS = [70, 30, 12, 32];

const GREEN = '#C3F3C0';
const YELLOW = '#EEBA0B';
const RED = '#FF674D';

const allCounters = document.getElementsByClassName("occupancy-counter");
const clubBoxes = document.getElementsByClassName("club-box");
const messageBoxes = document.getElementsByClassName("message");

function init() {
    for (i = 0; i < clubBoxes.length; i++) {
        clubBoxes[i].style.backgroundColor = GREEN;
    }
}

function adjustCount(amount) {
    let selectedClub = document.querySelector('input[name="club"]:checked');
    let occupancyCounter = null;
    let index = 0;
    
    if(selectedClub != null) {
        if(selectedClub.value == "Club Arcane") {
            index = 0;
        }
        else if(selectedClub.value == "Club Underground") {
            index = 1;
        }
        else if(selectedClub.value == "Club Soda") {
            index = 2;
        }
        else if(selectedClub.value == "Studio 52") {
            index = 3;
        }
        occupancyCounter = allCounters[index];

        let oldCount = parseInt(occupancyCounter.textContent);

        if(oldCount == 0 && amount < 0) 
            return;
        
        let newCount = oldCount + parseInt(amount);
        occupancyCounter.textContent = newCount.toString();

        updateColor(clubBoxes[index], newCount, YELLOW_THRESHOLDS[index], MAX_THRESHOLDS[index], messageBoxes[index]);
    }
}

function updateColor(element, currentOccupancy, yellowThreshold, maxThreshold, messageElement) {
    if(currentOccupancy >= maxThreshold) {
        element.style.backgroundColor = RED;
        messageElement.textContent = "No one allowed in!";
    }
    else if(currentOccupancy >= yellowThreshold) {
        element.style.backgroundColor = YELLOW;
        messageElement.textContent = "Warn the bouncers...";
    }
    else {
        element.style.backgroundColor = GREEN;
        messageElement.textContent = "Welcome!";
    }
}