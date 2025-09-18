import React from "react";
import Content from "../components/content"; // 👈 שימוש בקומפוננטה קיימת
import "../css/sport.css";

const Sport = () => {
  return (
    <div className="sport-page">
      <h1 className="sport-title">ספורט</h1>
      <div className="sport-list">
        <Content
          id="1"
          title="ניצחון גדול לקבוצה המקומית"
          description="המשחק הסתיים בתוצאה מפתיעה שהלהיבה את האוהדים."
          image="https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&h=400&fit=crop"
        />
        <Content
          id="2"
          title="אליפות העולם מתקרבת"
          description="הנבחרת מתכוננת לקראת הטורניר הגדול של השנה."
          image="https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=600&h=400&fit=crop"
        />
        <Content
          id="3"
          title="ראיון עם הכוכב החדש"
          description="השחקן הצעיר מספר על ההצלחה המהירה והציפיות לעתיד."
          image="https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&h=400&fit=crop"
        />
      </div>
    </div>
  );
};

export default Sport;
