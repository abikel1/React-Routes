import React from "react";
import Content from "../components/content";

const News = () => {
  return (
    <div className="articles">
      <h1>חדשות</h1>
      <Content
        id="1"
        title="כותרת חדשותית ראשונה"
        description="תיאור קצר של הכתבה הראשונה כדי למשוך את הקורא."
        image="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&h=400&fit=crop"
      />
      <Content
        id="2"
        title="כותרת חדשותית שנייה"
        description="תקציר חדשותי נוסף שמסביר על האירוע."
        image="https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=600&h=400&fit=crop"
      />
      <Content
        id="3"
        title="כותרת חדשותית שלישית"
        description="עוד ידיעה חמה עם תיאור בסיסי לקוראים."
        image="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&h=400&fit=crop"
      />
    </div>
  );
};

export default News;
