import React from 'react';
import { Link } from 'react-router-dom';
import '../module1.css'; 

const Event = () => {
  return (
    <div className="intro-container">
      <h1 className="intro-title">Flux de données unidirectionnel dans React</h1>
      <div className="button-container">
                {/* Lien pour Home */}
                <Link to="/module2/donnee" className="btn-left">Précédent</Link>
                
                {/* Lien pour Suivant */}
                <Link to="/module3/routage" className="btn-right">Suivant</Link>
      </div>
      <p>Dans React, le flux de données est unidirectionnel, ce qui signifie que les données circulent d'un composant parent vers ses composants enfants. Ce principe garantit une meilleure gestion de l'état de l'application et une compréhension plus claire de son fonctionnement. Un enfant ne peut pas modifier directement ses propres <code>props</code>, mais peut les utiliser pour afficher des informations.</p>
      <h4 className="html-title">Exemple de composants parent et enfant</h4>
      <p>Prenons un exemple d'une application e-commerce. Le composant parent, <code>Promo</code>, affiche un message promotionnel, tandis qu'un sous-composant, <code>PromoHeading</code>, affiche l'en-tête de cette promotion.</p>
      <pre>
        <code>
            {`// Composant parent
function Promo() {
    return (
        <div>
            <PromoHeading />
        </div>
    );
}

// Composant enfant
function PromoHeading() {
    return (
        <h1>80% de réduction sur la vente !</h1>
    );
}

export default Promo;
`}
        </code>
      </pre>
      <p>Dans cet exemple, <code>Promo</code> est le parent qui passe des données (ici, un texte promotionnel) à <code>PromoHeading</code> via des <code>props</code>.</p>
      <h4 className="html-title">Problématique de la mise à jour</h4>
      <p>Si la promotion passe à 99 % et que vous devez mettre à jour ce texte dans plusieurs endroits, une mise à jour manuelle de chaque composant peut entraîner de la duplication de code et des incohérences. C'est ici qu'intervient le flux de données unidirectionnel.</p>
      <h4 className="html-title">Solution : Utiliser une source unique de vérité</h4>
      <p>Au lieu de modifier chaque composant manuellement, l'information sera stockée dans un seul endroit (le composant parent) et transmise aux autres composants via les <code>props</code>.</p>
      <pre>
        <code>
            {`// Composant parent
function Promo() {
    const promoData = {
        heading: "99% de réduction sur tous les articles !",
        callToAction: "Tout doit disparaître !"
    };

    return (
        <div>
            <PromoHeading heading={promoData.heading} callToAction={promoData.callToAction} />
        </div>
    );
}

// Composant enfant
function PromoHeading(props) {
    return (
        <div>
            <h1>{props.heading}</h1>
            <h2>{props.callToAction}</h2>
        </div>
    );
}
`}
        </code>
      </pre>
      <p>Dans cet exemple, <code>promoData</code> est un objet contenant les données de la promotion, et celles-ci sont passées au composant enfant <code>PromoHeading</code> via les <code>props</code>.</p>
      <h4 className="html-title">Explication du flux de données</h4>
      <ul>
        <li>Le composant parent (<code>Promo</code>) contient l'état des données (ici <code>promoData</code>).</li>
        <li>Ces données sont transmises au composant enfant (<code>PromoHeading</code>) via des <code>props</code>.</li>
        <li>Le composant enfant reçoit les <code>props</code> et les affiche sans pouvoir les modifier.</li>
        <li>Si le texte de la promotion change, il suffit de modifier <code>promoData</code> dans le parent, et toutes les mises à jour seront propagées automatiquement.</li>
      </ul>
      <h4 className="html-title">Avantages du flux unidirectionnel</h4>
      <ul>
        <li><strong>Lisibilité et gestion simplifiée</strong> : En centralisant les données, on évite la duplication du code et simplifie la maintenance.</li>
        <li><strong>Débogage facilité </strong>: Le parcours des données est plus facile à suivre.</li>
        <li><strong>Prévisibilité</strong> : Les composants ne modifient pas les <code>props</code> qu'ils reçoivent, réduisant ainsi les risques de comportements inattendus.</li>
      </ul>
      <h4 className="html-title">Flux de données et état</h4>
      <p>En React, l'état (ou <code>state</code>) est un autre concept lié aux données. Contrairement aux <code>props</code> (qui sont immuables et transmises par le parent), l'état appartient au composant lui-même et peut être modifié. Cela permet aux composants de réagir à des événements et de mettre à jour l'interface utilisateur en fonction de l'évolution des données.</p>
      <h5>Exemple avec useState</h5>
      <p>Voici un exemple simple où l'état est utilisé pour gérer un compteur dans un composant.</p>
      <pre>
        <code>
            {`import React, { useState } from 'react';

function App() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <p>Le compteur est à : {count}</p>
            <button onClick={() => setCount(count + 1)}>Augmenter</button>
        </div>
    );
}

export default App;
`}
        </code>
      </pre>
      <p>Ici, <code>count</code> est l'état local du composant, et <code>setCount</code> est la fonction permettant de mettre à jour cet état. Le composant se ré-rend chaque fois que l'état change.</p>
      <h4 className="html-title">Modes d'un réveil dans une application React</h4>
      <p>Dans une application de réveil, vous pourriez gérer différents modes, comme l'alarme activée, l'alarme désactivée, et le mode de mise en veille. Chaque mode affecte l'interface, et vous pouvez gérer cela à l'aide de l'état dans React.</p>
      <h4 className="html-title">Exemple de gestion d'état pour un réveil</h4>
      <pre>
        <code>
            {`import React, { useState } from 'react';

function Clock() {
    const [time, setTime] = useState(new Date());
    const [alarm, setAlarm] = useState(false);
    const [snooze, setSnooze] = useState(false);

    const toggleAlarm = () => setAlarm(!alarm);
    const snoozeAlarm = () => setSnooze(true);

    return (
        <div>
            <h1>{time.toLocaleTimeString()}</h1>
            <button onClick={toggleAlarm}>
                {alarm ? "Désactiver l'alarme" : "Activer l'alarme"}
            </button>
            <button onClick={snoozeAlarm}>Mise en veille</button>
            {snooze && <p>Vous avez mis l'alarme en veille pour 10 minutes.</p>}
        </div>
    );
}

export default Clock;
`}
        </code>
      </pre>
      <p>Ici, <code>alarm</code> et <code>source</code> sont des états gérés localement dans le composant <code>Clock</code>. Le bouton permet d'activer ou de désactiver l'alarme, et le bouton de mise en veille active une minuterie.</p>
      <h4 className="html-title">Déstructuration des props et de l'état</h4>
      <p>En React, vous pouvez déstructurer les <code>props</code> et l'état pour les rendre plus lisibles. Par exemple, l'état peut être déstructuré avec <code>useState</code> :</p>
      <pre>
        <code>
            {`const [alarm, setAlarm] = useState(false);
`}
        </code>
      </pre>
      <p>Cela permet de gérer l'état de manière simple et directe.</p>
      <h4 className="html-title">Propagation de l'état avec les accessoires</h4>
      <p>Si vous avez plusieurs composants imbriqués, vous pouvez transmettre l'état d'un composant parent à ses enfants via les <code>props</code>. Par exemple :</p>
      <pre>
        <code>
            {`function AlarmStatus({ alarmActive }) {
    return (
        <p>L'alarme est {alarmActive ? "active" : "désactivée"}</p>
    );
}

// Dans le composant parent Clock
<AlarmStatus alarmActive={alarm} />
`}
        </code>
      </pre>
      <p>Ici, l'état <code>alarm</code> est transmis du parent <code>Clock</code> à l'enfant <code>AlarmStatus</code>.</p>
      <h4 className="html-title">Gestion de l'état entre plusieurs composants avec Context</h4>
      <p>Si votre application devient plus complexe, vous pouvez utiliser l'API <code>Context</code> pour partager l'état globalement entre plusieurs composants, sans devoir passer les <code>props</code> à travers chaque niveau de l'arbre des composants. Cela permet de centraliser la gestion de l'état.</p>
      <h5>Exemple avec Context et useReducer</h5>
      <p>Imaginons une application de gestion de repas où l'état des repas est partagé entre plusieurs composants via un contexte :</p>
      <pre>
        <code>
            {`const MealsContext = React.createContext();

function MealsProvider({ children }) {
    const [meals, dispatch] = useReducer(mealsReducer, initialState);
    return (
        <MealsContext.Provider value={{ meals, dispatch }}>
            {children}
        </MealsContext.Provider>
    );
}
`}
        </code>
      </pre>
      <p>Ici, <code>MealsContext.Provider</code> fournit l'état des repas à tous les composants qui en ont besoin, et <code>useContext</code> permet d'y accéder facilement.</p>
      <div className="button-container">
                {/* Lien pour Home */}
                <Link to="/module2/donnee" className="btn-left">Précédent</Link>
                
                {/* Lien pour Suivant */}
                <Link to="/module3/routage" className="btn-right">Suivant</Link>
      </div>
    </div>
  );
};

export default Event;
