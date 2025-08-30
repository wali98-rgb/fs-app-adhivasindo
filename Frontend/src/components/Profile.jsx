import React, { useEffect, useState } from 'react'
import AvaProfile from '../assets/ava.jpg';
import { useAuth } from '../auth/AuthContext';
import api from '../api/axios';
import ImgDummy from '../assets/komputer.jpg';
import '../assets/Profile.css';

const Profile = () => {
    const { user, logout } = useAuth();
    const [secret, setSecret] = useState("");

    useEffect(() => {
        (async () => {
            const { data } = await api.get("/secret");
            setSecret(data.message);
        })();
    }, []);

    return (
        <div className='profile-section'>
            <div className="ava-img">
                <img src={AvaProfile} alt="Avatar Profile" />
            </div>
            <div className="bio-profile">
                <h1>{user?.name}</h1>
                <p>DI LMS by Adhivasindo</p>
            </div>
            <div className="cal-section">
                <h3>&lt; April 2025 &gt;</h3>
                <div className="cal">
                    <div className="day">
                        <span>Su</span>
                        <div className="date">1</div>
                    </div>
                    <div className="day">
                        <span>Mo</span>
                        <div className="date">2</div>
                    </div>
                    <div className="day">
                        <span>Tu</span>
                        <div className="date">3</div>
                    </div>
                    <div className="day">
                        <span>We</span>
                        <div className="date">4</div>
                    </div>
                    <div className="day">
                        <span>Th</span>
                        <div className="date">5</div>
                    </div>
                    <div className="day">
                        <span>Fr</span>
                        <div className="date">6</div>
                    </div>
                    <div className="day">
                        <span>Sa</span>
                        <div className="date">7</div>
                    </div>
                </div>
            </div>
            <div className="jadwal">
                <h1>JADWAL PEMATERI</h1>
                <div className="jwl">
                    <div className="sch">
                        <div className="kotak bg-primary"></div>
                        <div className="main-sch">
                            <p>Storytelling dalam Pemasaran</p>
                            <span>09.00 - 11.00 With mr.ijam</span>
                        </div>
                        <div className="pnh">
                            <span>&gt;</span>
                        </div>
                    </div>
                    <div className="sch">
                        <div className="kotak bg-danger"></div>
                        <div className="main-sch">
                            <p>Pemrograman Frontend Modern</p>
                            <span>12.00 - 14.00 With mr.Firman</span>
                        </div>
                        <div className="pnh">
                            <span>&gt;</span>
                        </div>
                    </div>
                    <div className="sch">
                        <div className="kotak bg-warning"></div>
                        <div className="main-sch">
                            <p>Pengembangan API</p>
                            <span>14.30 - 15.30 With mr.Parija</span>
                        </div>
                        <div className="pnh">
                            <span>&gt;</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="img-sc">
                <img src={ImgDummy} alt="Photo Dummy" />
            </div>
        </div>
    )
}

export default Profile
