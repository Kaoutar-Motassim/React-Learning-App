import React from 'react';
import { Link } from 'react-router-dom';
import '../module1.css';

const Intro = () => {
  return (
    <div className="intro-container">
      <div>
      <h1 className="intro-title">Présentation de React</h1>
      
      <div className="button-container">
        {/* Lien pour Home */}
        <Link to="/" className="btn-left">Home</Link>
        
        {/* Lien pour Suivant */}
        <Link to="/module1/composants" className="btn-right">Suivant</Link>
      </div>
    </div>
      <p className="intro-description">
        Vous êtes-vous déjà demandé comment les applications Web modernes sont créées ? Dans ce cours, vous découvrirez les bases de React, une bibliothèque JavaScript populaire. Vous apprendrez à créer des interfaces dynamiques et interactives à l'aide de composants, à gérer l'état et à styliser vos applications. Prêt à vous lancer ? C’est parti !
      </p>
      <p className="prerequisites-title"><strong>Conditions préalables</strong></p>
      <p className="prerequisites-description">
        Pour suivre ce cours, vous devez comprendre les bases du HTML, du CSS et du JavaScript. En outre, il est toujours utile d'avoir une attitude positive !
      </p>
      <p className="pre-course-description">
        Avant d'apprendre React, il est essentiel de maîtriser certains principes fondamentaux du HTML, du CSS et du JavaScript, car React est basé sur ces technologies. Voici un résumé des connaissances de base à avoir avant de se lancer :
      </p>

      <h4 className="html-title">HTML</h4>
      <p className="html-description"><strong>Structure d’une page web :</strong> HTML permet de décrire la structure d'une page à l'aide d'éléments HTML avec leurs balises d’ouverture et de fermeture.</p>
      <p className="html-description"><strong>Modèle DOM (Document Object Model) :</strong> Le DOM permet à JavaScript d’interagir avec les éléments HTML d'une page et de les mettre à jour.</p>
      <p className="html-description"><strong>Éléments à connaître :</strong></p>
      <ul className="html-list">
        <li>Mise en page et style : <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code>, <code>&lt;body&gt;</code>, <code>&lt;div&gt;</code></li>
        <li>Formatage du texte : <code>&lt;h1&gt;…&lt;h6&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;ul&gt;&lt;li&gt;</code>, <code>&lt;b&gt;&lt;i&gt;</code></li>
        <li>Images et liens : <code>&lt;img src=""&gt;</code>, <code>&lt;a href=""&gt;</code></li>
        <li>Liens et métadonnées : <code>&lt;link&gt;</code>, <code>&lt;title&gt;</code>, <code>&lt;meta&gt;</code></li>
        <li>Sémantique : <code>&lt;header&gt;</code>, etc.</li>
      </ul>

      <h4 className="css-title">CSS</h4>
      <p className="css-description"><strong>CSS :</strong> CSS permet de styliser le HTML, notamment pour définir les polices, couleurs, positions, et l’organisation des éléments avec Flexbox.</p>
      <p className="css-description">Vous devez être à l'aise avec les concepts suivants :</p>
      <ul className="css-list">
        <li>Sélecteurs CSS.</li>
        <li>Disposition avec Flexbox.</li>
        <li>Gestion des couleurs, arrière-plan, marges, etc.</li>
      </ul>

      <h4 className="js-title">JavaScript</h4>
      <p className="js-description"><strong>React est écrit en JavaScript ES6 :</strong> Vous devez avoir une bonne compréhension des principes fondamentaux de JavaScript avant de commencer.</p>
      <p className="js-description">Concepts à connaître :</p>
      <ul className="js-list">
        <li>Types de données : variables, tableaux, objets.</li>
        <li>Structures de contrôle : conditionnelles (if), boucles (for, while).</li>
        <li>Fonctions : utiliser <code>let</code>, <code>const</code>, <code>var</code> et des fonctions fléchées (<code>=&gt;</code>).</li>
        <li>Méthodes utiles : <code>map()</code>, <code>forEach()</code>, <code>Promises</code>, et la déstructuration des tableaux et objets.</li>
      </ul>

      <h4 className="npm-title">Gestionnaire de paquets (npm)</h4>
      <p className="npm-description"><strong>npm :</strong> React nécessite l'installation de différents paquets JavaScript. npm (Node Package Manager) est utilisé pour gérer ces paquets et leurs dépendances.</p>
      <p className="npm-description">Vous devrez savoir installer des modules, démarrer des projets et mettre à jour npm.</p>
      
      <h4 className="js-modules-title">Modules JavaScript</h4>
      <p className="js-modules-description">En JavaScript, un module est un fichier qui permet d'organiser le code de manière plus modulaire, facilitant sa gestion et sa réutilisation dans différentes parties de l'application. Les modules permettent de diviser le code en fichiers plus petits et de les importer/exporter pour améliorer la structure des applications.</p>

      <h4 className="export-title">Exportation de modules</h4>
      <p className="export-description">Il existe deux principales méthodes pour exporter des éléments depuis un module JavaScript :</p>
      <h5 className="default-export-title">Exportation par défaut :</h5>
      <p className="default-export-description">Chaque module peut avoir une seule exportation par défaut. Cela se fait en ajoutant export default avant la déclaration d'une fonction ou d'une variable.</p>
      <ul className="export-examples">
        <li>Exemple 1 :</li>
        <p>
          export default function <code>addTwo(a, b) &#123; ... &#125;</code>
        </p>
        <li>Exemple 2 :</li>
        <p><pre><code>
          function addTwo(a, b) &#123;...&#125;<br />
          export default addTwo;
          </code></pre>
        </p>
      </ul>

      <h4 className="named-export-title">Exportations nommées :</h4>
      <p className="named-export-description">Permet d'exporter plusieurs éléments depuis un module. Contrairement à l'exportation par défaut, vous pouvez exporter autant d'éléments que vous le souhaitez dans un fichier.</p>
      <ul className="named-export-examples">
        <li>Exemple 1 :</li>
        <p>
            <pre>
                <code>
          export function addTwo(a, b) &#123;...&#125;<br />
          export function addThree(a, b, c) &#123;...&#125;
          </code>
          </pre>
        </p>
        <li>Exemple 2 :</li>
        <p><pre>
          function <code>addTwo(a, b) &#123; ... &#125;</code><br />
          function <code>addThree(a, b, c) &#123; ... &#125;</code><br />
          <code>export &#123; addTwo, addThree &#125;;</code>
          </pre>
        </p>
      </ul>
      <h3 className="import-modules-title">Importation de modules</h3>
      <p className="import-modules-description">L'importation d'un module dépend de la façon dont il a été exporté. Il existe deux types principaux d'importation :</p>
      <ul className="import-list">
        <li>Importation d'un module exporté par défaut :</li>
        <p>On importe un module avec le nom sous lequel il est défini, sans utiliser d'accolades.</p>
        <ul className="import-example">
            <li>Exemple :</li>
            <p>import addTwo from "./addTwo";</p>
        </ul>
        <li>Importation d'une exportation nommée :</li>
        <p>Si un module contient des exportations nommées, on doit les importer avec des accolades.</p>
        <ul className="import-example">
            <li>Exemple :</li><pre>
            <p><code>import &#123; addTwo &#125; from "./addTwo";</code></p></pre>
        </ul>
      </ul>
      <div className="button-container">
        {/* Lien pour Home */}
        <Link to="/" className="btn-left">Home</Link>
        
        {/* Lien pour Suivant */}
        <Link to="/module1/composants" className="btn-right">Suivant</Link>
      </div>
    </div>
  );
};

export default Intro;
