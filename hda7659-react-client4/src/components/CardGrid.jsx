import Display from "./Display";
import { Row, Alert } from "reactstrap";

export default function CardGrid({data, applyEditsCommand, deleteCommand, filter}) {
    if (!data || data.length === 0) {
        return <Alert color="info">No cards available to display.</Alert>;
    }

    let filteredData = [];

    if(filter == "") {
        filteredData = data;
    }
    else {
        for (let index = 0; index < data.length; index++) {
            const club = data[index];
            if(club.location.includes(filter)) {
                filteredData.push(club);
            }
        }
    }

    return (
        <Row className="g-4">
        {filteredData.map((item) => (
            <Display 
                key={item.id}
                id={item.id}
                clubName={item.clubName} 
                location={item.location}
                genre={item.genre}
                yellowThreshold={item.yellowThreshold} 
                redThreshold={item.redThreshold}
                applyEditsCommand={applyEditsCommand}
                deleteCommand={deleteCommand}
                >
            </Display>
        ))}
        </Row>
    );
}