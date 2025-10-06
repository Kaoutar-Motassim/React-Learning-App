import React from 'react';
import { Link } from 'react-router-dom';
import '../module1.css'; // Assure-toi d'importer le bon fichier CSS

const Sidebar3 = () => {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Module 3</h2>
      <ul >
        <li>
          <Link to="/module3/routage">Routeur React</Link>
        </li>
        <li>
          <Link to="/module3/actif">Gérer les ressources dans React</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar3;
