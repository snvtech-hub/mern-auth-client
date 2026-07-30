import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import '../Header.css'
import { AppContent } from '../context/AppContext'

const Header = () => {
    const { userData } = useContext(AppContent);
    return (
        <div className="header">

            <img
                src={assets.header_img}
                alt=""
                className="header-img"
            />

            <h1 className="header-title">
                Hey {userData ? userData.name : 'Developer'}
                <img
                    src={assets.hand_wave}
                    alt=""
                    className="wave-icon"
                />
            </h1>

            <h2 className="header-subtitle">
                Welcome to our app
            </h2>

            <p className="header-description">
                Let's start with a quick product tour and we will have you up and
                running in no time!
            </p>

            <button className="get-started-btn">
                Get Started
            </button>

        </div>

    )
}

export default Header
