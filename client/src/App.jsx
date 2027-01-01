import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './features/auth/context/AuthContext.jsx';
import AuthPage from './features/auth/pages/AuthPage.jsx';
import AppLayout from './components/layout/AppLayout.jsx';
import DashboardPage from './features/dashboard/DashboardPage.jsx';
import ProfilePage from './features/profile/pages/ProfilePage.jsx';
import HydrationPage from './features/hydration/HydrationPage.jsx';
import ExercisePage from './features/exercise/ExercisePage.jsx';
import StepsPage from './features/steps/StepsPage.jsx';
import DietPage from './features/diet/DietPage.jsx';
import ThemeToggle from './components/ui/ThemeToggle.jsx';
import RemindersPage from './features/reminders/RemindersPage.jsx';

function Private({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <> <ThemeToggle />
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Private><AppLayout /></Private>}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/water" element={<HydrationPage />} />
            <Route path="/exercise" element={<ExercisePage />} />
            <Route path="/steps" element={<StepsPage />} />
            <Route path="/diet" element={<DietPage />} />
            <Route path="/reminders" element={<RemindersPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
          <Route path="/login" element={<AuthPage key="login" mode="login" />} />
          <Route path="/register" element={<AuthPage key="register" mode="register" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    </>
  );
}