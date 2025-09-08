import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import EducationProgram from './pages/EducationProgram';
import HealthcareProgram from './pages/HealthcareProgram';
import ChildWelfareProgram from './pages/ChildWelfareProgram';
import Footer from './components/Footer';
import WomenEmpowermentProgram from './pages/WomenEmpowermentProgram';
// import ChildEducationProgram from './pages/ChildEducationProgram';
import LegalAwarenessProgram from './pages/LegalAwarenessProgram';
import VocationalTrainingProgram from './pages/VocationalTrainingProgram';
import AboutPage from './pages/AboutPage';
import ImpactPage from './pages/ImpactPage';
import GetInvolved from './pages/GetInvolved';
import ContactPage from './pages/ContactPage';


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/education" element={<EducationProgram />} />
        <Route path="/healthcare" element={<HealthcareProgram />} />
        <Route path="/child-welfare" element={<ChildWelfareProgram />} />
        <Route path="/women-empowerment" element={<WomenEmpowermentProgram />} />
        {/* <Route path="/child-education" element={<ChildEducationProgram />} /> */}
        <Route path="/legal-awareness" element={<LegalAwarenessProgram />} />
        <Route path="/vocational-training" element={<VocationalTrainingProgram />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/get-involved" element={<GetInvolved />} />
        <Route path="/impact" element={<ImpactPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;