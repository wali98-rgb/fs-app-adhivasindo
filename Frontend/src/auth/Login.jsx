import React, { useState } from 'react'
import { useAuth } from './AuthContext'
import usePageTitle from '../hooks/usePageTitle';
import '../assets/Login.css';
import LogoApp from '../assets/logo-adhivasindo.jpeg';
import { Link } from 'react-router-dom';

const Login = () => {
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [err, setErr] = useState("");

    usePageTitle('Login Page')

    const onSubmit = async (e) => {
        e.preventDefault();
        setErr("");

        try {
            await login(email, password);
            window.location.href = "/dashboard";
        } catch (e) {
            setErr(e.response?.data?.message || "Login gagal");
        }
    };

    return (
        <div className='d-flex justify-content-center align-items-center login-page'>
            <div className="login-form">
                <div className="wrap-logo d-flex justify-content-center">
                    <img src={LogoApp} alt="Logo App" />
                </div>
                <form onSubmit={onSubmit}>
                    <h2>Halaman Login</h2>
                    {err && <p style={{ color: 'red' }}>{err}</p>}
                    <input placeholder="Masukkan Alamat Email" type='email' value={email} onChange={e => setEmail(e.target.value)} />
                    <input placeholder="Masukkan Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
                    <div className="button-form">
                        <button>LOGIN</button>
                    </div>
                    <p>Belum punya akun? <Link className='act-regis' to={'/register'}>Register sekarang.</Link></p>
                </form>
            </div>
        </div>
    )
}

export default Login
