import React from 'react';
import { Link } from 'react-router-dom';
import './cours.css';
import logo from '../assets/logo.png';  // Assurez-vous que le chemin du logo est correct

function ModuleButton({ to }) {
  return (
    <Link to={to}>
      <button className="module-btn">Lancer le cours</button>
    </Link>
  );
}

function Cours() {
  return (
    <div className="cours-container">
      {/* En-tête */}
     <header className="header">
        <img src={logo} alt="Logo Reacto" className="site-logo" />
        <form className="search-form" >
          <input
            type="text"
            placeholder="Rechercher..."
            className="search-input"
          />
          <button type="submit" className="search-btn">🔍</button>
        </form>
        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/cours">Cours</Link>
          <Link to="/module4">Quiz final</Link>
        </nav>
      </header>

      {/* Introduction */}
      <section className="introduction">
        <h2>Bienvenue dans le cours de React</h2>
        <p>
          Dans ce cours, vous allez apprendre les bases de React et les concepts avancés du framework. 
          Chaque module est conçu pour vous guider étape par étape, avec des exemples pratiques et des tests.
        </p>
      </section>

      {/* Section des Cours - Bases de React */}
      <section className="course-section">
  <div className="module-container">
    <h2>Bases de React</h2>
    <div className="module">
      <h3>Module 1 : Composants React</h3>
      <ModuleButton to="/module1" />
    </div>
    <div className="module">
      <h3>Module 2 : Données et état</h3>
      <ModuleButton to="/module2" />
    </div>
    <div className="module">
      <h3>Module 3 : Navigation, mise à jour et actifs dans React.js</h3>
      <ModuleButton to="/module3" />
    </div>
    <div className="module">
      <h3>Module 4 : Quiz final</h3>
      <ModuleButton to="/module4" />
    </div>
  </div>

  <div className="module-container">
    <h2>React Avancé</h2>
    <div className="module">
      <h3>Module 1 : Composants</h3>
      <ModuleButton to="/module5" />
    </div>
    <div className="module">
      <h3>Module 2 : Crochets React et crochets personnalisés (hooks)</h3>
      <ModuleButton to="/module6" />
    </div>
    <div className="module">
      <h3>Module 3 : JSX & Tests</h3>
      <ModuleButton to="/module7" />
    </div>
    <div className="module">
      <h3>Module 4 : Quiz final</h3>
      <ModuleButton to="/module8" />
    </div>
  </div>
</section>
    </div>
  );
}

export default Cours;
