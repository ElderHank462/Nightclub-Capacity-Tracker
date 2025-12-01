import { Button } from 'reactstrap';

export default function CounterButton({increment, onCounterClick, isDisabled}) {
    let text = "-";
    let amount = -1;
    let color = "danger";
    
    if(increment == true) {
        text = "+";
        amount = 1;
        color = "primary";
    }

    return (
        <Button color={color} onClick={onCounterClick} disabled={isDisabled} className='p-5 fs-4'>{text}</Button>
    );
}