import { Navigate, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import AboutPage from "./pages/AboutPage";
import CollectionPage from "./pages/CollectionPage";
import ContactPage from "./pages/ContactPage";
import DownloadsPage from "./pages/DownloadsPage";
import HomePage from "./pages/HomePage";
import PersonsPage from "./pages/PersonsPage";
import PublicationsPage from "./pages/PublicationsPage";
import ServicesPage from "./pages/ServicesPage";

function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/persons" element={<PersonsPage />} />
          <Route path="/collection" element={<CollectionPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/download" element={<DownloadsPage />} />
          <Route path="/download-3" element={<Navigate to="/download" replace />} />
          <Route path="/publications" element={<PublicationsPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/contact" element={<Navigate to="/contact-us" replace />} />
          <Route path="/catalogue" element={<Navigate to="/collection" replace />} />
          <Route path="/availability" element={<Navigate to="/services" replace />} />
          <Route path="/hours" element={<Navigate to="/contact-us" replace />} />
          <Route path="/books/:bookId" element={<Navigate to="/collection" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
