import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css'; // CSS Import

// Assets
import logo from '../assets/placeSys-Logo.png'; 
import studentImg from '../assets/student.jpeg';
import videoSrc from '../assets/video.mp4';

const Home = () => {
    return (
        <div className="home-wrapper">
            {/* HEADER */}
            <header className="navbar">
                <nav className="nav-bar">
                    <div className="logo">
                        <img src={logo} alt="Logo" />
                    </div>
                    <ul className="nav-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/login">Login</Link></li>
                        <li><Link to="/jobs">Jobs</Link></li>
                        <li><Link to="/feedback">Feedback</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                    </ul>
                </nav>
            </header>

            {/* HERO SECTION */}
            <section className="home-container">
                <div className="left-content">
                    <div className="title-box animate-title">
                        <h1>Placement Management<br />Portal</h1>
                    </div>
                    <p className="animate-text">
                        A smart platform that simplifies campus placements by connecting
                        students, recruiters, and placement teams in one place.
                    </p>
                    <p className="animate-text delay">
                        Explore job opportunities, manage applications, and track
                        placement progress with ease.
                    </p>
                </div>

                <div className="right-content">
                    <div className="video-box animate-video">
                        <video autoPlay muted loop playsInline>
                            <source src={videoSrc} type="video/mp4" />
                        </video>
                    </div>
                </div>
            </section>

            {/* PORTAL SECTION */}
            <section className="portal-section">
                <Link to="/student-register" className="portal-card">
                    <img src={studentImg} alt="Student" loading="lazy" />
                    <div className="card-overlay">
                        <h2>Student Portal</h2>
                        <p>Access job opportunities, track applications, and launch your career</p>
                    </div>
                </Link>

                <Link to="/recruiter-login" className="portal-card">
                    <img src="https://images.unsplash.com/photo-1762330466678-45b42e02f5a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" alt="Recruiter" />
                    <div className="card-overlay">
                        <h2>Recruiter Portal</h2>
                        <p>Post jobs, review candidates, and find the perfect talent</p>
                    </div>
                </Link>

                <Link to="/admin-login" className="portal-card">
                    <img src="https://images.unsplash.com/photo-1767449356630-c60094b1d1b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" alt="Admin" />
                    <div className="card-overlay">
                        <h2>Admin Portal</h2>
                        <p>Manage placements, coordinate processes, and generate reports</p>
                    </div>
                </Link>
            </section>
        </div>
    );
};

export default Home;