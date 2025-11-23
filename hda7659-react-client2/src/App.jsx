import { useState } from 'react'
import './App.css'
import Counter from './components/Counter';
import Display from './components/Display';
import ClubButton from './components/ClubButton';
import CounterButtons from './components/CounterButton';
import CounterButton from './components/CounterButton';

function App() {
	const [count, setCount] = useState([0, 0, 0, 0]);
	const [selectedClub, setSelectedClub] = useState(null);


	function modifyCount(amount, index) {

		let newCount = count[index];
		newCount += amount;
		if(newCount < 0) {
			return;
		}
		
		count[index] = newCount;
		console.log(index + " count: " + newCount);
	}

	return (
		<>
			<h1>Nightclub Capacity</h1>
			<h3>Each time someone enters/leaves the club, select the correct club and click the appropriate button</h3>
			<div>
				<div id="club-window">
					<Display clubName={"Club Arcane"}></Display>
					<Display clubName={"Club Underground"}></Display>
					<Display clubName={"Club Soda"}></Display>
					<Display clubName={"Studio 52"}></Display>

					<Counter></Counter>
					<Counter></Counter>
					<Counter></Counter>
					<Counter></Counter>

				</div> 
			</div>

			<div id="club-picker">
				<ClubButton clubId={"club-arcane"} clubName={"Club Arcane"} onPickerClick={() => setSelectedClub(0)}></ClubButton>
				<ClubButton clubId={"club-underground"} clubName={"Club Underground"} onPickerClick={() => setSelectedClub(1)}></ClubButton>
				<ClubButton clubId={"club-soda"} clubName={"Club Soda"} onPickerClick={() => setSelectedClub(2)}></ClubButton>
				<ClubButton clubId={"Studio 52"} clubName={"Studio 52"} onPickerClick={() => setSelectedClub(3)}></ClubButton>
			</div>

			<div id="counter-buttons">
				<CounterButton increment={true} onCounterClick={modifyCount} clubIndex={selectedClub}></CounterButton>
				<CounterButton increment={false} onCounterClick={modifyCount} clubIndex={selectedClub}></CounterButton>
				
			</div>
		</>
	)
}

export default App
