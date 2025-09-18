import React from 'react'
import "../css/opinions.css"

const Opinions = () => {
    const opinions = [
        {
            id: 1,
            title: "המצב הכלכלי – לאן?",
            author: "מאת יעל כהן",
            text: "העליות האחרונות בשוק ההון מראות על מגמה חיובית, אך עדיין קיימת אי־ודאות רבה לגבי העתיד הכלכלי."
        },
        {
            id: 2,
            title: "חשיבות הספורט בחיי היומיום",
            author: "מאת דוד לוי",
            text: "הספורט אינו רק תחרות – הוא דרך חיים שמחזקת את הגוף והנפש ותורמת לחברה בריאה יותר."
        },
        {
            id: 3,
            title: "חופש הביטוי בעידן הדיגיטלי",
            author: "מאת שרית אלקיים",
            text: "המדיה החברתית פתחה דלתות חדשות לשיח ציבורי, אך היא גם מביאה איתה אתגרים של פייק ניוז ושיח אלים."
        }
    ];

    return (
        <div className="opinions-page">
            <h1 className="opinions-title">דעות</h1>
            <div className="opinions-list">
                {opinions.map((op) => (
                    <div key={op.id} className="opinion-card">
                        <h2>{op.title}</h2>
                        <h4 className="opinion-author">{op.author}</h4>
                        <p>{op.text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Opinions
