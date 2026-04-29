import './LoginForm.css'
import logo from '../../assets/images/logo.png';
import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const LoginForm = () => {

    const [email, setEmail] = useState<string>();
    const [password, setPassword] = useState<string>();
    const navigate = useNavigate();
    const [error, setError] = useState<string>();

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const res = await axios.post("http://localhost:8000/auth/login", {
            email: email,
            password: password
        }, {
            withCredentials: true
        }).catch(
            err => setError(err)
        );

        console.log(res);

        navigate("/products");
    }

    return (
        <form onSubmit={handleLogin} className="form-container">
            <div className="form-container-contents">
                <div className="form-image-container">
                    <img className='logo-image-form' src={logo} alt="logo" />
                </div>
                <div className="form">
                    <div className="form-contents">
                        <div className="form-label margin-bottom-20">
                            Welcome back!
                        </div>
                        <div className="form-group">
                            {error &&
                            <div className="input-label">
                                {error}
                            </div> 
                            }
                            <div className="input-label">
                                email
                            </div>
                            <input className='form-input margin-bottom-20' type="text" onChange={(e) => setEmail(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <div className="input-label">
                                password
                            </div>
                            <input className='form-input' type="password" onChange={(e) => setPassword(e.target.value)} />
                        </div>
                        <div className="button-section">
                            <button type='submit' className='form-button margin-top-20'>Log in</button>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    )
}