import { useState } from 'react';
import Logo from '../assets/images/TestLogo.svg';
import Home_icon from '../assets/images/home_FILL0_wght300_GRAD0_opsz24.svg';
import Users_icon from '../assets/images/group_FILL0_wght300_GRAD0_opsz24.svg';
import Calender_icon from '../assets/images/calendar_today_FILL0_wght300_GRAD0_opsz24.svg';
import Chat_icon from '../assets/images/chat_bubble_FILL0_wght300_GRAD0_opsz24.svg';
import CreditCard_icon from '../assets/images/credit_card_FILL0_wght300_GRAD0_opsz24.svg';
import Profile_image from '../assets/images/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc.png';
import Settings_icon from '../assets/images/settings_FILL0_wght300_GRAD0_opsz24.svg';
import Vertical_Elipsis_icon from '../assets/images/more_vert_FILL0_wght300_GRAD0_opsz24.svg';


const Nav = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="navbar dashboard_nav" aria-label="Primary navigation">
            <a className="navbar-brand" href="#">
                <img src={Logo} alt="Tech.Care" />
            </a>
            <button
                className="navbar-toggler"
                type="button"
                aria-controls="navbars"
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                onClick={() => setMenuOpen((open) => !open)}
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className={`navbar_menu${menuOpen ? ' is_open' : ''}`} id="navbars">
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <img src={Home_icon} className="icon" alt="" />
                        <a className="nav-link" href="#" onClick={() => setMenuOpen(false)}>Overview</a>
                    </li>
                    <li className="nav-item active">
                        <img src={Users_icon} className="icon" alt="" />
                        <a className="nav-link" aria-current="page" href="#" onClick={() => setMenuOpen(false)}>Patients</a>
                    </li>
                    <li className="nav-item">
                        <img src={Calender_icon} className="icon"
                            alt="" />
                        <a className="nav-link" href="#" onClick={() => setMenuOpen(false)}>Schedule</a>
                    </li>
                    <li className="nav-item">
                        <img src={Chat_icon} className="icon"
                            alt="" />
                        <a className="nav-link" href="#" onClick={() => setMenuOpen(false)}>Message</a>
                    </li>
                    <li className="nav-item">
                        <img src={CreditCard_icon} className="icon"
                            alt="" />
                        <a className="nav-link" href="#" onClick={() => setMenuOpen(false)}>Transactions</a>
                    </li>
                </ul>
            </div>
            <div className="user_profile">
                <span>
                    <img src={Profile_image} alt="" />
                </span>
                <div className="user_info">
                    <h5>Dr. Jose Simmons</h5>
                    <p>General Practitioner</p>
                </div>
                <div className="top_icons">
                    <img src={Settings_icon} alt="settings" />
                    <img src={Vertical_Elipsis_icon} className="icon_v"
                        alt="vertical_ellipsis" />
                </div>
            </div>
        </nav>
    )
}

export default Nav