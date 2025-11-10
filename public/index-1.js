const ARCANE_MAX = 100;
const ARCANE_YELLOW = 70;

const UNDERGROUND_MAX = 50;
const UNDERGROUND_YELLOW = 30;

const SODA_MAX = 20;
const SODA_YELLOW = 12;

const STUDIO_MAX = 52;
const STUDIO_YELLOW = 32;



const allCounters = document.getElementsByClassName("occupancy-counter");

function adjustCount(amount) {
    let selectedClub = document.querySelector('input[name="club"]:checked');
    let occupancyCounter = null;
    
    if(selectedClub != null) {
        if(selectedClub.value == "Club Arcane") {
            occupancyCounter = allCounters[0];
        }
        else if(selectedClub.value == "Club Underground") {
            occupancyCounter = allCounters[1];
        }
        else if(selectedClub.value == "Club Soda") {
            occupancyCounter = allCounters[2];
        }
        else if(selectedClub.value == "Studio 52") {
            occupancyCounter = allCounters[3];
        }

        let oldCount = parseInt(occupancyCounter.textContent);

        if(oldCount == 0 && amount < 0) 
            return;
        

        let newCount = oldCount + parseInt(amount);
        occupancyCounter.textContent = newCount.toString();
    }
}