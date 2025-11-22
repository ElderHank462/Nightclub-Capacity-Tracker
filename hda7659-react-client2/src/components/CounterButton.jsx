export default function CounterButton({increment}) {
    let text = "-";
    let amount = -1;
    
    if(increment == true) {
        text = "+";
        amount = 1;
    }

    return (
        // Adjust count by the newly set amount
        <button >{text}</button>
    );
}