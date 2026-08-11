import React, { useEffect, useState } from 'react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../firebase';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import forget from '../assets/forgetpassword.webp'

function Updatepassword() {

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate a loading delay (e.g., 3 seconds)
        const timer = setTimeout(() => {
            setLoading(false);
        }, 3000);

        return () => clearTimeout(timer); // Cleanup timeout on unmount
    }, [])
    const [email, setEmail] = useState("");

    const handleResetPassword = async (e) => {
        e.preventDefault();
        if (!email) {
            toast.error("Please enter your email address.");
            return;
        }

        try {
            await sendPasswordResetEmail(auth, email);
            toast.success("Password reset link sent to your email!");
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div>
            <div className="signup-page">
                <img className='signup-image' src={forget} alt="" srcSet="" />
                <form className="signup-form" onSubmit={handleResetPassword}>
                    <div className='signup-heading'><h2>Reset Password</h2></div>
                    <div className="input-group">
                        <label>Email</label><br />
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <button className="signup" type="submit">Send Reset Link</button>
                    <p className='login'><Link to="/login" className="link">Back to Login</Link></p>
                </form>
            </div>
        </div>
    );
}

export default Updatepassword;
