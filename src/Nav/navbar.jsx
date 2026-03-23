import Reacct from 'react';
import './navbar.css';
import { Link } from 'react-router-dom';


function Navbar () {
    return (
        <div className="navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/donation">Donation</Link>
        <Link to="/register">Register</Link>
      </div>
    )
}

export default Navbar;
