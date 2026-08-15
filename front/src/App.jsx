<<<<<<< HEAD
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import LogoSlider from "./components/LogoSlider"; // YAHAN IMPORT KIYA HAI

// Sirf zaroori Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Admin from "./pages/Admin";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
=======
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Videos from './pages/Videos';
import Contact from './pages/Contact';
import Login from './pages/Login'; // Naya Page
import Admin from './pages/Admin'; // Naya Page
import Projects from './pages/Projects';
import Archive from './pages/Archive';
import ScrollToTop from './components/ScrollToTop';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
>>>>>>> ae407d9017ccba2e1e8c576aea8e12116b6fa672
  // Agar token nahi hai toh seedha login pe bhej do
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen font-sans antialiased text-gray-900">
<<<<<<< HEAD
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />

            <Route
              path="/admin"
=======
        {/* Header/Navbar: Har page pe rahega */}
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Archive />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route 
              path="/admin" 
>>>>>>> ae407d9017ccba2e1e8c576aea8e12116b6fa672
              element={
                <ProtectedRoute>
                  <Admin />
                </ProtectedRoute>
<<<<<<< HEAD
              }
            />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <LogoSlider />
=======
              } 
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        {/* Footer: Har page pe rahega */}
>>>>>>> ae407d9017ccba2e1e8c576aea8e12116b6fa672
        <Footer />
      </div>
    </Router>
  );
}

<<<<<<< HEAD
export default App;
=======
export default App;
>>>>>>> ae407d9017ccba2e1e8c576aea8e12116b6fa672
