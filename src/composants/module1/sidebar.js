import React from 'react';
import { Link } from 'react-router-dom';
import '../module1.css'; // Assure-toi d'importer le bon fichier CSS

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Module 1</h2>
      <ul >
        <li>
          <Link to="/module1/introduction">Introduction au cours</Link>
        </li>
        <li>
          <Link to="/module1/composants">Les composants React et leur emplacement</Link>
        </li>
        <li>
          <Link to="/module1/stylisation">Utilisation des composants et stylisation</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
