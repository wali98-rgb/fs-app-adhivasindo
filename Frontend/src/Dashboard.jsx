import React, { useEffect, useState } from 'react'
import { useAuth } from './auth/AuthContext'
import api from './api/axios';
import '../src/assets/Layout.css';
import '../src/assets/Dashboard.css';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import usePageTitle from './hooks/usePageTitle';
import Footer from './components/Footer';
import Profile from './components/Profile';
import { CalendarMonth, People } from '@mui/icons-material';
import { getModules } from './services/api';

const Dashboard = () => {
    const [modules, setModules] = useState([]);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 3; // tampilkan 10 data per halaman
    const { user, logout } = useAuth();
    const [secret, setSecret] = useState("");

    usePageTitle('Dashboard Page')

    const fetchModules = async () => {
        const data = await getModules();
        setModules(data);
    };

    useEffect(() => {
        (async () => {
            const { data } = await api.get("/secret");
            setSecret(data.message);
        })();
        fetchModules();
    }, []);

    // Filter hasil pencarian
    const filteredModules = modules.filter((m) =>
        m.class_name.toLowerCase().includes(search.toLowerCase()) ||
        m.category.toLowerCase().includes(search.toLowerCase()) ||
        m.name?.toLowerCase().includes(search.toLowerCase())
    );

    // 🔹 Pagination logic
    const totalPages = Math.ceil(filteredModules.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedModules = filteredModules.slice(startIndex, endIndex);

    const goToPage = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    return (
        <div className='master-page d-flex'>
            <div className="section-left" style={{ width: '70%' }}>
                <Navbar search={search} onSearch={setSearch} />
                <div className="main-content d-flex">
                    <Sidebar />
                    <div className="main-section" style={{ width: '75%' }}>
                        <div className="carousel">
                            <div className="main">
                                <span>PEMROGRAMAN</span>
                                <h2>Pemrograman Frontend Modern dengan React dan Angular</h2>
                                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quaerat a doloribus, aliquam ducimus natus eum id in ea sequi autem assumenda iusto laudantium fugiat eos. Cum illo aliquam facilis at.</p>

                                <div className="foot">
                                    <p>
                                        <People />
                                        Pemateri By Josep
                                    </p>
                                    <p>
                                        <CalendarMonth />
                                        14-06-2025
                                    </p>
                                </div>
                            </div>

                            <div className="cta">
                                <a href="#">MULAI LEARNING</a>
                            </div>
                        </div>

                        <div className="modul-wrap">
                            <h1>MODUL KOMPETENSI</h1>
                            <div className="main-modul">
                                {paginatedModules.length > 0 ? (
                                    paginatedModules.map((m) => (
                                        <div key={m.id_modul} className="card-modul">
                                            <div className="wrap-im">
                                                {m.cover && (
                                                    <img src={`http://localhost:8000/${m.cover}`} alt="cover" width="80" />
                                                )}
                                            </div>

                                            <h3>{m.name}</h3>
                                            <ul>
                                                <li>{m.class_name}</li>
                                            </ul>
                                        </div>
                                    ))
                                ) : (
                                    <h3>Tidak ada data.</h3>
                                )}
                            </div>
                        </div>

                        <Footer />
                    </div>
                </div>
            </div>
            <div className="section-right" style={{ width: '30%' }}>
                <Profile />
            </div>
        </div>
    )
}

export default Dashboard
