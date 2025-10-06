import React from 'react'
import { Link } from 'react-router-dom';
import '../module1.css'; 
const Actif = () => {
    return (
        <div className="intro-container">
            <h1 className="intro-title">Utiliser des ressources (assets) dans React</h1>
            <div className="button-container">
                {/* Lien pour Home */}
                <Link to="/module3/routage" className="btn-left">Précédent</Link>
                            
                {/* Lien pour Suivant */}
                <Link to="/module4" className="btn-right">Suivant</Link>
            </div>
            <p className="intro-description">Dans une vraie application, on utilise bien plus que du texte pour enrichir l'expérience utilisateur :
on ajoute souvent des images, des sons, des vidéos, ou des polices spéciales.

Dans cette leçon, tu vas découvrir ce que sont les assets et comment les utiliser dans React.</p>
            <h4 className="html-title">Que sont les "assets" en React ?</h4>
            <h5>Définition :</h5>
            <p className="intro-description">Un asset est tout fichier dont ton application a besoin pour fonctionner correctement.</p>
            <h5>Exemples :</h5>
            <ul>
                <li>Images (.jpg, .png)</li>
                <li>Vidéos (.mp4)</li>
                <li>Sons (.mp3)</li>
                <li>Feuilles de style (.css)</li>
                <li>Polices (.ttf)</li>
            </ul>
            <h5>Important :</h5>
            <p className="intro-description">Sans ces fichiers, ton application pourrait afficher :</p>
            <ul>
                <li>des images manquantes,</li>
                <li>une mauvaise police,</li>
                <li>voire casser totalement l'affichage.</li>
            </ul>
            <h4 className="html-title">Où ranger les assets ?</h4>
            <p>Il existe deux méthodes principales :</p>
            <table className="styled-table">
                <thead>
                    <tr>
                        <th>Emplacement</th>
                        <th>Utilisation</th>
                    </tr>
                    <tr>
                        <td>src/assets/</td>
                        <td>public/</td>
                    </tr>
                    <tr>
                        <td>Pour les fichiers utilisés directement dans des composants React (ex : photo d’un produit).</td>
                        <td>Pour les fichiers statiques utilisés sans passer par la compilation (ex : favicon.ico, manifest.json).</td>
                    </tr>
                </thead>
            </table>
            <h4 className="html-title">Comment utiliser une image dans un composant React ?</h4>
            <h5>Exemple de structure :</h5>
            <p className="structure">
  src/<br />
  &nbsp;&nbsp;&nbsp;├── assets/<br />
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└── cat.jpg<br />
  &nbsp;&nbsp;&nbsp;└── components/<br />
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└── CatCard.js<br />
</p>
            <h4 className="html-title">Méthode avec import (recommandée)</h4>
            <pre>
                <code>
                    {`import cat from '../assets/cat.jpg';

function CatCard() {
  return (
    <div>
      <h2>Voici un adorable chat !</h2>
      <img src={cat} alt="Chat à adopter" />
    </div>
  );
}
`}
                </code>
            </pre>
            <h4 className="html-title">Méthode avec require (moins recommandée)</h4>
            <pre>
                <code>
                    {`function CatCard() {
  return (
    <div>
      <h2>Voici un adorable chat !</h2>
      <img src={require('../assets/cat.jpg')} alt="Chat à adopter" />
    </div>
  );
}
`}
                </code>
            </pre>
            <p><code>require</code> charge l'image dynamiquement lorsque le composant est utilisé.</p>
            <h1 className="intro-title">Bundler les assets avec Webpack</h1>
            <p>En React, tous tes fichiers (JS, CSS, images...) sont regroupés avant d'être envoyés au navigateur grâce à Webpack.</p>
            <h4 className="html-title">Webpack, c'est quoi ?</h4>
            <h5>Définition :</h5>
            <p>Webpack est un module bundler.<br></br>
                Il prend tous tes fichiers et les assemble intelligemment.</p>
                <h5>Fichiers regroupés par Webpack </h5>
                <ul>
                    <li>JavaScript (index.js)</li>
                    <li>CSS (index.css)</li>
                    <li>Images (logo.svg, cat.jpg)</li>
                    <li>etc.</li>
                </ul>
                <h4 className="html-title">Pourquoi utiliser Webpack ?</h4>
                <p>Dans un fichier React typique :</p>
                <pre>
                    <code>{`import React from 'react';
import '@atlaskit/css-reset';
import styled from 'styled-components';
import './index.css';
import Nav from './components/Nav';
import data from './data';
`}</code>
                </pre>
                <p>Tu imports de nombreux éléments (styles, composants, données...).
                    Sans Webpack, tu devrais gérer manuellement l’ordre de chargement : très compliqué !</p>
                <p>Webpack construit automatiquement un graphe de dépendances et s'occupe de tout.</p>
                <h4 className="html-title">Que fait aussi Webpack ?</h4>
                <ul>
                    <li>Transpile ton code moderne (ES6/ES7) en ES5 pour compatibilité navigateur.</li>
                    <li>Optimise ton site pour des temps de chargement plus rapides.</li>
                    <li>Transforme des fichiers SCSS en CSS classique.</li>
                    <li>Crée des fichiers .map pour faciliter le débogage.</li>
                </ul>
                <h4 className="html-title">Webpack a deux modes</h4>
                <table className="styled-table">
                    <thead>
                        <tr>
                            <th>Mode</th>
                            <th>Objectif</th>
                        </tr>
                        <tr>
                            <td>Développement</td>
                            <td>Rechargement rapide pour le travail local</td>
                        </tr>
                        <tr>
                            <td>Production</td>
                            <td>Optimisation maximale pour la mise en ligne</td>
                        </tr>
                    </thead>
                </table>
                <div className="button-container">
                {/* Lien pour Home */}
                <Link to="/module3/routage" className="btn-left">Précédent</Link>
                            
                {/* Lien pour Suivant */}
                <Link to="/module4" className="btn-right">Suivant</Link>
            </div>
        </div>
    );
};
export default Actif;