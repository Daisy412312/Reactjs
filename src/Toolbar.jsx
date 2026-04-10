import React from "react";

function Button({ label }) {
    return <button>{label}</button>;
}

function Toolbar() {
    const MAX_ITEMS = 5;

    return (
        <div>
            <Button label="Submit"/>
            <Button label="Cancel"/>
            <p>{MAX_ITEMS}</p>
        </div>
    );
}

export default Toolbar;