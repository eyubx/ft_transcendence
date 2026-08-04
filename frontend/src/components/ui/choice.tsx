import type React from "react";
import { Button } from "./button";

interface p {

    name: string;
}


const Choice: React.FC<p> = ({ name }) => {
    return (<Button>{`${name}`} </Button>);
}

export default Choice;