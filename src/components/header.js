import React from 'react';
import '../css/header.css';
import {Link} from "react-router-dom";
const Header = () => {
    return (
        <nav className="site-header">
            <ul>
                <li><Link to="/">בית</Link></li>
                <li><Link to="/news">חדשות</Link></li>
                <li><Link to="/sport">ספורט</Link></li>
                <li><Link to="/economy">כלכלה</Link></li>
                <li><Link to="/opinions">דעות</Link></li>
                <li><Link to="/game">משחק</Link></li>
            </ul>
        </nav>
    );
};

export default Header;
