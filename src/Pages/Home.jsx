import React from "react";
import Nav from '../Components/Nav';

function Home() {
    return (
        <>
            <Nav />
            <div style={{ fontSize: "20px", fontFamily: "sans-serif", color: "blue", background: "green", textAlign: "center" }}>This is home page</div>
        </>
    )
}

export default Home;