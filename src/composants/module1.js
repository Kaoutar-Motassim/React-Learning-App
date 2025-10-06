import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './module1/sidebar';
import Intro from './module1/intro';
import Compo from './module1/compo';
import Style from './module1/style';
import './module1.css';  // Assurez-vous que le chemin est correct

const Module1 = () => {
  return (
    <div className="module1-container">
      <Sidebar /> {/* Sidebar restera toujours visible */}
      <div className="module1-content">
        <Routes>
          {/* Les routes pour chaque page de module */}
          <Route path="/" element={<Intro />} /> {/* Affiche Intro par défaut */}
          <Route path="introduction" element={<Intro />} />
          <Route path="composants" element={<Compo />} />
          <Route path="stylisation" element={<Style />} />
        </Routes>
      </div>
    </div>
  );
};

export default Module1;
