/* الملف ده بيحمي الصفحات اللي محتاجة لوجين */
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {

  /* بنجيب التوكن من المتصفح */
  const token = localStorage.getItem("token");

  /* لو مفيش توكن، نبعته للوجين على طول من غير ما يشوف الصفحة */
  if (!token) return <Navigate to="/login" replace />;

  /* لو في توكن، نعرضله الصفحة عادي */
  return children;
}