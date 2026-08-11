import { signInWithEmailAndPassword } from 'firebase/auth'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { auth } from '../firebase'
import { toast } from 'react-toastify'
import AOS from 'aos'
import 'aos/dist/aos.css';
import login from '../assets/login.png'
import { MdOutlineKeyboardBackspace } from 'react-icons/md';


function Login() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await signInWithEmailAndPassword(auth, email, password)
            console.log("User logged in successfully")
            window.location.href = ("/home")
            toast.success("User logged in successfully!"), {
                position: "top-right",
            }
        } catch (error) {
            console.log(error.message);
            toast.success(error.message, {
                position: "top-left",
            })
        }
    }

    const handleReset = () => {
        history('/reset')
    }

    return (
        <div className='registerpage'
            data-aos="zoom-up-in"
            data-aos-easing="ease-in-out"
            data-aos-delay="100"
            data-aos-anchor-placement="top-bottom">
            <div
                className='sign'
                data-aos="flip-right"
                data-aos-easing="ease-out"
                data-aos-delay="500"
                data-aos-anchor-placement="top-bottom">
                <img src={login} /></div>

            <form className='register' onSubmit={handleSubmit}>
                <div className='heading'><h2>Login</h2></div>
                <div className='inputtype'>
                    <label>Email</label><br />
                    <input type='email' className='' placeholder='Enter Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>

                <div className='inputtype'>
                    <label>Password</label><br />
                    <input type='password' className='' placeholder='Enter password' value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button className="signup" type="submit">Log-In</button>
                <p className='login'>You have not Register? <Link className="link" to="/register">Register</Link></p>
                <p className='login' onClick={handleReset}>Forget Password? <Link className="link" to="/passwordupdate">Password</Link></p>
                <p className='login'><Link className="link" to="/">Back To Home</Link></p>
            </form>
        </div>
    )
}

export default Login
