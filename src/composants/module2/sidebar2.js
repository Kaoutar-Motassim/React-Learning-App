import React from 'react';
import { Link } from 'react-router-dom';
import '../module1.css'; // Assure-toi d'importer le bon fichier CSS

const Sidebar2 = () => {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Module 2</h2>
      <ul >
        <li>
          <Link to="/module2/donnee">Les événements dynamiques et leur gestion</Link>
        </li>
        <li>
          <Link to="/module2/event">Données et événements</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar2;
