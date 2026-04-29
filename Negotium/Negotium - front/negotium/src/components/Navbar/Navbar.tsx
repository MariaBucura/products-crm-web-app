import { Outlet } from 'react-router-dom'
import './Navbar.css'
import logo from '../../assets/images/logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser, faBox, faLocationDot, faBars } from '@fortawesome/free-solid-svg-icons'
import { useContext, useEffect, useState } from 'react'
import { UserContext } from '../../Contexts/UserContext'


export const Navbar = () => {

    const user = useContext(UserContext);

    const [windowSize, setWindowSize] = useState(window.innerWidth);

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        const resize = () => setWindowSize(window.innerWidth);

        window.addEventListener("resize", resize);

        return () => window.removeEventListener("resize", resize);

    })

    return (
        windowSize < 800 ?
            <div className='navbar'>
                <div className="navbar-top nav-mobile">
                    <div className="left-section">
                        <div className="drop-button" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                        <FontAwesomeIcon icon={faBars} />
                    </div>
                    <div className="nav-image-container">
                        <img src={logo} alt="logo-image" className="logo-image-form" />
                    </div>
                    </div>
                    
                </div>
                <div className='nav-columns nav-mobile-column'>
                    <div className="column-1">
                        <div className={`navbar-left column-mobile ${isSidebarOpen && 'sidebar-active'}`}>
                            <div className="nav-left-items">
                                <a href='/products' className="nav-left-icon nav-icon-mobile margin-top-20">
                                    <FontAwesomeIcon icon={faBox} /> Products
                                </a>
                                <a href='/locations' className="nav-left-icon nav-icon-mobile">
                                    <FontAwesomeIcon icon={faLocationDot} /> Locations
                                </a>
                                <a href='/account' className="nav-left-icon nav-icon-mobile">
                                    <FontAwesomeIcon icon={faUser} /> {user?.firstName} {user?.lastName}
                                </a>
                            </div>
                        </div>
                    </div>
                    <Outlet />
                </div>
            </div> :
            <div className='navbar'>
                <div className="navbar-top">
                    <div className="nav-image-container">
                        <img src={logo} alt="logo-image" className="logo-image-form margin-left-30" />
                    </div>
                    <div className="nav-user-area">
                        <FontAwesomeIcon className='nav-icon margin-right-10' icon={faUser} />
                        <div className="nav-user-info margin-right-20">{user?.firstName} {user?.lastName}</div>
                    </div>
                </div>
                <div className='nav-columns'>
                    <div className="column-1">
                        <div className="navbar-left">
                            <div className="nav-left-items">
                                <div className="nav-left-icon nav-left-item">
                                    <a href="/products"><FontAwesomeIcon icon={faBox} /></a>
                                </div>
                                <div className="nav-left-icon nav-left-item">
                                    <a href="/locations"><FontAwesomeIcon icon={faLocationDot} /></a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <Outlet />
                </div>
            </div>
    )
}