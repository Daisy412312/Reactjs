import React from "react";

function list() {
    const items = ["A", "B", "C"]

    const listItems = items.map((item,index) => (
        <li key={index}>{item}</li>
    ));

    const isLoggedIn = true;


    return (
        <div>
            <ul>{listItems}</ul>
            <p>{isLoggedIn ? "Welcome Back" : "Please Log In"}</p>
        </div>
    );
}

export default list;