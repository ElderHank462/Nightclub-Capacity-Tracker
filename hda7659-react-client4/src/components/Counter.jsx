import { Badge } from "reactstrap";

export default function Counter({value}) {
    return (
        <h2>
            <Badge color="secondary" pill>
                {value}
            </Badge>
        </h2>
    );
}