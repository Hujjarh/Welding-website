import Contact from "./components/Contact";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";

function App() {
  return (
    <div className="min-h-screen bg-gray-900">
      <NavBar/>
      <Hero/>
      <Services/>
      <Portfolio/>
      <Contact/>
    </div>
  );
}

export default App;