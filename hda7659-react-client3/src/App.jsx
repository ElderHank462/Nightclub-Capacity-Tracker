import { useState } from 'react'
import { Container, Col, Row } from 'reactstrap';
import './App.css'
import Display from './components/Display';

function App() {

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
			<Container className='my-5 vh-100'>
				<Row className='g-4'>
					<Col xs="12" md="6" lg="3">
						<Display 
							clubName={"Club Arcane"} 
							location={"New York City"}
							genre={"Math Rock"}
							yellowThreshold={yellowThresholds[0]} 
							redThreshold={redThresholds[0]}>
						</Display>
					</Col>
					<Col xs="12" md="6" lg="3">
						<Display 
							clubName={"Club Underground"} 
							location={"Chicago"}
							genre={"Punk"} 
							yellowThreshold={yellowThresholds[1]} 
							redThreshold={redThresholds[1]}>
						</Display>
					
					</Col>
					<Col xs="12" md="6" lg="3">
						<Display 
							clubName={"Club Soda"} 
							location={"Boston"}
							genre={"Folktronica"}
							yellowThreshold={yellowThresholds[2]} 
							redThreshold={redThresholds[2]}>
						</Display>
					
					</Col>
					<Col xs="12" md="6" lg="3">
						<Display 
							clubName={"Studio 52"} 
							location={"Montreal"}
							genre={"Cloud Rap"}
							yellowThreshold={yellowThresholds[3]} 
							redThreshold={redThresholds[3]}>
						</Display>
					
					</Col>
				</Row>
			</Container>
		</>
	)
}

export default App
