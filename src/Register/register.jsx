import React from "react";
import Navbar from "../Nav/navbar";
import './register.css';

function Register () {
    return (
        <div>

            <Navbar />
            <div className="register-container">
            <h1>Register</h1>
            <p>Please fill out the form below to create To be A Member.</p>
            <form className="register-form">
                <label htmlFor="username">Full Name:</label>
                <input type="text" id="username" name="username" required />
              
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" required />
               
                <label htmlFor="password">Phone Number</label>
                <input type="password" id="phone_number" name="phone_number" required />
              
                <label htmlFor="password">Branch</label>
                <input type="password" id="branch" name="branch" required />
              
                <label htmlFor="password">Kijiji</label>
                <input type="password" id="kijiji" name="kijiji" required />
              
              
                <button type="submit">Register</button>
            </form>
            </div>
        </div>
    )
}

export default Register