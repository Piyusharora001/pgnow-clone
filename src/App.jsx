import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Listings from './pages/Listings';        
import PropertyDetail from './pages/PropertyDetail'; 
import About from './pages/About';
import Contact from './pages/Contact';
import FoodMenu from './pages/FoodMenu';
import Media from './pages/Media';
import ReferEarn from './pages/ReferEarn';
import Infrastructure from './pages/Infrastructure';
import CallbackModal from './components/CallbackModal';
import FloatingButton from './components/FloatingButton';


function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/listings" element={<Listings />} />
            <Route path="/house/:id" element={<PropertyDetail />} />
            <Route path="/infrastructure" element={<Infrastructure />} />
            <Route path="/foodmenu" element={<FoodMenu />} />
            <Route path="/media" element={<Media />} />
            <Route path="/refer" element={<ReferEarn />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            
          </Routes>
        </main>
        <Footer />
        <CallbackModal />
        <FloatingButton />
      </div>
    </BrowserRouter>
  );
}

export default App;