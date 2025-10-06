import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Cours from './pages/cours';
import Module1 from './composants/module1'; // Importer ton composant
import Intro from './composants/module1/intro'; // Importer le composant Intro
import Compo from './composants/module1/compo'; // Importer le composant Compo
import Style from './composants/module1/style'; // Importer le composant Style
import Module2 from './composants/module2';
import Donnee from './composants/module2/donnee';
import Event from './composants/module2/event';
import Module3 from './composants/module3';
import Routage from './composants/module3/routage';
import Actif from './composants/module3/actif';
import Module4 from './composants/module4';
import Go from './pages/go';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cours" element={<Cours />} />
      <Route path="/go" element={<Go />} />

      {/* La route principale pour Module1 */}
      <Route path="/module1" element={<Module1 />}>
        {/* Les routes internes du module1 */}
        <Route path="introduction" element={<Intro />} />
        <Route path="composants" element={<Compo />} />
        <Route path="stylisation" element={<Style />} />
      </Route>
      <Route path="/module2" element={<Module2 />}>
        {/* Les routes internes du module2 */}
        <Route path="donnee" element={<Donnee />} />
        <Route path="event" element={<Event />} />
      </Route>
      <Route path="/module3" element={<Module3 />}>
        <Route path="routage" element={<Routage />} />
        <Route path="actif" element={<Actif />} />
      </Route>
     {/* Module4 */}
      <Route path="/module4" element={<Module4 />} />
    </Routes>
  );
}

export default App;
