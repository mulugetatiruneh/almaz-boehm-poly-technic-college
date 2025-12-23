
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import Departments from './pages/Departments';
import Admissions from './pages/Admissions';
import Library from './pages/Library';
import Gallery from './pages/Gallery';
import Notices from './pages/Notices';
import About from './pages/About';
import Contact from './pages/Contact';
import TechnologyWork from './pages/TechnologyWork';
import IndustrialExtension from './pages/IndustrialExtension';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/library" element={<Library />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/notices" element={<Notices />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/innovation" element={<TechnologyWork />} />
          <Route path="/extension" element={<IndustrialExtension />} />
        </Routes>
        <Chatbot />
      </Layout>
    </Router>
  );
};

export default App;
