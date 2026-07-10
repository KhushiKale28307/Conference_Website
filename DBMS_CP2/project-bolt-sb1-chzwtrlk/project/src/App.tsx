import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';
import Home from './pages/Home';
import Speakers from './pages/Speakers';
import Schedule from "./pages/Schedule";
import CallForPapers from "./pages/CallForPapers";
import SubmitPaper from './pages/SubmitPaper';
import Tickets from './pages/Tickets';
import Contact from './pages/Contact';
import ThankYou from './pages/ThankYou';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/speakers" element={<Speakers />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/call-for-papers" element={<CallForPapers />} />
          <Route path="/submit-paper" element={<SubmitPaper />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
