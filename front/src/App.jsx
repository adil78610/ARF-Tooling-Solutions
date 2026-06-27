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
  // Agar token nahi hai toh seedha login pe bhej do
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen font-sans antialiased text-gray-900">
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
              element={
                <ProtectedRoute>
                  <Admin />
                </ProtectedRoute>
              } 
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        {/* Footer: Har page pe rahega */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;