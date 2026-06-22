import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import theme from "./theme/theme.js";

// ================= PAGES =================
import BookingForm from "./pages/BookingForm.jsx";
import SummaryPage from "./pages/SummaryPage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import PaymentPage from "./pages/PaymentPage.jsx";
import InvoicePage from "./pages/InvoicePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import UpdateBookingPage from "./pages/UpdateBookingPage.jsx";
import FeedbackPage from "./pages/FeedbackPage.jsx";
import RoomDetail from "./pages/RoomDetail.jsx";

// ================= COMPONENTS (LAYOUT) =================
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ChatWidget from "./components/ChatWidget.jsx";
import Home from "./components/Home.jsx";
import ScrollToTop from "./components/common/ScrollToTop.jsx";

// ================= OTHER COMPONENT PAGES =================
import About from "./components/About.jsx";
import Room from "./components/Room.jsx";
import LuxuryHotelReviews from "./components/LuxuryHotelReviews.jsx";
import Contact from "./components/Contact.jsx";

// ================= ADMIN =================
import AdminDashboard from "./pages/AdminDashboard.jsx";
import Adminstat from "./pages/Adminstat.jsx";
import StaffDashboard from "./pages/StaffDashboard.jsx";
import AdminFeedback from "./pages/AdminFeedback.jsx";
import AdminRegisteredUsers from "./pages/AdminRegisteredUsers.jsx";
import AdminCreateStaff from "./pages/AdminCreateStaff.jsx";
import AdminStafflist from "./pages/AdminStafflist.jsx";
import AdminRooms from "./pages/AdminRooms.jsx";
import AdminPayments from "./pages/AdminPayments.jsx";
import AdminSupport from "./pages/AdminSupport.jsx";
import GuestSupport from "./pages/GuestSupport.jsx";

// ================= PROTECTED ROUTE =================
function ProtectedRoute({ children, allowedRole }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) return <Navigate to="/login" replace />;

  if (allowedRole && role !== allowedRole) {
    if (role === "admin") return <Navigate to="/admin" replace />;
    if (role === "staff") return <Navigate to="/staff" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

// ================= APP =================
export default function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <BrowserRouter>
        <ScrollToTop />

        {/* GLOBAL LAYOUT */}
        <Navbar />
        <ChatWidget />

        <Routes>

          {/* ================= PUBLIC ================= */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/rooms" element={<Room />} />
          <Route path="/rooms/:id" element={<RoomDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/reviews" element={<LuxuryHotelReviews />} />

          {/* ================= AUTH ================= */}
          <Route
            path="/login"
            element={
              token ? (
                role === "admin" ? <Navigate to="/admin" /> :
                role === "staff" ? <Navigate to="/staff" /> :
                <Navigate to="/dashboard" />
              ) : (
                <LoginPage />
              )
            }
          />

          <Route
            path="/register"
            element={token ? <Navigate to="/dashboard" replace /> : <RegisterPage />}
          />

          {/* ================= USER DASHBOARD ================= */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRole="guest">
                <DashboardPage />
              </ProtectedRoute>
            }
          />

          {/* ================= STAFF ================= */}
          <Route
            path="/staff"
            element={
              <ProtectedRoute allowedRole="staff">
                <StaffDashboard />
              </ProtectedRoute>
            }
          />

          {/* ================= ADMIN ================= */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route path="/adminfeedback" element={<ProtectedRoute allowedRole="admin"><AdminFeedback /></ProtectedRoute>} />
          <Route path="/adminusers" element={<ProtectedRoute allowedRole="admin"><AdminRegisteredUsers /></ProtectedRoute>} />
          <Route path="/adminpayment" element={<ProtectedRoute allowedRole="admin"><AdminPayments /></ProtectedRoute>} />
          <Route path="/adminstat" element={<ProtectedRoute allowedRole="admin"><Adminstat /></ProtectedRoute>} />
          <Route path="/adminrooms" element={<ProtectedRoute allowedRole="admin"><AdminRooms /></ProtectedRoute>} />
          <Route path="/admincreatestaff" element={<ProtectedRoute allowedRole="admin"><AdminCreateStaff /></ProtectedRoute>} />
          <Route path="/adminstafflist" element={<ProtectedRoute allowedRole="admin"><AdminStafflist /></ProtectedRoute>} />
          <Route path="/adminsupport" element={<ProtectedRoute allowedRole="admin"><AdminSupport /></ProtectedRoute>} />

          {/* ================= BOOKING FLOW ================= */}
          <Route path="/booking" element={<ProtectedRoute><BookingForm /></ProtectedRoute>} />
          <Route path="/guestsupport" element={<ProtectedRoute><GuestSupport /></ProtectedRoute>} />
          <Route path="/summary/:id" element={<ProtectedRoute><SummaryPage /></ProtectedRoute>} />
          <Route path="/checkout/:id" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
          <Route path="/payment/:id" element={<ProtectedRoute><PaymentPage /></ProtectedRoute>} />
          <Route path="/invoice/:id" element={<ProtectedRoute><InvoicePage /></ProtectedRoute>} />
          <Route path="/update-booking/:id" element={<ProtectedRoute><UpdateBookingPage /></ProtectedRoute>} />
          <Route path="/feedback" element={<ProtectedRoute><FeedbackPage /></ProtectedRoute>} />

          {/* ================= DEFAULT ================= */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>

        <Footer />
      </BrowserRouter>
    </ThemeProvider>
  );
}
