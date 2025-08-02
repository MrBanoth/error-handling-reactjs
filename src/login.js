import axios from 'axios';
import React, { useState } from 'react'
function Login() {

    //var's
    var [Email, setEmail] = useState('');
    var [Password, setPassword] = useState('');
    var [okMessage, setokMessage] = useState('');

    //validations varibales
    var [EmailError, setEmailError] = useState('');
    var [PasswordError, setPasswordError] = useState('');



    //handleEmail-and Validations
    function handleEmail(e) {
        setEmail(e.target.value);

    }

    function handlePassword(e) {
        setPassword(e.target.value);
    }


    async function handleLoginButttonl(e) {
        e.preventDefault();
        var Error = 0;

        if (Email.length < 3) {
            setEmailError('Email must be at least 3 characters long');
            Error++;
        } else {
            setEmailError('');
        }

        if (Password.length < 3) {
            setPasswordError('Password must be at least 3 characters long');
            Error++;
        } else {
            setPasswordError('');
        }


        if (Error == 0) {
            var apiInputs = {
                "email": Email,
                "password": Password
            }

            try {
                const response = await axios.post('https://api.softwareschool.co/auth/login', apiInputs);
                if (response.data.result === "SUCCESS") {
                    setokMessage(response.data.message);
                    console.log("Login Success");
                } else {
                    setokMessage(response.data.message);
                    console.log("Login Failed");
                }
            } catch (err) {
                console.log("Network or Server Error", err);
                setokMessage("Something went wrong. Please try again.");
            }

        }
        else {
            console.log("Errors count:", Error);
        }

    }


    return (
        <div className="container">
            <div className='row justify-content-center'>
                <div className="col-3 mt-5">
                    <div>
                        <h2 className="text-center text-warning">Login</h2>
                    </div>
                    <form>
                        <div>
                            <label className="mb-2">Email:</label>
                            <input type="text" onChange={e => handleEmail(e)} placeholder=" Enter Email" className="form-control d-grid" />
                            <p className="text-danger">{EmailError}</p>

                        </div>
                        <div>
                            <label className="mb-2">Password:</label>
                            <input type="text" onChange={e => handlePassword(e)} placeholder="Enter Password" className="form-control d-grid" />
                            <p className="text-danger">{PasswordError}</p>
                        </div>
                        <div className='text-center'>
                            <button onClick={handleLoginButttonl} className=" btn btn-warning mt-3 shadow-sm">
                                Login
                            </button>
                            <div className="text-success">{okMessage}</div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login