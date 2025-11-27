import { Card, Button, CardBody, CardTitle, CardSubtitle, CardText } from 'reactstrap';
import CounterButton from './CounterButton';
import Counter from './Counter';

export default function Display({clubName, location, genre, countsArray, myIndex, yellowThreshold, redThreshold}) {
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
        // <div class="club-box" style={displayStyle}>
        //     <div>{clubName}</div>
        //     <div class="message">{message}</div>
        // </div>
        <Card>
            <CardBody>
                <CardTitle tag="h5">
                    {clubName}
                </CardTitle>

                <CardSubtitle
                    className="mb-2 text-muted"
                    tag="h6"
                >
                    {location}
                </CardSubtitle>

                <CardText>
                    Genre: {genre}
                </CardText>

                <CounterButton increment={true}></CounterButton>
                <CounterButton increment={false}></CounterButton>
                <Counter value={0}></Counter>
            </CardBody>
        </Card>
    );
}