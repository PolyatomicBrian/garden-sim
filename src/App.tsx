import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import GardenCanvas from './components/GardenCanvas';
import PlantLibrary from './components/PlantLibrary';
import GardenSetup from './components/GardenSetup';
import { useGardenStore } from './store/gardenStore';

function App() {
  const currentGarden = useGardenStore(state => state.currentGarden);

  if (!currentGarden) {
    return <GardenSetup />;
  }

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/garden" element={<GardenCanvas />} />
          <Route path="/plants" element={<PlantLibrary />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;