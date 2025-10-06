import React from 'react';
import Quiz from './module4/quiz';  // Vérifie bien le chemin
import './module4.css';
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom'; // Assure-toi d'importer Link


const Module4 = () => {
  return (
    <div className="module4-content">
      <header className="module-header">
         <Link to="/"> {/* Le 'to' indique la page d'accueil */}
             <img src={logo} alt="Logo de ton site" className="logo" />
         </Link>         
         <h1 className="module-title">Bienvenue au Module 4 : Testez vos compétences React !</h1>
      </header>
      
      <p className="intro-text">Vous allez maintenant passer un quiz pour évaluer vos connaissances en React.<br></br> Prenez votre temps, réfléchissez bien à chaque question et validez vos réponses.<br></br>Bonne chance !</p>
      
      <Quiz /> {/* ✅ Le quiz s’affiche ici */}
    </div>
  );
};

export default Module4;
