/* الملف ده بيخزّن حالة اللوجين ويوفرها لكل الملفات في المشروع */
import { createContext, useContext, useState } from "react";

/* بننشئ context فاضي هنحط فيه بيانات اللوجين */
const AuthContext = createContext(null);

/* AuthProvider ده الغلاف اللي بنلف بيه الأبلكيشن كلها */
export function AuthProvider({ children }) {

  /* بنبدأ بالتوكن اللي في المتصفح لو المستخدم كان مسجّل دخول قبل كده */
  const [token, setToken] = useState(localStorage.getItem("token"));

  /* login بتحفظ التوكن في المتصفح وفي الـ state مع بعض */
  const login = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  /* logout بتمسح التوكن من المتصفح ومن الـ state مع بعض */
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  /* بنوفر التوكن وفانكشنز اللوجين واللوجاوت لكل الملفات */
  return (
    <AuthContext.Provider value={{ token, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

/* hook مخصوص علشان أي ملف يقدر يستخدم الـ context بسطر واحد */
export const useAuth = () => useContext(AuthContext);