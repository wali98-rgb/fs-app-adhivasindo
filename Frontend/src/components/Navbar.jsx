import React from 'react'
import NotificationsNone from '@mui/icons-material/NotificationsNone';
import MailOutline from '@mui/icons-material/MailOutline';
import LogoApp from '../assets/logo-adhivasindo.jpeg'
import '../assets/Navbar.css'

const Navbar = ({ search, onSearch }) => {
    return (
        <nav className='navbar-section d-flex justify-content-between align-items-center'>
            <div className="logo-img">
                <img src={LogoApp} alt="Logo App" />
            </div>
            <div className="nav-title">
                <h1>LEARNING MANAGEMENT SYSTEM</h1>
            </div>
            <form onSubmit={(e) => e.preventDefault()}>
                <input
                    type="text"
                    placeholder="Cari modul..."
                    value={search}
                    onChange={(e) => onSearch(e.target.value)}
                    style={{ padding: "8px", width: "300px", marginBottom: "20px" }}
                />
            </form>
            <div className="notif">
                <NotificationsNone />
            </div>
            <div className="mail">
                <MailOutline />
            </div>
        </nav>
    )
}

export default Navbar
