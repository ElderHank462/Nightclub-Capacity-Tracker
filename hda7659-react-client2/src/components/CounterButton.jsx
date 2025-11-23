export default function CounterButton({increment, onCounterClick, clubIndex}) {
    let text = "-";
    let amount = -1;
    
    if(increment == true) {
        text = "+";
        amount = 1;
    }

    return (
        // Adjust count by the newly set amount
        <button onClick={() => onCounterClick(amount, clubIndex)}>{text}</button>
    );
}