export default function Display({clubName, countsArray, myIndex, yellowThreshold, redThreshold}) {
    const GREEN = '#C3F3C0';
    const YELLOW = '#EEBA0B';
    const RED = '#FF674D';

    let message = '';

    let displayStyle = {
        backgroundColor: GREEN
    };

    if(countsArray[myIndex] < yellowThreshold) {
        displayStyle.backgroundColor = GREEN;
        message = 'Welcome!';
    }
    else if (countsArray[myIndex] >= yellowThreshold && countsArray[myIndex] < redThreshold) {
        displayStyle.backgroundColor = YELLOW;
        message = 'Warn the bouncers...';
    }
    else {
        displayStyle.backgroundColor = RED;
        message = 'No one allowed in!';
    }

    return (
        <div class="club-box" style={displayStyle}>
            <div>{clubName}</div>
            <div class="message">{message}</div>
        </div>
    );
}