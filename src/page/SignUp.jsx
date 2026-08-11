import { createUserWithEmailAndPassword } from 'firebase/auth'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { auth, db } from '../firebase';
import { setDoc, doc } from 'firebase/firestore';
import { toast } from 'react-toastify';
import AOS from 'aos';
import 'aos/dist/aos.css';
import sign from '../assets/sign.png'

function SignUp() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [fname, setFname] = useState("")
    const [lname, setLname] = useState("")

    const handleRegister = async (e) => {
        e.preventDefault()
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            const user = auth.currentUser;
            console.log(user);
            if (user) {
                await setDoc(doc(db, "users", user.uid), {
                    email: user.email,
                    firstname: fname,
                    lastname: lname,
                });
            }
            console.log("User Register Successfully!");
            window.location.href = ("/login")
            toast.success("User Register Successfully!"), {
                position: "top-right",
            }

        } catch (error) {
            console.log(error.message);
            toast.error(error.message, {
                position: "top-left",
            })

        }
    }


    return (
        <div>
            <div>
                <div className='signup-page'
                    data-aos="zoom-in-up"
                    data-aos-easing="ease-in-out"
                    data-aos-delay="20"
                    data-aos-anchor-placement="top-bottom">
                    <div
                        className='signup-image'
                        data-aos="flip-right"
                        data-aos-easing="ease-out"
                        data-aos-delay="500"
                        data-aos-anchor-placement="top-bottom">
                        <img src={sign} /></div>
                    <form className='signup-form' onSubmit={handleRegister}>
                        <div className='signup-heading'><h2>Sign Up</h2></div>
                        <div className='input-group'>
                            <label>First Name</label><br />
                            <input type='text' className='' placeholder='Enter First Name' value={fname} onChange={(e) => setFname(e.target.value)} />
                        </div>
                        <div className='input-group'>
                            <label>Last Name</label><br />
                            <input type='text' className='' placeholder='Enter Last Name' value={lname} onChange={(e) => setLname(e.target.value)} />
                        </div>
                        <div className='input-group'>
                            <label>Email</label><br />
                            <input type="email" className='' placeholder='Enter Email ' value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>
                        <div className='input-group'>
                            <label>Password</label><br />
                            <input type="password" className='' placeholder='Enter Password ' value={password} onChange={(e) => setPassword(e.target.value)} />
                        </div>
                        <button className="signup" type='submit'>Sign-Up</button>
                        <p className='login'>Already Registered ? <Link className="link" to="/Login">Login</Link></p>
                        <p className='login'><Link className="link" to="/login">Back To Login</Link></p>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default SignUp
