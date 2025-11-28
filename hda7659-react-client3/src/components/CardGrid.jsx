import Display from "./Display";
import { Row } from "reactstrap";

export default function CardList({data, applyEditsCommand}) {
    if (!data || data.length === 0) {
        return <Alert color="info">No cards available to display.</Alert>;
    }

    return (
        <Row className="g-4">
        {data.map((item) => (
            <Display 
                key={item.id}
                id={item.id}
                clubName={item.clubName} 
                location={item.location}
                genre={item.genre}
                yellowThreshold={item.yellowThreshold} 
                redThreshold={item.redThreshold}
                applyEditsCommand={applyEditsCommand}
                >
            </Display>
        ))}
        </Row>
    );
}