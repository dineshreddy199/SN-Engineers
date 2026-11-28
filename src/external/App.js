import './../App.css';
import Header from './Header';
import CompletedProjects from './CompletedProjects';
import Footer from './Footer';
// import ClientsPage from './components/ClientsPage';
// import Overview from './components/Overview';
// import Contact from './components/Contact';
// import Equipment from './components/Equipment';
// import Mission from './components/Mission';
// import OngoingProjects from './components/OngoingProjects';
// import Services from './components/Services';
// import Vision from './components/Vision';
// import WorkForcePage from './components/WorkForcePage';

function App() {
  return (
    <div className="App">
      <Header/>
        <CompletedProjects/>
      <Footer/>
      
    </div>
  );
}

export default App;
