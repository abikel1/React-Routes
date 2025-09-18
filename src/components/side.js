import React from 'react'
import '../css/side.css';

const Side = () => {
    return (
        <aside className="sidebar">
            <h3>קטגוריות</h3>
            <ul>
                <li><a href="#">פוליטיקה</a></li>
                <li><a href="#">ביטחון</a></li>
                <li><a href="#">תרבות</a></li>
                <li><a href="#">בריאות</a></li>
                <li><a href="#">טכנולוגיה</a></li>
            </ul>

            <h3>חדשות חמות</h3>
            <ul>
                <li><a href="#">כותרת חמה 1</a></li>
                <li><a href="#">כותרת חמה 2</a></li>
                <li><a href="#">כותרת חמה 3</a></li>
            </ul>
        </aside>
    )
}

export default Side
