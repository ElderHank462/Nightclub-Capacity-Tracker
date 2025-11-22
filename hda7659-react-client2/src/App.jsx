import { useState } from 'react'
import './App.css'
import Counter from './components/Counter';
import Display from './components/Display';
import ClubButton from './components/ClubButton';
import CounterButtons from './components/CounterButton';
import CounterButton from './components/CounterButton';

function App() {
	const [count, setCount] = useState([]);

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
				<ClubButton clubId={"club-arcane"} clubName={"Club Arcane"}></ClubButton>
				<ClubButton clubId={"club-underground"} clubName={"Club Underground"}></ClubButton>
				<ClubButton clubId={"club-soda"} clubName={"Club Soda"}></ClubButton>
				<ClubButton clubId={"Studio 52"} clubName={"Studio 52"}></ClubButton>
			</div>

			<div id="counter-buttons">
				<CounterButton increment={true}></CounterButton>
				<CounterButton increment={false}></CounterButton>
				{/* <CounterButton increment="true"></CounterButton>
				<CounterButton increment="false"></CounterButton> */}
				{/* <button onclick="adjustCount(1)">+</button>
				<button onclick="adjustCount(-1)">-</button> */}
			</div>
		</>
	)
}

export default App
