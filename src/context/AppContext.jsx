import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { seedEvents } from "../data/seed";

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  const [events, setEvents] = useLocalStorage("cems.events", seedEvents);
  const [registrations, setRegistrations] = useLocalStorage("cems.registrations", []);
  const [role, setRole] = useLocalStorage("cems.role", "student");
  const [profile, setProfile] = useLocalStorage("cems.profile", { name: "", email: "" });

  const addEvent = (data) => setEvents((prev) => [...prev, { ...data, id: uid() }]);
  const updateEvent = (id, data) => setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...data } : e)));
  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    setRegistrations((prev) => prev.filter((r) => r.eventId !== id));
  };

  // Returns an error message string, or null on success.
  const register = (eventId, form) => {
    const event = events.find((e) => e.id === eventId);
    if (!event) return "This event no longer exists.";
    const email = form.email.trim().toLowerCase();
    if (registrations.some((r) => r.eventId === eventId && r.email === email))
      return "This email is already registered for the event.";
    setRegistrations((prev) => [...prev, { ...form, email, id: uid(), eventId, registeredAt: new Date().toISOString() }]);
    setProfile({ name: form.name, email });
    return null;
  };

  const cancelRegistration = (id) => setRegistrations((prev) => prev.filter((r) => r.id !== id));

  const value = {
    events, registrations, role, setRole, profile, setProfile,
    addEvent, updateEvent, deleteEvent, register, cancelRegistration,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
