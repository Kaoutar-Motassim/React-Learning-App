import React from 'react';
import { Link } from 'react-router-dom';
import '../module1.css'; 
const Routage = () => {
    return (
        <div className="intro-container">
            <h1 className="intro-title">Routeur React</h1>
            <div className="button-container">
                {/* Lien pour Home */}
                <Link to="/module2/event" className="btn-left">Précédent</Link>
                
                {/* Lien pour Suivant */}
                <Link to="/module3/actif" className="btn-right">Suivant</Link>
            </div>
            <p className="intro-description">Créer une application React n'inclut pas le routage des pages. React Router est la solution la plus populaire pour gérer le routage dans une application React.</p>
            <h4 className="html-title">Ajouter React Router</h4>
            <p className="html-description">Pour ajouter React Router à votre application, exécutez la commande suivante dans le terminal à partir du répertoire racine de l'application :</p>
            <pre>
                <code>
                    {`npm i -D react-router-dom
`}
                </code>
            </pre>
            <p ><strong>Remarque</strong> : Ce tutoriel utilise React Router v6. Si vous effectuez une mise à niveau à partir de la version 5, vous devrez utiliser l'indicateur @latest :</p>
            <pre>
                <code>
                    {`npm i -D react-router-dom@latest
`}
                </code>
            </pre>
            <h4 className="html-title">Structure des Dossiers</h4>
            <p className="html-description">Pour créer une application avec plusieurs itinéraires de pages, nous allons commencer par la structure de fichiers. Dans le dossier src, créez un dossier nommé pages et ajoutez les fichiers suivants :</p>
            <p className='structure'>
  src\pages\:<br />
    &nbsp;&nbsp;&nbsp;- Layout.js<br />
    &nbsp;&nbsp;&nbsp;- Home.js<br />
    &nbsp;&nbsp;&nbsp;- Blogs.js<br />
    &nbsp;&nbsp;&nbsp;- Contact.js<br />
    &nbsp;&nbsp;&nbsp;- NoPage.js<br />
</p>
            <p className="html-description">Chaque fichier contiendra un composant React très basique.</p>
            <h4 className="html-title">Utilisation de Base</h4>
            <p className="html-description">Nous allons maintenant utiliser notre routeur dans le fichier index.js pour gérer la navigation vers différentes pages en fonction de l'URL.</p>
            <h5>index.js :</h5>
            <pre>
                <code>
                    {`import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Blogs from "./pages/Blogs";
import Contact from "./pages/Contact";
import NoPage from "./pages/NoPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NoPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
`}
                </code>
            </pre>
            <h4 className="html-title">Explication de l'Exemple</h4>
            <ol>
                <li><strong>Enveloppement avec</strong> <code>&lt;BrowserRouter&gt;</code> : Nous enveloppons notre contenu avec <code>&lt;BrowserRouter&gt;</code> pour activer le routage dans l'application.</li>
                <li><strong>Définition des routes avec</strong> <code>&lt;Routes&gt; </code>: Une application peut avoir plusieurs <code>&lt;Routes&gt;</code>. Ici, nous n'en utilisons qu'un seul.</li>
                <li><strong>Imbrication des</strong> <code>&lt;Route&gt;</code> : Les &lt;Route&gt; peuvent être imbriquées. Le premier<code> &lt;Route&gt;</code> possède un chemin d'accès / et restitue le composant <code>Layout</code>. Les autres routes héritent et s'ajoutent à cette route parente.</li>
                <li><strong>Route par défaut</strong> : La route <code>index</code> correspond à la page d'accueil et est la route par défaut.</li>
                <li><strong>Page d'erreur 404</strong> : Le chemin <code>path="*"</code> sert de fourre-tout pour toutes les URL non définies, affichant une page d'erreur 404.</li>
            </ol>
            <h4 className="html-title">Pages / Composants</h4>
            <p className="html-description">Le composant Layout contient les éléments &lt;Outlet&gt; et &lt;Link&gt;. Le &lt;Outlet&gt; permet de rendre l'itinéraire actuel sélectionné, tandis que &lt;Link&gt; permet de définir l'URL et de suivre l'historique de navigation.</p>
            <p className="html-description">Chaque fois que nous créons un lien vers un chemin interne, nous utiliserons &lt;Link&gt; à la place de la balise <pre><code>{`<a href="">`}</code></pre>. </p>
            <p className='ex'>Layout.js</p>
            <pre><code>{`import { Outlet, Link } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/blogs">Blogs</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
      <Outlet />
    </>
  );
};

export default Layout;
`}</code></pre>
         <p className='ex'>Home.js</p>
<pre><code>{`const Home = () => {
  return <h1>Home</h1>;
};

export default Home;
`}</code></pre>
          <p className='ex'>Blogs.js</p>
          <pre><code>{`const Blogs = () => {
  return <h1>Blog Articles</h1>;
};

export default Blogs;
`}</code></pre>
            <p className='ex'>Contact.js</p>
            <pre><code>{`const Contact = () => {
  return <h1>Contact Me</h1>;
};

export default Contact;
`}</code></pre>*
            <p className='ex'>NoPage.js</p>
            <pre><code>{`const NoPage = () => {
  return <h1>404 - Page Not Found</h1>;
};

export default NoPage;
`}</code></pre>
<div className="button-container">
                {/* Lien pour Home */}
                <Link to="/module2/event" className="btn-left">Précédent</Link>
                
                {/* Lien pour Suivant */}
                <Link to="/module3/actif" className="btn-right">Suivant</Link>
            </div>
        </div>
    );
};

export default Routage;