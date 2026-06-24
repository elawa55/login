/* ده ال import  الموقع كلها، بيحدد الصفحات وترتيبها */
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import LoginSection from "./components/LoginSection";
import DashboardSection from "./components/Dashboard/DashboardSection";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    /* AuthProvider لازم يلف كل حاجة علشان كل الصفحات توصل لحالة اللوجين */
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* أي حد يفتح "/" نبعته للوجين على طول */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* صفحة اللوجين متاحة للكل */}
          <Route path="/login" element={<LoginSection />} />

          {/* الداشبورد محمي، مش هيدخله حد من غير توكن */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardSection />
              </ProtectedRoute>
            }
          />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;