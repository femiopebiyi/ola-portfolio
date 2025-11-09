import "./App.css";
import About from "./compnonents/About";
import Contact from "./compnonents/Contact";
import Footer from "./compnonents/Footer";
import Home from "./compnonents/Home";
import Navbar from "./compnonents/Navbar";
import Portfolio from "./compnonents/Portfolio";
import Services from "./compnonents/Services";

function App() {
  return (
    <div className="App">
      <Navbar />

      <Home />

      <Services />

      <About />

      <Portfolio />

      <Contact />

      <Footer />
    </div>
  );
}

export default App;
