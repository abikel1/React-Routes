import React from 'react';
import '../css/content.css';

const Content = ({ id, title, description, image }) => {
  return (
    <div key={id} className="article-card">
      <img src={image} alt={title} />
      <div className="article-info">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default Content;
