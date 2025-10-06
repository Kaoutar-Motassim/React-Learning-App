import React from 'react';
import { Link } from 'react-router-dom';

const Style = () => {
  return (
    <div className="intro-container">
      <h1 className="intro-title">Utilisation des composants et stylisation</h1>
      <div className="button-container">
          {/* Lien pour Home */}
          <Link to="/module1/composants" className="btn-left">Précédent</Link>

          {/* Lien pour Suivant */}
          <Link to="/module2/donnee" className="btn-right">Suivant</Link>
        </div>
        <h4 className="html-title">Composants fonctionnels en React</h4>
        <p>En React, un composant fonctionnel est simplement une fonction JavaScript qui retourne du JSX.</p>
        <p>Le JSX ressemble beaucoup au HTML, mais ce n'est pas du HTML : c’est en fait du JavaScript déguisé.</p>
        <p>Un composant peut être utilisé plusieurs fois (réutilisable) et devenir dynamique en recevant des données.</p>
        <h4 className="html-title">Que sont les props ?</h4>
        <p>Les props (abréviation de "properties" = propriétés) permettent de transmettre des données d'un composant parent vers un composant enfant.</p>
        <p>Elles fonctionnent comme des arguments que l'on passe à une fonction JavaScript classique.</p>
        <ul>
            <li>Exemple simple :</li>
            <pre>
            <code>
                {`function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Utilisation
<Welcome name="Kaoutar" />

                `}
            </code>
            </pre>
            <p>Ici, <code>props.name</code> vaut <code>"Kaoutar"</code>, donc React affichera :</p>
            <pre>
                <code>
                    {`<h1>Hello, Kaoutar!</h1>

                     `}
                </code>
            </pre>
        </ul>
        <h4 className="html-title">Comment utiliser les props ?</h4>
        <p className="prerequisites-title"><strong>Côté parent : </strong>On passe des attributs au composant, exactement comme on le fait avec des balises HTML.</p>
        <pre>
            <code>
                {`<App title="Bienvenue sur mon site" />

                `}
            </code>
        </pre>
        <p className="prerequisites-title"><strong>Côté enfant :</strong>Le composant reçoit un objet props automatiquement en argument de la fonction.</p>
        <pre>
            <code>
                {`function App(props) {
  return <h1>{props.title}</h1>;
}
                `}
            </code>
        </pre>
        <p>Pour accéder aux données, on utilise la notation par point <code>(props.title).</code></p>
        <h4 className="html-title">Données que props peut contenir</h4>
        <p>Les props peuvent transporter :</p>
        <ul>
            <li>des chaînes de caractères <code>("Salut")</code></li>
            <li>des nombres <code>(12)</code></li>
            <li>des tableaux <code>([1, 2, 3])</code></li>
            <li>des objets <code>{JSON.stringify({ nom: "Kaoutar" })}</code></li>
            <li>des fonctions</li>
            <li>du JSX lui-même !</li>
            <p>➔ Les props sont donc très flexibles.</p>
        </ul>
        <h4 className="html-title">Flux de données en React</h4>
        <p>En React, les données circulent dans un seul sens :</p>
        <p><strong>Parent ➔ Enfant.</strong></p>
        <p>Un composant enfant ne peut pas modifier directement les données qu’il reçoit via les props.</p>
        <p>Les props sont en lecture seule : un composant ne peut pas changer ses propres props.</p>
        <h4 className="html-title">Composants parents et enfants</h4>
        <ul>
            <li>Le parent est le composant qui transmet les données.</li>
            <li>L’enfant est le composant qui reçoit les données.</li>
            <p>Exemple :</p>
            <pre>
                <code>
                {`function Parent() {
  return <Child message="Je viens du parent !" />;
}

function Child(props) {
  return <p>{props.message}</p>;
}

                `}
                </code>
            </pre>
            <p>Ici, Parent passe la valeur "Je viens du parent !" à Child.</p>
        </ul>
        <h4 className="html-title">Pure Functions (Fonctions pures)</h4>
        <p>Une fonction pure donne toujours le même résultat pour les mêmes entrées.<br></br>
        En React, les composants doivent être purs :</p>
        <ul>
            <li>Ils ne modifient jamais leurs props.</li>
            <li>Ils affichent ou calculent uniquement à partir des props reçues.</li>
        </ul>
        <h4 className="html-title">className="html-title"</h4>
        <p>Le JSX n'est pas compris directement par les navigateurs.<br></br>
         Il est converti (ou "transpilé") en appels JavaScript avec React.createElement().<br></br>
         Exemple de JSX écrit :</p>
         <pre>
            <code>
                {`function App() {
  return <h1>Hello there</h1>;
}

                `}
            </code>
         </pre>
         <p>Après transpilation, cela devient :</p>
         <pre>
            <code>
                {`function App() {
  return React.createElement("h1", null, "Hello there");
}

                `}
            </code>
         </pre>
         <h4 className="html-title">Structure imbriquée</h4>
         <p>Quand un composant JSX contient plusieurs éléments imbriqués, la transpilation suit la même logique.</p>
         <p><strong>JSX :</strong></p>
         <pre>
            <code>
                {`function App() {
  return (
    <div>
      <h1>Hello there</h1>
    </div>
  );
}
`}
            </code>
         </pre>
         <p><strong>Transpilation JavaScript :</strong></p>
         <pre>
            <code>
                {`function App() {
  return React.createElement(
    "div",
    null,
    React.createElement("h1", null, "Hello there")
  );
}
`}
            </code>
         </pre>
         <p>Note : le 3ᵉ argument de <code>React.createElement</code> peut être un autre <code>React.createElement</code>, ce qui permet d’imbriquer.</p>
         <h4 className="html-title">Props dans React.createElement</h4>
         <p>Si on ajoute une propriété :</p>
         <pre>
            <code>
                {`<h1 style={{ color: "red" }}>Hello</h1>
`}
            </code>
         </pre>
         <p>Se transpile :</p>
         <pre>
            <code>
                {`React.createElement("h1", { style: { color: "red" } }, "Hello")
`}
            </code>
         </pre>
         <p>➔ Le 2e argument n’est plus null, c'est l'objet props <code>{JSON.stringify({ style: { color: "red" } })}</code>.</p>
         <h4 className="html-title">Exemple pratique : Transmettre des props entre composants</h4>
         <p>Dans une application, imaginons trois composants enfants : Header, Main, et Sidebar, tous rendus à partir du composant App (qui est leur parent).<br></br>
         Le composant App transmet des props à ses enfants :</p>
         <pre>
            <code>
                {`<Header name="ANNA" color="violet" />
<Main greet="Howdy" />
<Sidebar greet="Hi" />
`}
            </code>
         </pre>
         <p>Dans chaque composant enfant :</p>
         <ul>
            <li>On récupère l'objet props.</li>
            <li>On accède aux propriétés passées (props.name, props.color, etc.) pour les afficher ou les utiliser.</li>
            <p>Exemple pour Header :</p>
            <pre>
                <code>
                    {`function Header(props) {
  return (
    <header>
      <h1>{props.name}</h1>
      <p style={{ color: props.color }}>Bienvenue !</p>
    </header>
  );
}
`}
                </code>
            </pre>
            <p>N'oubliez pas d'entourer les expressions JavaScript avec {} dans le JSX !</p>
         </ul>
         <h4 className="html-title">props.children : une fonctionnalité spéciale</h4>
         <p>Chaque composant React possède une propriété spéciale appelée props.children.
             Elle permet d'insérer du contenu personnalisable entre les balises d'un composant sans définir à l'avance ce contenu.<br></br>
             Exemple d'analogie :<br></br>
             Imaginez un sac. Que vous y mettiez des pommes ou des poires, le sac reste le même. Il ne "sait" pas à l'avance ce qu'il va contenir. De la même manière, un composant peut recevoir et afficher des enfants sans savoir ce qu'ils sont à l'avance.<br></br>
             Exemple de code :</p>
         <pre>
            <code>
                {`function Wrapper(props) {
  return <div className="wrapper">{props.children}</div>;
}
`}
            </code>
         </pre>
         <p>Utilisation :</p>
         <pre>
            <code>
                {`<Wrapper>
  <h1>Contenu à l'intérieur du Wrapper</h1>
  <p>Un autre élément</p>
</Wrapper>
`}
            </code>
         </pre>
         <h4 className="html-title">Introduction à la Stylisation en JSX</h4>
         <p>JSX (JavaScript XML) est très puissant car il permet de combiner du JavaScript, du HTML et du CSS dans une seule structure. Quand on développe en React, il existe plusieurs façons de styliser nos composants.</p>
         <h4 className="html-title">Utilisation d'un fichier CSS externe</h4>
         <p>
  La manière la plus simple de styliser est d'utiliser un fichier CSS externe que l'on lie dans le fichier index.html via la balise <code>&lt;link&gt;</code>.
  Ensuite, on applique les classes CSS dans nos composants React en utilisant l'attribut className.<br />
  Exemple :
</p>
         <pre>
            <code>
                {`function Promo(props) {
  return (
    <div className="promo-section">
      <div>
        <h1>{props.heading}</h1>
      </div>
      <div>
        <h2>{props.promoSubHeading}</h2>
      </div>
    </div>
  );
}
`}
            </code>
         </pre>
         <p>CSS associé :</p>
         <pre>
            <code>
                {`.promo-section {
  font-weight: bold;
  line-height: 20px;
}
`}
            </code>
         </pre>
         <p><strong>Remarque : En JSX, on utilise <code>className</code> au lieu de <code>class</code> (comme en HTML).</strong> : En JSX, on utilise className au lieu de class (comme en HTML).</p>
         <div className="button-container">
          {/* Lien pour Home */}
          <Link to="/module1/composants" className="btn-left">Précédent</Link>

          {/* Lien pour Suivant */}
          <Link to="/module2/donnee" className="btn-right">Suivant</Link>
        </div>
    </div>
  );
};

export default Style;
