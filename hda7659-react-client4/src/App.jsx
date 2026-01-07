import { useEffect, useState } from 'react'
import { Container, Input, Label, } from 'reactstrap';
import './App.css';
import CardGrid from './components/CardGrid';
import AddModal from './components/AddModal';
import ExampleComponent from './components/ExampleComponent';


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
			// }
		]
	);

	const [filter, setFilter] = useState("");



	function updateData(apiResponse) {

		let newClubData = []
		for (let index = 0; index < apiResponse.length; index++) {
			const club = apiResponse[index];
			
			let newElement = {};
			newElement.id = club[0];
			newElement.clubName = club[1];
			newElement.location = club[2];
			newElement.genre = club[3];
			newElement.yellowThreshold = club[4];
			newElement.redThreshold = club[5];
			
			newClubData.push(newElement);
		}

		setClubData(newClubData);
	}

	function fetchData() {
		
		fetch('http://localhost:4999/clubs')
		.then(
			(response) => 
			{
				if (response.status === 200)
				{
					return (response.json()) ;
				}
				else
				{
					return ([ ["status ", response.status]]);
				}
			}
		)//The promise response is returned, then we extract the json data
		.then ((jsonOutput) => //jsonOutput now has result of the data extraction
			{
				updateData(jsonOutput);
			}
		)
		.catch((error) => 
			{console.log(error);
				updateData("");
			} )

	}

	function deleteClub(clubId) {
		fetch(`http://localhost:4999/clubs`, {
			method: 'DELETE',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				id: clubId
			})
		})
		.then(
			(response) => 
			{
				if (response.status === 200)
				{
					fetchData();
					return (response.json()) ;
				}
				else
				{
					console.log("HTTP error:" + response.status + ":" +  response.statusText);
					return ([ ["status ", response.status]]);
				}
			}
		)
		.catch((error) => 
			{console.log(error);
				fetchData();
			} )


	}

	useEffect(() => {
		fetchData();
	}, []);



	function editClub(data) {
		let id = data.id;

		fetch('http://localhost:4999/clubs', {
			method: 'PUT',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify(data)
		})
		.then(
			(response) => 
			{
				if (response.status === 200)
				{
					fetchData();
					return (response.json()) ;
				}
				else
				{
					return ([ ["status ", response.status]]);
				}
			}
		)
		.catch((error) => 
			{
				console.log(error);
			} )

		// for (let index = 0; index < clubData.length; index++) {
		// 	const club = clubData[index];
		// 	if(club.id == id) {
		// 		let updatedArray = clubData.slice();
		// 		updatedArray[index] = data;
		// 		setClubData(updatedArray);
		// 		return;
		// 	}
		// 	else
		// 		continue;
		// }
	}

	function addClub(data) {
		let newClubsArray = clubData.slice();
		newClubsArray.push(data);

		fetch('http://localhost:4999/clubs', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify(data)
		})
		.then(
			(response) => 
			{
				if (response.status === 200)
				{
					return (response.json()) ;
				}
				else
				{
					return ([ ["status ", response.status]]);
				}
			}
		)//The promise response is returned, then we extract the json data
		.then (fetchData())
		.catch((error) => 
			{
				console.log(error);
				fetchData();
			} )

		fetchData();
	}

	// function deleteClub(id) {
	// 	deleteData(id);

	// 	// let clubIndex = -1;
	// 	// for (let index = 0; index < clubData.length; index++) {
	// 	// 	const club = clubData[index];
	// 	// 	if(club.id == id)
	// 	// 		clubIndex = index;
	// 	// }
	// 	// let newData = clubData.slice();

	// 	// if (clubIndex != -1) {
	// 	// 	newData.splice(clubIndex, 1);
	// 	// }
	// 	// setClubData(newData);
	// }

	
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
