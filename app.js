import React from "react";
import ReactDOM from "react-dom/client";

const heading = React.createElement("h1",{id:"heading"},"Hello World From React");

const root = ReactDOM.createRoot(document.getElementById("root"));


const parent = React.createElement("div",{id:"parent"},
    [React.createElement("div",{id:"child"},
        [React.createElement("h1",{},"THis is Swetha "),
            React.createElement("h2",{},"I am H2 tag")]
    ),
    React.createElement("div",{id:"child2"},
        [React.createElement("h1",{},"I am an H1 tag"),
            React.createElement("h2",{},"I am H2 tag")]
    )]
)

root.render(parent);
console.log(parent);
