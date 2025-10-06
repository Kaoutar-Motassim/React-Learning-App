import React from 'react';
import { Link } from 'react-router-dom';
import '../module1.css';
const Donnee = () => {
  return (
    <div className="intro-container">
        <h1 className="intro-title">Introduction aux Événements en JavaScript et React</h1>
        <div className="button-container">
                {/* Lien pour Home */}
                <Link to="/module1/stylisation" className="btn-left">Précédent</Link>
                
                {/* Lien pour Suivant */}
                <Link to="/module2/event" className="btn-right">Suivant</Link>
        </div>
        <h4 className="html-title">Qu’est-ce qu’un événement en JavaScript ?</h4>
        <p className="js-modules-description">Un événement est une interaction de l'utilisateur avec une page web (clic, mouvement de souris, appui sur une touche, chargement de la page, etc.). <br></br>JavaScript écoute ces événements en arrière-plan grâce à des écouteurs d’événements et déclenche une action spécifique lorsque l’événement a lieu.</p>
        <h4 className="html-title">Exemples d'événements :</h4>
        <ul>
            <li>Clic sur un bouton</li>
            <li>Mouvement de souris</li>
            <li>Touche de clavier appuyée</li>
            <li>Chargement de la page</li>
        </ul>
        <h4 className="html-title">Comment écouter un événement en JavaScript ?</h4>
        <h5 >Méthode HTML directe (pas recommandée dans de grands projets)</h5>
        <pre>
            <code>
                {`<button onclick="alert('Clique détecté')">Clique-moi</button>
`}
            </code>
        </pre>
        <h5>Méthode JavaScript moderne (recommandée) :</h5>
        <pre>
            <code>
                {`const btn = document.querySelector('button');
btn.addEventListener('click', () => {
  alert('Clique détecté');
});
`}
            </code>
        </pre>
        <p>🔵 Résumé : En JavaScript, on utilise souvent addEventListener.</p>
        <h4 className="html-title">Que veut dire "déclencher" un événement ?</h4>
        <p>Déclencher un événement signifie que l'utilisateur effectue une action qui active l’événement.</p>
        <h5>Exemples :</h5>
        <ul>
            <li>Clic ➔ événement click déclenché</li>
            <li>Déplacement de souris ➔ événement mousemove déclenché</li>
        </ul>
        <h4 className="html-title">Exemple concret : Ajouter au panier</h4>
        <p>Contexte : Un site e-commerce avec un bouton "Ajouter au panier".</p>
        <h4 className="html-title">HTML :</h4>
        <pre>
            <code>
                {`<button id="ajouter">Ajouter au panier</button>
<span id="compteur">0</span>
`}
            </code>
        </pre>
        <h4 className="html-title">JavaScript :</h4>
        <pre>
            <code>
                {`let compteur = 0;
const bouton = document.getElementById('ajouter');
const affichage = document.getElementById('compteur');

bouton.addEventListener('click', () => {
  compteur++;
  affichage.textContent = compteur;
});
`}
            </code>
        </pre>
        <p>➔ Résultat : Chaque clic sur le bouton augmente le nombre d’articles affichés.</p>
        <h1 className="intro-title">Les Événements en React</h1>
        <h4 className="html-title">Différence JavaScript vs React</h4>
        <ul>
            <li>En HTML/JS classique : onclick</li>
            <li>En React (JSX) : onClick (CamelCase)</li>
            <p><strong>CamelCase :</strong> Première lettre en minuscule, et chaque nouveau mot commence par une majuscule.</p>
        </ul>
        <h4 className="html-title">Exemple basique en React</h4>
        <pre>
            <code>
                {`function MonBouton() {
  const handleClick = () => {
    console.log('Bouton cliqué!');
  };

  return (
    <button onClick={handleClick}>
      Clique-moi
    </button>
  );
}

export default MonBouton;
`}
            </code>
        </pre>
        <h5>Explication :</h5>
        <ul>
        <li>onClick=<code>handleClick</code> ➔ écoute le clic.</li>        <li><code>&lt;handleClick&gt;</code> ➔ fonction exécutée lors du clic.</li>
        </ul>
        <h4 className="html-title">Types d’événements dans React</h4>
        <table className="styled-table">
  <thead>
    <tr>
      <th>Groupe</th>
      <th>Événements (exemples)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Souris</td>
      <td>onClick, onDoubleClick, onMouseEnter</td>
    </tr>
    <tr>
      <td>Clavier</td>
      <td>onKeyDown, onKeyPress, onKeyUp</td>
    </tr>
    <tr>
      <td>Formulaire</td>
      <td>onChange, onSubmit, onFocus</td>
    </tr>
    <tr>
      <td>Presse-papiers</td>
      <td>onCopy, onPaste, onCut</td>
    </tr>
    <tr>
      <td>Système</td>
      <td>onLoad, onError, onScroll</td>
    </tr>
  </tbody>
</table>
        <h4 className="html-title">Exemple : événement clavier</h4>
        <pre>
  <code>
    {`function Clavier() {
  const handleKeyDown = (event) => {
    console.log(\`Touche appuyée : \${event.key}\`);
  };

  return <input onKeyDown={handleKeyDown} />;
}
`}
  </code>
</pre>

        <p>➔ Tapez une touche ➔ elle s'affiche dans la console.</p>
        <h4 className="html-title">Gestion des erreurs dans les événements</h4>
        <h5>En JavaScript :</h5>
        <pre>
            <code>
                {`try {
  (5).toUpperCase();
} catch (e) {
  console.log("Oups, erreur : ", e.message);
}
`}
            </code>
        </pre>
        <p>➔ On essaye de transformer un nombre en majuscule, ce qui est une erreur.</p>
        <h5>En React :</h5>
        <pre>
            <code>
                {`function NumBillboard(props) {
  return (
    <h1>{prop.num}</h1> {/* Erreur : prop au lieu de props */}
  );
}
`}
            </code>
        </pre>
        <p>➔ Erreur : ReferenceError: prop is not definedb<br></br>
        ➔ Correction : props.num</p>
        <h1 className="intro-title">Exemple complet : Créer un bouton interactif en React</h1>
        <h4 className="html-title">Créer Btn.js</h4>
        <pre>
            <code>
                {`function Btn() {
  const ClickHandler = () => {
    console.log('Clique détecté !');
  };

  return (
    <button onClick={ClickHandler}>
      Cliquez sur moi
    </button>
  );
}

export default Btn;
`}
            </code>
        </pre>
        <h4 className="html-title">Utiliser Btn dans App.js</h4>
        <pre>
            <code>
                {`import Btn from './Btn';

function App() {
  return (
    <div>
      <Btn />
    </div>
  );
}

export default App;
`}
            </code>
        </pre>
        <p>➔ Résultat : Un message s'affiche dans la console au clic.</p>
        <h1 className="intro-title">Gérer l'État et les Événements en React : ModeToggler (Changer un Thème)</h1>
        <h4 className="html-title">Créer le Composant ModeToggler</h4>
        <h5>Créer un fichier :</h5>
        <pre>
            <code>
                {`src/ModeToggler.jsx
`}
            </code>
        </pre>
        <p>Contenu initial :</p>
        <pre>
            <code>
                {`export default function ModeToggler() {
  return (
    <div>
      {/* Le JSX sera ajouté ici bientôt */}
    </div>
  );
}
`}
            </code>
        </pre>
        <h4 className="html-title">Afficher le Composant dans l’Application</h4>
        <h5>Dans App.jsx :</h5>
        <pre>
            <code>
                {`import ModeToggler from './ModeToggler';

function App() {
  return (
    <div>
      <ModeToggler />
    </div>
  );
}

export default App;
`}
            </code>
        </pre>
        <h4 className="html-title">Ajouter l’État et l’Affichage Conditionnel</h4>
        <pre>
            <code>
                {`import { useState } from 'react';

export default function ModeToggler() {
  const [darkMode, setDarkMode] = useState(true);

  const darkModeText = <h1>Le mode sombre est activé</h1>;
  const lightModeText = <h1>Le mode lumière est activé</h1>;

  return (
    <div>
      {darkMode ? darkModeText : lightModeText}
    </div>
  );
}
`}
            </code>
        </pre>
        <h4 className="html-title">Ajouter un Bouton pour Changer de Mode</h4>
        <pre>
            <code>
                {`import { useState } from 'react';

export default function ModeToggler() {
  const [darkMode, setDarkMode] = useState(true);

  const darkModeText = <h1>Le mode sombre est activé</h1>;
  const lightModeText = <h1>Le mode lumière est activé</h1>;

  function handleClick() {
    setDarkMode(!darkMode);
    if (darkMode) {
      console.log('Le mode sombre est activé');
    } else {
      console.log('Le mode lumière est activé');
    }
  }

  return (
    <div>
      {darkMode ? darkModeText : lightModeText}
      <button onClick={handleClick}>
        Cliquez-moi
      </button>
    </div>
  );
}
`}
            </code>
        </pre>
        <p>➔ À chaque clic, l’état darkMode change et le message affiché aussi.</p>
        <h5>Résultat</h5>
        <ul>
            <li>Texte : "Le mode sombre est activé" ou "Le mode lumière est activé"</li>
            <li>Console : Message affiché selon le mode.</li>
        </ul>
        <h4 className="html-title">Pourquoi utiliser useState ?</h4>
        <p>En React, pour que l’interface utilisateur (UI) se mette automatiquement à jour, il faut utiliser useState.<br></br>
        Sinon, la page ne réagirait pas au changement de données.</p>
        <h4 className="html-title">Résumé Final</h4>
        <table class="styled-table">
            <thead>
            <tr>
                <th>Concept</th>
                <th>Explication</th>
            </tr>
            </thead>
            <tbody>
            <tr>
                <td>Événements</td>
                <td>Interaction utilisateur (clic, clavier…)</td>
            </tr>
            <tr>
                <td>Gestion en JavaScript</td>
                <td>addEventListener</td>
            </tr>
            <tr>
                <td>Gestion en React</td>
                <td>Attributs JSX (comme onClick)</td>
            </tr>
            <tr>
                <td>État (useState)</td>
                <td>Permet de stocker et changer des données dynamiques</td>
            </tr>
            <tr>
                <td>Mise à jour UI</td>
                <td>Automatique après changement d’état</td>
            </tr>
            </tbody>
        </table>
        <div className="button-container">
                {/* Lien pour Home */}
                <Link to="/module1/stylisation" className="btn-left">Précédent</Link>
                
                {/* Lien pour Suivant */}
                <Link to="/module2/event" className="btn-right">Suivant</Link>
        </div>
    </div>
  );
};

export default Donnee;
