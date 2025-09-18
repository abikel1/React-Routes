import React from 'react'
import Content from "../components/content";
import "../css/economy.css"
const Economy = () => {
    return (
        <div className="economy-page">
            <h1 className="economy-title">כלכלה</h1>
            <div className="economy-list">
                <Content
                    id="1"
                    title="שוק המניות זינק היום"
                    description="הבורסה ננעלה בעליות חדות בעקבות הודעת הבנק המרכזי."
                    image="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=600&h=400&fit=crop"
                />
                <Content
                    id="2"
                    title="עלייה במחירי הדיור"
                    description="דו״ח חדש מראה עלייה חדה במחירי הדירות בשנה האחרונה."
                    image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop"
                />
                <Content
                    id="3"
                    title="חדש בעולם ההייטק"
                    description="חברת סטארטאפ מקומית גייסה 200 מיליון דולר בסבב השקעות."
                    image="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop"
                />
            </div>
        </div>
    )
}

export default Economy
