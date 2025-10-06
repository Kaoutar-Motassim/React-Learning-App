import React from 'react';
import { Link } from 'react-router-dom';
import './home.css';
import logo from '../assets/logo.png';


function Home() {
  return (
    <div className="home-container">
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

      {/* Section principale */}
      <main className="main-content">
        <h2>Lance-toi dans React dès aujourd’hui</h2>
        <p>
          Apprends React de manière simple et interactive. Explore nos cours et quiz pour progresser !
        </p>
        <div className="inline-cta">
         <span>Ce cours en libre accès vous intéresse ?</span>
         <Link to="/cours">
           <button className="start-button">Démarrer l'apprentissage</button>
         </Link>
         
         <Link to="/go">
           <button className="start-button">Go</button>
         </Link>
        </div>
      </main>

      <section className="overview-table-container">
  <section className="overview-section">
    <h2>Aperçu du Cours</h2>
    <p>
      Ce cours vous introduira aux concepts fondamentaux de React. Vous apprendrez à créer des interfaces utilisateurs interactives en utilisant des composants, à gérer l'état de l'application avec les hooks, et à organiser votre projet avec les outils modernes de développement.</p>
          <p>À la fin du cours, vous serez en mesure de créer des applications dynamiques et modernes avec React, et d'utiliser les meilleures pratiques de développement.</p>
       </section>

       <section className="table-of-contents-section">
          <h2>Table des Matières</h2>
          <ul>
            <li>Module 1: Introduction à React</li>
            <li>Module 2: Composants React</li>
            <li>+Module 3: Hooks et gestion de l'état</li>
            <li>Module 4: Quiz et évaluation</li>
          </ul>
        </section>
      </section>

      
      {/* Pied de page */}
      <footer className="footer">
        <p>&copy; 2025 MonSiteReact. Tous droits réservés.</p>
      </footer>
    </div>
  );
}

export default Home;

/* <label for="telephone">numéro de télephone :</label>
  <input type="telephone" id="telephone" name="telephone" required>*/