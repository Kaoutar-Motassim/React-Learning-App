import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar3 from './module3/sidebar3';
import Routage from './module3/routage';
import Actif from './module3/actif';
import './module1.css';  // Assurez-vous que le chemin est correct

const Module3 = () => {
  return (
    <div className="module1-container">
      <Sidebar3 /> {/* Sidebar restera toujours visible */}
      <div className="module1-content">
        <Routes>
          {/* Les routes pour chaque page de module */}
          <Route path="/" element={<Routage />} /> {/* Affiche donnee par défaut */}
          <Route path="routage" element={<Routage />} />
          <Route path="actif" element={<Actif />} />
        </Routes>
      </div>
    </div>
    );
  };
  
  export default Module3;