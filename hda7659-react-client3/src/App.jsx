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

	const [redThresholds, setRedThresholds] = useState([100, 50, 20, 52]);
	const [yellowThresholds, setYellowThresholds] = useState([70, 30, 12, 32]);


	function modifyCount(amount, index) {

		let newCount = count[index];
		newCount += amount;
		if(newCount < 0) {
			return;
		}
		let temp_counts = count.slice();
		temp_counts[index] = newCount;
		
		setCount(temp_counts);
	}

	return (
		<>
			<h1>Nightclub Capacity</h1>
			<h3>Each time someone enters/leaves the club, select the correct club and click the appropriate button</h3>
			<div>
				<div id="club-window">
					<Display 
						clubName={"Club Arcane"} 
            location={"New York City"}
            genre={"Math Rock"}
						countsArray={count} myIndex={0} 
						yellowThreshold={yellowThresholds[0]} 
						redThreshold={redThresholds[0]}>
					</Display>
					<Display 
						clubName={"Club Underground"} 
            location={"Chicago"}
            genre={"Punk"}
						countsArray={count} myIndex={1} 
						yellowThreshold={yellowThresholds[1]} 
						redThreshold={redThresholds[1]}>
					</Display>
					<Display 
						clubName={"Club Soda"} 
            location={"Boston"}
            genre={"Folktronica"}
						countsArray={count} myIndex={2} 
						yellowThreshold={yellowThresholds[2]} 
						redThreshold={redThresholds[2]}>
					</Display>
					<Display 
						clubName={"Studio 52"} 
            location={"Montreal"}
            genre={"Cloud Rap"}
						countsArray={count} myIndex={3} 
						yellowThreshold={yellowThresholds[3]} 
						redThreshold={redThresholds[3]}>
					</Display>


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
