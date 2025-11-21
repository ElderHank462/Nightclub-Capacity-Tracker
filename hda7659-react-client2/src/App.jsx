import { useState } from 'react'
import './App.css'
import Counter from './components/Counter';
import Display from './components/Display';
import ClubButton from './components/ClubButton';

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
				{/* <div class="club-radio-button">
					<input type="radio" id="club-underground" name="club" value="Club Underground" />
					<label for="club-underground">Club Underground</label>
				</div>
				<div class="club-radio-button">
					<input type="radio" id="club-soda" name="club" value="Club Soda" />
					<label for="club-soda">Club Soda</label>
				</div>
				<div class="club-radio-button">
					<input type="radio" id="studio-52" name="club" value="Studio 52" />
					<label for="studio-52">Studio 52</label>
				</div> */}
			</div>

			<div id="counter-buttons">
				<button onclick="adjustCount(1)">+</button>
				<button onclick="adjustCount(-1)">-</button>
			</div>
		</>
	)
}

export default App
