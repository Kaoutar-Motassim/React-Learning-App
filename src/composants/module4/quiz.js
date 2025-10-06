import React, { useState } from 'react';
import '../module4.css'

function Quiz() {
  const questions = [ /* quesions est un tableau d'objets */
    {
      question: "Quel est le rôle principal du DOM virtuel dans React ?",
      options: [
        "Créer une copie exacte du HTML dans le fichier CSS",
        "Permettre à JavaScript d’interagir directement avec les fichiers HTML",
        "Améliorer la performance en réduisant les manipulations directes du DOM réel",
        "Permettre d'utiliser JSX sans transpilation"
      ],
      answer: "Améliorer la performance en réduisant les manipulations directes du DOM réel"
    },
    {
      question: "Quelle est la différence principale entre une exportation par défaut et une exportation nommée en JavaScript ?",
      options: [
        "L’exportation par défaut permet d’exporter plusieurs éléments d’un module",
        "L’exportation nommée n’utilise pas le mot-clé export",
        "L’exportation par défaut ne nécessite pas d’accolades lors de l’importation",
        "L’exportation nommée est uniquement utilisée avec CSS"
      ],
      answer: "L’exportation par défaut ne nécessite pas d’accolades lors de l’importation"
    },
    {
      question: "Lequel de ces fichiers contient le point d’entrée de l’application React générée par create-react-app ?",
      options: [
        "App.js",
        "index.html dans le dossier public",
        "Heading.js",
        "node_modules/index.js"
      ],
      answer: "index.html dans le dossier public"
    },
    {
      question: "Quel est l’avantage principal d’une SPA (Single Page Application) ?",
      options: [
        "Elle utilise uniquement du HTML sans JavaScript",
        "Elle permet d’exécuter le code plus lentement pour éviter les bugs",
        "Elle recharge toute la page à chaque interaction",
        "Elle offre une navigation fluide sans recharger toute la page"
      ],
      answer: "Elle offre une navigation fluide sans recharger toute la page"
    },
    {
      question: "Que fait le transpileur Babel dans le contexte de React ?",
      options: [
        "Il télécharge les fichiers CSS",
        "Il transforme JSX en JavaScript compréhensible par le navigateur",
        "Il crée automatiquement des composants React",
        "Il compile le CSS en HTML"
      ],
      answer: "Il transforme JSX en JavaScript compréhensible par le navigateur"
    },
    {
      question: 'Quel code JSX est équivalent à React.createElement("h1", null, "Bonjour") ?',
      options: [
        'h1("Bonjour")',
        '<h1 props="Bonjour" />',
        '<h1>Bonjour</h1>',
        '<h1 value="Bonjour" />'
      ],
      answer: '<h1>Bonjour</h1>'
    },
    {
      question: "Quelle est la meilleure description d’un composant fonctionnel en React ?",
      options: [
        "Une classe JavaScript avec une méthode render",
        "Une fonction JavaScript qui retourne du JSX",
        "Une fonction CSS qui gère l’interface",
        "Une fonction qui modifie directement le DOM"
      ],
      answer: "Une fonction JavaScript qui retourne du JSX"
    },
    {
      question: "Quelle commande est utilisée pour créer une nouvelle application React ?",
      options: [
        "npm react-create",
        "npm start react",
        "npx create-react-app nom_du_projet",
        "npm install react-app"
      ],
      answer: "npx create-react-app nom_du_projet"
    },
    {
      question: "Quelle syntaxe permet d’importer une exportation nommée addTwo depuis un fichier math.js ?",
      options: [
        'import addTwo from "math.js"',
        'import { addTwo } from "./math.js"',
        'require("addTwo")',
        'import all from "math.js"'
      ],
      answer: 'import { addTwo } from "./math.js"'
    },
    {
      question: "Que contient généralement le dossier node_modules dans une application React ?",
      options: [
        "Les images et fichiers HTML",
        "Les composants personnalisés",
        "Les dépendances et modules installés via npm",
        "Le fichier principal de configuration React"
      ],
      answer: "Les dépendances et modules installés via npm"
    },
    {
      question: "Qu’est-ce qu’un événement en JavaScript ?",
      options: [
        'Une fonction spéciale qui s’exécute automatiquement',
        'Une interaction de l’utilisateur avec la page web (clic, clavier, etc.)',
        'Une erreur dans le code JavaScript',
        'Un style CSS dynamique'
      ],
      answer: 'Une interaction de l’utilisateur avec la page web (clic, clavier, etc.)'
    },
    {
      question: "Quelle est la méthode recommandée pour écouter un événement click en JavaScript ?",
      options: [
        "<button onClick=\"alert('cliqué')\">",
        "onclick = \"alert('cliqué')\"",
        "addEventListener('click', callback)",
        "listenClick(callback)"
      ],
      answer: "addEventListener('click', callback)"
    },
    {
      question: "Quelle est la bonne syntaxe pour écouter un événement clic dans React (JSX) ?",
      options: [
        "onclick={handleClick}",
        "onClick=\"handleClick\"",
        "onClick={handleClick}",
        "addEventListener('click', handleClick)"
      ],
      answer: "onClick={handleClick}"
    },
    {
      question: "Laquelle des affirmations suivantes est vraie concernant les props et le state en React ?",
      options: [
        "Les props peuvent être modifiés directement dans le composant enfant.",
        "Le state est transmis depuis le parent au composant enfant.",
        "Les props sont immuables, tandis que le state peut être modifié par le composant.",
        "Le state ne peut pas être utilisé avec des événements."
      ],
      answer: "Les props sont immuables, tandis que le state peut être modifié par le composant."
    },
    {
      question: "Pourquoi utilise-t-on le hook useState en React ?",
      options: [
        "Pour envoyer des données au serveur",
        "Pour créer des composants dynamiques sans JavaScript",
        "Pour gérer l'état d'un composant et déclencher une mise à jour de l'interface",
        "Pour styliser les composants avec CSS"
      ],
      answer: "Pour gérer l'état d'un composant et déclencher une mise à jour de l'interface"
    },
    {
      question: "Quelle est la commande correcte pour installer React Router dans une application React ?",
      options: [
        "npm install react-router",
        "npm i react-router-dom",
        "npm install react-router-dom",
        "npm i -g react-router-dom"
      ],
      answer: "npm install react-router-dom"
    },
    {
      question: "Dans le fichier index.js, que fait le composant <BrowserRouter> ?",
      options: [
        "Il permet de définir les pages à afficher dans l'application.",
        "Il permet d'activer le routage dans l'application.",
        "Il affiche le contenu des pages par défaut.",
        "Il permet de styliser les pages de l'application."
      ],
      answer: "Il permet d'activer le routage dans l'application."
    },
    {
      question: "Quel est le rôle du composant <Outlet> dans Layout.js ?",
      options: [
        "Il permet de charger le style CSS pour les pages.",
        "Il rend le contenu de la route actuelle.",
        "Il permet de naviguer entre les pages.",
        "Il gère les erreurs 404."
      ],
      answer: "Il rend le contenu de la route actuelle."
    },
    {
      question: "Comment gérez-vous les pages non définies dans React Router ?",
      options: [
        "En utilisant une route avec le chemin '*' pour afficher une page d'erreur 404.",
        "En affichant un message d'erreur dans index.js.",
        "En redirigeant vers la page d'accueil.",
        "En affichant un message d'erreur dans NoPage.js."
      ],
      answer: "En utilisant une route avec le chemin '*' pour afficher une page d'erreur 404."
    },
    {
      question: "Pourquoi est-il préférable d'utiliser <Link> au lieu de <a href=''> dans une application React ?",
      options: [
        "<Link> charge plus rapidement les pages.",
        "<Link> permet de naviguer sans recharger la page.",
        "<Link> est plus compatible avec les navigateurs modernes.",
        "<Link> permet de gérer les erreurs 404."
      ],
      answer: "<Link> permet de naviguer sans recharger la page."
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (selectedOption) => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };
  

  return (
    <div className="quiz-container"> {/* Application de la classe CSS */}
      <h1>Quiz React</h1>
      {showScore ? (
        <div>
          <h2>Ton score : {score} / {questions.length}</h2>
        </div>
      ) : (
        <div>
          <h3>{questions[currentQuestion].question}</h3>
          <div>
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                style={{ margin: "5px", padding: "10px" }}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Quiz;
