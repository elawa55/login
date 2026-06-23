// ده الملف الأساسي اللي بيقول للموقع "فين الصفحات دي وامتى تعرضها"
// زي ما تقول ده دليل الموقع كله

// بنجيب أدوات التنقل بين الصفحات
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

// بنجيب صفحة اللوجين
import LoginSection from "./components/LoginSection";

// بنجيب صفحة الداشبورد
import DashboardSection from "./components/Dashboard/DashboardSection";

function App() {
  return (
    // BrowserRouter ده اللي بيخلي الموقع يتنقل بين الصفحات
    // من غير ما يعمل refresh في كل مرة
    <BrowserRouter>

      // Routes دي الكيس اللي بنحط فيها الصفحات كلها
      <Routes>

        // لو حد فتح "/" يعني الصفحة الرئيسية
        // روّحه على طول لصفحة اللوجين
        // replace معناها متسجلش "/" في السجل
        // علشان لو ضغط back ميرجعلهاش تاني
        <Route path="/" element={<Navigate to="/login" replace />} />

        // لو راح /login هيشوف صفحة اللوجين
        <Route path="/login" element={<LoginSection />} />

        // لو راح /dashboard هيشوف صفحة الداشبورد
        <Route path="/dashboard" element={<DashboardSection />} />

      </Routes>
    </BrowserRouter>
  );
}

// بنصدّر App علشان الملف الرئيسي يقدر يستخدمها
export default App;