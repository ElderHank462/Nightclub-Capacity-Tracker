import { Card, CardBody, CardTitle, CardSubtitle, CardText, CardHeader, Col } from 'reactstrap';
import CounterButton from './CounterButton';
import Counter from './Counter';
import { useState } from 'react';
import EditModal from './EditModal';
import DeleteModal from './DeleteModal';

export default function Display({id, clubName, location, genre, yellowThreshold, redThreshold, applyEditsCommand, deleteCommand}) {
    const GREEN = '#C3F3C0';
    const YELLOW = '#EEBA0B';
    const RED = '#FF674D';

    let message = '';
    const [incrementDisabled, setIncrementDisabled] = useState(false);
    const [decrementDisabled, setDecrementDisabled] = useState(true);

    let displayStyle = {
        backgroundColor: GREEN
    };

    const [count, setCount] = useState(0);

    function modifyCount(amount) {
        let newCount = count + amount;

        if(newCount < 0 || newCount > redThreshold) 
            return;
        

        if(newCount == 0)
            setDecrementDisabled(true);
        else
            setDecrementDisabled(false);

        if(newCount == redThreshold)
            setIncrementDisabled(true);
        else
            setIncrementDisabled(false);

        setCount(newCount);
    }

    if(count > redThreshold) {
        setCount(parseInt(redThreshold));
    }
    if(count < yellowThreshold) {
        displayStyle.backgroundColor = GREEN;
        message = 'Welcome!';
    }
    else if (count >= yellowThreshold && count < redThreshold) {
        displayStyle.backgroundColor = YELLOW;
        message = 'Warn the bouncers...';
    }
    else {
        displayStyle.backgroundColor = RED;
        message = 'No one allowed in!';
    }

    return (
        <Col xs="12" md="6" lg="3">
            <Card className='h-100'>
                <CardHeader style={displayStyle}>
                    <EditModal id={id} clubName={clubName} location={location} genre={genre} yellowThreshold={yellowThreshold} redThreshold={redThreshold} applyEditsCommand={applyEditsCommand}></EditModal>
                    <DeleteModal id={id} deleteCommand={deleteCommand} clubName={clubName}></DeleteModal>
                </CardHeader>
                <CardBody style={displayStyle}>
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
                        <br></br>
                        {message}
                    </CardText>

                    <CounterButton increment={true} onCounterClick={() => modifyCount(1)} isDisabled={incrementDisabled}></CounterButton>
                    <CounterButton increment={false} onCounterClick={() => modifyCount(-1)} isDisabled={decrementDisabled}></CounterButton>
                    <Counter value={count}></Counter>
                </CardBody>
            </Card>
        </Col>
            
    );
}