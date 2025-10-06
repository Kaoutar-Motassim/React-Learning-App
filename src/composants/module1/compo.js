import React from 'react';
import { Link } from 'react-router-dom';

const Compo = () => {
  return (
    <div className="intro-container">
      <section>
        <h1 className="intro-title">Qu’est-ce qu’une SPA (Single Page Application) ?</h1>
        <div className="button-container">
          {/* Lien pour Home */}
          <Link to="/module1/introduction" className="btn-left">Précédent</Link>

          {/* Lien pour Suivant */}
          <Link to="/module1/stylisation" className="btn-right">Suivant</Link>
        </div>
        <p className="intro-description">
          Une SPA est une application web qui ne recharge pas la page entière à chaque interaction utilisateur.
          Seul le contenu nécessaire est mis à jour dynamiquement sans recharger l’en-tête, le pied de page, le menu, etc.
        </p>
        <p className="prerequisites-title"><strong>Avantages</strong> :</p>
        <ul>
          <li>Navigation fluide</li>
          <li>Moins de chargements</li>
          <li>Meilleure performance utilisateur</li>
        </ul>

        <h4 className="html-title">Pourquoi utiliser React pour créer une SPA ?</h4>
        <ul>
          <li>React est une bibliothèque JavaScript développée par Meta (Facebook).</li>
          <li>Elle est populaire car elle permet de créer des interfaces utilisateurs dynamiques et réactives de manière efficace.</li>
          <li>Beaucoup de sites populaires <strong>(comme Facebook ou Instagram)</strong> l’utilisent.</li>
        </ul>
      </section>

      <section>
        <h4 className="html-title">Composants en React</h4>
        <p>
          Les composants sont l'un des concepts fondamentaux de React. Ce sont des blocs de code réutilisables qui représentent une partie de l'interface utilisateur (UI).
          Par exemple, un composant peut être un bouton, une barre de navigation ou une carte de produit. Ces composants peuvent être insérés dans d'autres composants pour former une page complète.
          L'idée est de découper l'interface en petites parties autonomes et réutilisables.
        </p>
        <ul>
          <li>Exemple : 
            <p>Une page de paiement d'un site e-commerce pourrait être composée de plusieurs composants comme l'en-tête, la section de paiement, et la barre latérale.</p>
          </li>
        </ul>
        <h4 className="html-title">L’architecture basée sur les composants</h4>
        <p>Une application React est entièrement construite avec des composants. Cela permet une modularité, une réutilisabilité et une organisation du code propre.</p>
        <p>Exemple d’une page de paiement :</p>
        <ul>
          <li>Composant Header (logo + navigation)</li>
          <li>Composant Paiement (formulaire)</li>
          <li>Composant RésuméCommande (barre latérale)</li>
        </ul>
        <h4 className="html-title">Le DOM virtuel (Virtual DOM)</h4>
        <p>
          React utilise ce qu'on appelle le DOM virtuel. Le DOM (Document Object Model) est la structure qui représente l'HTML dans le navigateur.
          Cependant, manipuler directement le DOM peut être lent et inefficace. React crée une copie en mémoire de cette structure, qu’il modifie d'abord avant de la réappliquer au DOM réel.
          Cela rend les mises à jour plus rapides et moins coûteuses en termes de performance.
        </p>
        <h4 className="html-title">Composants fonctionnels et JSX</h4>
        <p>
          En React, il existe deux types de composants : les composants fonctionnels et les composants de classe.
          Les composants fonctionnels sont plus simples et sont préférés dans les versions modernes de React, car ils fonctionnent comme des fonctions JavaScript classiques.
        </p>
        <p>
          JSX (JavaScript XML) permet d'écrire du HTML directement dans du JavaScript. Cela facilite la création d'interfaces dynamiques en combinant HTML et JavaScript dans un même fichier,
          et en permettant l'intégration de variables et de fonctions JavaScript.
        </p>

        <h4 className="html-title">Création d'un composant</h4>
        <p>Voici comment vous pouvez créer un simple composant fonctionnel en React :</p>

        <ol>
          <li>Créer un fichier pour votre composant, par exemple <code>Heading.js</code>.</li>
          <li>Écrire une fonction qui retourne du code JSX représentant l'interface que vous souhaitez afficher (par exemple, un texte dans un titre <code>&lt;h1&gt;</code>).</li>
          <li>Exemple : 
            <pre>
              <code>
                {`function Heading() {
                  const title = "Bienvenue sur mon site";
                  return <h1>{title}</h1>;
                }`}
              </code>
            </pre>
          </li>
          <li>Exporter le composant avec <code>export default Heading</code> pour pouvoir l'utiliser dans d'autres fichiers.</li>
          <li>Utiliser le composant dans votre application en l'important dans un autre fichier, comme <code>App.js</code>.</li>
        </ol>

        <h4 className="html-title">Importation et utilisation de composants</h4>
        <p>Dans React, vous devez importer un composant avant de pouvoir l'utiliser dans un autre composant. Cela se fait avec la commande import :</p>
        <p><code>import Heading from './Heading'; // importer le composant Heading</code></p>
        <p>Ensuite, vous pouvez utiliser ce composant comme s'il s'agissait d'un élément HTML, mais avec une syntaxe JSX :</p>

        <pre>
          <code>
            {`function App() {
                return (
                    <div>
                        <Heading />
                    </div>
                );
            }`}
          </code>
        </pre>

        <h4 className="html-title">Transpilation</h4>
        <p>
          Lorsque vous écrivez du JSX, le code est transpilé (c'est-à-dire converti) en code JavaScript standard que le navigateur peut comprendre.
          Ce processus est effectué par des outils comme Babel. Cela permet d'écrire du JSX (qui ressemble à du HTML) mais qui sera converti en JavaScript pour être exécuté correctement dans un environnement Web.
        </p>

        <h4 className="html-title">Transposition de JSX</h4>
        <p>Qu'est-ce que la transposition (ou transpilation) ?</p>
        <ul>
          <li><strong>Le problème :</strong> Un navigateur ne peut pas comprendre directement la syntaxe JSX utilisée dans React. JSX est un préprocesseur JavaScript qui permet d'écrire des composants React en utilisant une syntaxe qui ressemble à du HTML, mais les navigateurs ne peuvent pas l'exécuter nativement.</li>
          <li><strong>Solution :</strong> Un transpileur, comme Babel, prend le code JSX et le transforme en code JavaScript pur que les navigateurs peuvent exécuter. Babel permet de convertir le JSX (qui ressemble à du HTML) en appel à React.createElement() (qui est du JavaScript classique que le navigateur peut comprendre).</li>
        </ul>

        <h4 className="html-title">Exemple de transformation JSX</h4>
        <p>Prenons un exemple de code JSX simple dans un composant React :</p>
        <pre>
          <code>
            {`function Heading(props) {
              return <h1>{props.title}</h1>;
            }`}
          </code>
        </pre>

        <p>Ce code JSX est très lisible, mais il ne peut pas être directement compris par un navigateur. Voici ce que Babel en ferait lorsqu'il transpile ce code :</p>
        <pre>
          <code>
            {`function Heading(props) {
              return React.createElement("h1", null, props.title);
            }`}
          </code>
        </pre>
        <p>
    Ici, la méthode <code>React.createElement()</code> est utilisée pour créer un élément DOM <code>&lt;h1&gt;</code> avec le contenu dynamique fourni par <code>props.titre</code>.
</p>
        <ul>
          <li>Premier argument : le type d'élément HTML (h1).</li>
          <li>Deuxième argument : les attributs de l'élément (ici null, car il n'y en a pas).</li>
          <li>Troisième argument : le contenu de l'élément (props.title).</li>
        </ul>

        <h4 className="html-title">Utilisation de Babel</h4>
        <p>Tu peux utiliser Babel dans un repl en ligne pour tester la transpilation de JSX. Par exemple, en mettant le code JSX suivant dans Babel :</p>
        <pre>
          <code>
            {`<Heading title="This is the heading text!"></Heading>`}
          </code>
        </pre>
        <p>Babel le transpilera en :</p>
        <pre>
          <code>
            {`React.createElement(Heading, { title: "This is the heading text!" });`}
          </code>
        </pre>

        <h4 className="html-title">Structure des Dossiers dans une Application React</h4>
        <p className="prerequisites-title"><strong>Dossiers par défaut</strong></p>
        <p>Lorsque tu crées une application React avec npx create-react-app, une structure de dossiers est automatiquement générée. Voici les principaux dossiers et fichiers que tu y trouveras :</p>
        <ul>
          <li>node_modules : Ce dossier contient toutes les dépendances installées de l'application (modules externes).</li>
          <li>public : Contient des fichiers statiques comme index.html, les images, le favicon, etc. C'est aussi dans ce fichier HTML que le code React sera injecté.
            <ul>
              <li>index.html : Le point d'entrée où l'application React sera injectée dans le DOM. Par défaut, il y a une <div id="root"></div> où React insère les composants.</li>
            </ul>
          </li>
          <li>src : Contient tout le code source de l'application React.
            <ul>
              <li>index.js : Le fichier d'entrée principal de l'application. C'est ici que tu rends le composant App dans le DOM.</li>
              <li>App.js : Le composant principal de ton application. C'est souvent ici que commence la logique de l'application.</li>
              <li>App.css : Les styles associés à App.js.</li>
              <li>index.css : Les styles globaux pour l'application.</li>
            </ul>
          </li>
        </ul>
        <h4 className="html-title">Personnalisation de la structure des dossiers</h4>
        <p>Tu n'es pas obligé de suivre cette structure par défaut, mais il est conseillé d'organiser les fichiers en fonction de l'architecture du projet pour faciliter la gestion du code à long terme.</p>
        <h4 className="html-title">Deux principales approches pour organiser le code :</h4>
        <ol>
            <li>Regrouper par fonctionnalités :
                <ul>
                    <li>Organiser les fichiers en fonction des différentes fonctionnalités de ton application.</li>
                    <li>Exemple :</li>
                    <p className='structure'>
  src/<br />
  components/<br />
    &nbsp;&nbsp;&nbsp;Header.js<br />
    &nbsp;&nbsp;&nbsp;Footer.js<br />
  pages/<br />
    &nbsp;&nbsp;&nbsp;HomePage.js<br />
    &nbsp;&nbsp;&nbsp;AboutPage.js<br />
  services/<br />
    &nbsp;&nbsp;&nbsp;apiService.js<br />
</p>
                    <li>Cette méthode est idéale pour les projets où plusieurs fonctionnalités sont combinées dans un même fichier.</li>
                </ul>
            </li>
            <li>Regrouper par type de fichier :</li>
            <p>Organiser le code en fonction du type de fichier, comme dans la structure par défaut, où tu as un dossier pour les composants, un autre pour les services, etc.</p>
            <ul>
            <li>Exemple :</li>
            <p className='structure'>  src/<br />
  components/<br />
    &nbsp;&nbsp;&nbsp;Header.js<br />
    &nbsp;&nbsp;&nbsp;Footer.js<br />
    styles/<br />
    &nbsp;&nbsp;&nbsp;App.css<br />
    &nbsp;&nbsp;&nbsp;index.css<br />
    utils/<br />
    &nbsp;&nbsp;&nbsp;helpers.js<br /></p>
    </ul>
        </ol>
        <h4 className="html-title">Exemple de Code</h4>
        <p>Voici un exemple concret d'une application React avec un composant de base :</p>
        <pre>
            <code>
                {`import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Bienvenue dans React!</h1>
    </div>
  );
}

export default App;
`}
            </code>
        </pre>
        <ul>
            <li>App.js : C'est le composant principal de l'application.</li>
            <li>App.css : Le fichier de styles pour le composant App.</li>
        </ul>
        <p>Dans ce projet de base, la structure des dossiers serait simple, mais pour des projets plus complexes, tu organiserais probablement ton code en plusieurs dossiers fonctionnels ou par types de fichiers, comme mentionné précédemment.</p>
      </section>
      <div className="button-container">
          {/* Lien pour Home */}
          <Link to="/module1/introduction" className="btn-left">Précédent</Link>

          {/* Lien pour Suivant */}
          <Link to="/module1/stylisation" className="btn-right">Suivant</Link>
        </div>
        
    </div>
  );
};

export default Compo;
