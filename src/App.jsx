import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import { useApp } from "./context/AppContext";

// Lazy loading: each page becomes its own JS chunk, fetched only when visited.
const Home = lazy(() => import("./pages/Home"));
const StudentDashboard = lazy(() => import("./pages/StudentDashboard"));
const Events = lazy(() => import("./pages/Events"));
const EventDetails = lazy(() => import("./pages/EventDetails"));
const Register = lazy(() => import("./pages/Register"));
const MyRegistrations = lazy(() => import("./pages/MyRegistrations"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const EventForm = lazy(() => import("./pages/EventForm"));

function AdminRoute({ children }) {
  const { role } = useApp();
  return role === "admin" ? children : <Navigate to="/" replace />;
}

function Loader() {
  return (
    <div className="flex justify-center py-24" role="status" aria-label="Loading">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-700 border-t-transparent" />
    </div>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<StudentDashboard />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/events/:id/register" element={<Register />} />
            <Route path="/my-registrations" element={<MyRegistrations />} />
            <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            <Route path="/admin/events/new" element={<AdminRoute><EventForm /></AdminRoute>} />
            <Route path="/admin/events/:id/edit" element={<AdminRoute><EventForm /></AdminRoute>} />
            <Route path="*" element={<p className="py-20 text-center">Page not found.</p>} />
          </Routes>
        </Suspense>
      </main>
    </>
  );
}
