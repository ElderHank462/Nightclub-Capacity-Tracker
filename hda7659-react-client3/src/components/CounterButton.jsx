import { Button } from 'reactstrap';

export default function CounterButton({increment, onCounterClick, clubIndex}) {
    let text = "-";
    let amount = -1;
    let color = "danger";
    
    if(increment == true) {
        text = "+";
        amount = 1;
        color = "primary";
    }

    return (
        // Adjust count by the newly set amount
        <Button color={color}>{text}</Button>
        
        // <button onClick={() => onCounterClick(amount, clubIndex)} style={{ backgroundColor: color }}>{text}</button>
    );
}