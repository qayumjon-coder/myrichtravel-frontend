import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import { ToastProvider } from "./context/ToastContext";
import { WishlistProvider } from "./context/WishlistContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { BookingModal } from "./components/BookingModal";
import { CompareBar } from "./components/CompareBar";
import { FloatingConcierge } from "./components/FloatingConcierge";
import { HomePage } from "./pages/HomePage";
import { ToursPage } from "./pages/ToursPage";
import { TourDetailPage } from "./pages/TourDetailPage";
import { GalleryPage } from "./pages/GalleryPage";
import { NewsPage } from "./pages/NewsPage";
import { ContactPage } from "./pages/ContactPage";

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedTourId, setSelectedTourId] = useState("");

  const openBooking = (tourId = "") => {
    setSelectedTourId(typeof tourId === "string" ? tourId : "");
    setBookingOpen(true);
  };

  return (
    <LanguageProvider>
      <ToastProvider>
        <WishlistProvider>
          <BrowserRouter>
            <div className="min-h-screen flex flex-col bg-white">
              <Navbar onOpenBooking={openBooking} />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage onOpenBooking={openBooking} />} />
                  <Route path="/tours" element={<ToursPage onOpenBooking={openBooking} />} />
                  <Route path="/uztours" element={<ToursPage forceUzTour onOpenBooking={openBooking} />} />
                  <Route path="/tours/:id" element={<TourDetailPage onOpenBooking={openBooking} />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/news" element={<NewsPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                </Routes>
              </main>
              <Footer />
              <BookingModal
                isOpen={bookingOpen}
                onClose={() => setBookingOpen(false)}
                initialTourId={selectedTourId}
              />
              <CompareBar onOpenBooking={openBooking} />
              <FloatingConcierge onOpenBooking={openBooking} />
            </div>
          </BrowserRouter>
        </WishlistProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}
