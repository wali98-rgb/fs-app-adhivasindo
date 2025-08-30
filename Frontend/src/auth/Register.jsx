import React, { useState } from 'react'
import { useAuth } from './AuthContext'
import '../assets/Login.css';
import LogoApp from '../assets/logo-adhivasindo.jpeg';
import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';

const Register = () => {
    const { register } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [msg, setMsg] = useState("");
    const [err, setErr] = useState("");

    usePageTitle('Register Page')

    const onSubmit = async (e) => {
        e.preventDefault();
        setErr("");
        setMsg("");

        try {
            await register(name, email, password);
            setMsg("Berhasil registrasi, Silahkan login.");
        } catch (e) {
            setErr(e.response?.data?.message || "Register gagal");
        }
    };

    return (
        <div className='d-flex justify-content-center align-items-center login-page'>
            <div className="login-form">
                <div className="wrap-logo d-flex justify-content-center">
                    <img src={LogoApp} alt="Logo App" />
                </div>
                <form onSubmit={onSubmit}>
                    <h2>Halaman Register</h2>
                    {msg && <p style={{ color: 'green' }}>{msg}</p>}
                    {err && <p style={{ color: 'red' }}>{err}</p>}
                    <input placeholder='Masukkan Nama Lengkap' type='text' value={name} onChange={e => setName(e.target.value)} />
                    <input placeholder='Masukkan Alamat Email' type='email' value={email} onChange={e => setEmail(e.target.value)} />
                    <input placeholder='Masukkan Password' type='password' value={password} onChange={e => setPassword(e.target.value)} />
                    <div className="button-form">
                        <button>REGISTER</button>
                    </div>
                    <p>Sudah punya akun? <Link className='act-regis' to={'/login'}>Login sekarang.</Link></p>
                </form>
            </div>
        </div>
    )
}

export default Register
