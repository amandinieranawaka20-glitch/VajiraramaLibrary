import { Navigate, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import AboutPage from "./pages/AboutPage";
import AvailabilityPage from "./pages/AvailabilityPage";
import BookDetailsPage from "./pages/BookDetailsPage";
import CataloguePage from "./pages/CataloguePage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import OpeningHoursPage from "./pages/OpeningHoursPage";

function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/catalogue" element={<CataloguePage />} />
          <Route path="/books/:bookId" element={<BookDetailsPage />} />
          <Route path="/availability" element={<AvailabilityPage />} />
          <Route path="/hours" element={<OpeningHoursPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
