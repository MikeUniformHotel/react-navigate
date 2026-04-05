import React from "react"; 
import '../Style/Nav.css'

function Nav() {

return (

 <nav class="navbar">
        <div class="logo">Moiz Dev</div>

        <ul class="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
            
        </ul>

        <button class="btn">Login</button>
    </nav>

)
}

export default Nav
