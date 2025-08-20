import Navbar from './components/Navbar'; // Import the new Navbar
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import About from './components/About';

function App() {
  return (
    <div className="App">
      <Navbar /> {/* Add the Navbar here */}
      <Hero />
      <Services />
      <Gallery />
      <About />
    </div>
  );
}

export default App;