import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar2 from './module2/sidebar2';
import Donnee from './module2/donnee';
import Event from './module2/event';
import './module1.css';  // Assurez-vous que le chemin est correct

const Module2 = () => {
  return (
    <div className="module1-container">
      <Sidebar2 /> {/* Sidebar restera toujours visible */}
      <div className="module1-content">
        <Routes>
          {/* Les routes pour chaque page de module */}
          <Route path="/" element={<Donnee />} /> {/* Affiche donnee par défaut */}
          <Route path="donnee" element={<Donnee />} />
          <Route path="event" element={<Event />} />
        </Routes>
      </div>
    </div>
    );
  };
  
  export default Module2;