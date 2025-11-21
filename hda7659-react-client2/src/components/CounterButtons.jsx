export default function CounterButtons({increment}) {
    let text = "-";
    let amount = -1;
    
    if({increment}) {
        text = "+";
        amount = 1;
    }

    return (
        // Adjust count by the newly set amount
        <button onclick="adjustCount()">{text}</button>
    );
}