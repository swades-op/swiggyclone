import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./Header";
import Body from "./body";
import Fruits from "./Fruits";
import Dineout from "./Dineout";

export default function Home( ) {
    return (
        <div>
            <Header/>
            <Body/>
            <Fruits/>
            <Dineout/>
        </div>
    )
}