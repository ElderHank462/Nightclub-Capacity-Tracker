import { useState } from 'react'
import { Container, Input, Label, } from 'reactstrap';
import './App.css'
import CardGrid from './components/CardGrid';
import AddModal from './components/AddModal';

function App() {
	const [clubData, setClubData] = useState(
		[
			// {
			// 	id: 1,
			// 	clubName: 'Club Arcane',
			// 	location: 'New York City',
			// 	genre: 'Math Rock',
			// 	yellowThreshold: 70,
			// 	redThreshold: 100
			// },
			// {
			// 	id: 2,
			// 	clubName: 'Club Underground',
			// 	location: 'Chicago',
			// 	genre: 'Punk',
			// 	yellowThreshold: 50,
			// 	redThreshold: 70
			// },
			// {
			// 	id: 3,
			// 	clubName: 'Club Soda',
			// 	location: 'Boston',
			// 	genre: 'Folktronica',
			// 	yellowThreshold: 12,
			// 	redThreshold: 20
			// },
			// {
			// 	id: 4,
			// 	clubName: 'Studio 52',
			// 	location: 'Montreal',
			// 	genre: 'Cloud Rap',
			// 	yellowThreshold: 32,
			// 	redThreshold: 52
			// }
		]
	);

	const [filter, setFilter] = useState("");


	function editClub(newData) {
		let id = newData.id;

		for (let index = 0; index < clubData.length; index++) {
			const club = clubData[index];
			if(club.id == id) {
				// let copy = Object.assign({}, club);
				let updatedArray = clubData.slice();
				updatedArray[index] = newData;
				setClubData(updatedArray);
				return;
			}
			else
				continue;
		}
	}

	function addClub(data) {
		let newClubsArray = clubData.slice();
		newClubsArray.push(data);
		setClubData(newClubsArray);
	}

	function deleteClub(id) {
		let clubIndex = -1;
		for (let index = 0; index < clubData.length; index++) {
			const club = clubData[index];
			if(club.id == id)
				clubIndex = index;
		}
		let newData = clubData.slice();

		if (clubIndex != -1) {
			newData.splice(clubIndex, 1);
		}
		setClubData(newData);
	}

	
	return (
		<>
			<h1>Nightclub Capacity</h1>
			<h3>Each time someone enters/leaves the club, select the correct club and click the appropriate button</h3>
			
			<AddModal addClubCommand={addClub}></AddModal>

			<Label for="filter-input" className='mx-5 text-left d-block'>Search by location:</Label>
			<Input id="filter-input" type="text" onChange={(e) => {
				setFilter(e.target.value);
			}} className='mx-auto w-75 '></Input>
			<Container className='my-5 vh-100'>
				<CardGrid data={clubData} applyEditsCommand={editClub} deleteCommand={deleteClub} filter={filter}/>
			</Container>
		</>
	)
}

export default App
