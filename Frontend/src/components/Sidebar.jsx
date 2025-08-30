import React, { useEffect, useState } from 'react'
import { useAuth } from '../auth/AuthContext';
import api from '../api/axios';
import '../assets/Sidebar.css';
import { Link } from 'react-router-dom';
import PowerSettingsNew from '@mui/icons-material/PowerSettingsNew';
import { Article, CalendarMonth, GridView, Message, People, Person, Settings } from '@mui/icons-material';


const Sidebar = () => {
    const { user, logout } = useAuth();
    const [secret, setSecret] = useState("");

    useEffect(() => {
        (async () => {
            const { data } = await api.get("/secret");
            setSecret(data.message);
        })();
    }, []);

    return (
        <aside className="sidebar-section">
            <ul>
                <li>
                    <Link className='link-sb' to={'/dashboard'}><GridView /> Dashboard</Link>
                </li>
                <li>
                    <Link className='link-sb' to={'/modules'}><Article /> Modul</Link>
                </li>
                <li>
                    <Link className='link-sb' to={'/'}><People /> Peserta</Link>
                </li>
                <li>
                    <Link className='link-sb' to={'/'}><Message /> Group Chat</Link>
                </li>
                <li>
                    <Link className='link-sb' to={'/'}><Person /> Pemateri</Link>
                </li>
            </ul>
            <ul style={{ borderTop: '1px solid white', padding: '1rem 0 0' }}>
                <h1 className='text-white'>PROFILE</h1>
                <li>
                    <Link className='link-pr link-sb' to={'/'}><Settings /> Settings</Link>
                </li>
                <li>
                    <Link className='link-pr link-sb' to={'/'}><CalendarMonth /> Kalender</Link>
                </li>
            </ul>
            <ul>
                <li style={{ borderTop: '1px solid white', padding: '1rem 0 0' }}>
                    <button className='text-white' onClick={logout}><PowerSettingsNew /> Log Out</button>
                </li>
            </ul>
        </aside>
    )
}

export default Sidebar
