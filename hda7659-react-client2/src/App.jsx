import { useState } from 'react'
import './App.css'
import Counter from './components/Counter';
import Display from './components/Display';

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

					<div class="occupancy-counter">
						0
					</div>

					<div class="occupancy-counter">
						0
					</div>

					<div class="occupancy-counter">
						0
					</div>

					<div class="occupancy-counter">
						0
					</div> 

				</div> 
			</div>
		</>
	)
}

export default App
