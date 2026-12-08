// import logo from './logo.svg';
// import './App.css';
// import Footer from './components/Footer';
// import Header from './components/Header';
// import ClientsPage from './components/ClientsPage';
// import Overview from './components/Overview';
// import CompletedProjects from './components/CompletedProjects';
// import Contact from './components/Contact';
// import Equipment from './components/Equipment';
// import Mission from './components/Mission';
// import OngoingProjects from './components/OngoingProjects';
// import Services from './components/Services';
// import Vision from './components/Vision';
// import WorkForcePage from './components/WorkForcePage';

// function App() {
//   return (
//     <div className="App">
//       <Header/>
//         <Overview/>
//         <Mission/>
//         <Vision/>
//         <Services/>
//         <Equipment/>
//         <WorkForcePage/>        
//         <CompletedProjects/>
//         <OngoingProjects/>
//         <ClientsPage/>
//         <Contact/>
//       <Footer/>
      
//     </div>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from './components/Footer';

import Overview from "./components/Overview.js";
import Mission from "./components/Mission";
import Vision from "./components/Vision";
import Services from "./components/Services.js";
import Equipment from "./components/Equipment";
import WorkForcePage from "./components/WorkForcePage";
import CompletedProjects from "./components/CompletedProjects";
import OngoingProjects from "./components/OngoingProjects";
import ClientsPage from "./components/ClientsPage";
import Contact from "./external/ContactUs.js";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/Overview" element={<Overview />} />
        <Route path="/Mission" element={<Mission />} />
        <Route path="/Vision" element={<Vision />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/Equipment" element={<Equipment />} />
        <Route path="/WorkForcePage" element={<WorkForcePage />} />
        <Route path="/CompletedProjects" element={<CompletedProjects />} />
        <Route path="/OngoingProjects" element={<OngoingProjects />} />
        <Route path="/ClientsPage" element={<ClientsPage />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;