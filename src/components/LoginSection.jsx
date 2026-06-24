/* صفحة اللوجين، المستخدم بيكتب الإيميل والباسورد ويضغط Sign in */
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../utils/api";

export default function LoginSection() {

  /* navigate علشان نودي المستخدم لصفحة تانية */
  const navigate = useNavigate();

  /* login جاية من AuthContext علشان نحفظ التوكن بعد اللوجين */
  const { login } = useAuth();

  /* المتغيرات دول بيخزنوا اللي المستخدم بيكتبه وحالة الطلب */
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  /* الفانكشن دي بتشتغل لما المستخدم يضغط Sign in */
  const handleLogin = async (e) => {

    /* بنمنع الصفحة من إنها تعمل refresh لوحدها */
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      /* بنبعت الإيميل والباسورد للسيرفر عن طريق api.js */
      const data = await apiRequest("/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      /* السيرفر ممكن يبعت التوكن في أماكن مختلفة، بنجرب الـ 3 */
      const tokenToSave = data.token || data.access_token || data.data?.token;

      if (tokenToSave) {
        /* بنحفظ التوكن ونودي المستخدم للداشبورد */
        login(tokenToSave);
        navigate("/dashboard");
      } else {
        /* لو ملقيناش التوكن في أي مكان، نعرض رسالة */
        setErrorMsg("Could not retrieve login token");
      }
    } catch (err) {
      /* لو حصل أي غلط، نعرض الرسالة */
      setErrorMsg(err.message);
    } finally {
      /* سواء نجح أو فشل، بنوقف اللودينج */
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">

        {/* العنوان */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold text-white">Welcome back</h1>
          <p className="text-slate-400 text-sm mt-1">Sign in to your account</p>
        </div>

        {/* رسالة الغلط، بتظهر بس لو في error */}
        {errorMsg && (
          <div className="mb-4 bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-lg">
            {errorMsg}
          </div>
        )}

        {/* الفورم، onSubmit بيستدعي handleLogin */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">

          {/* خانة الإيميل، كل ضغطة كيبورد بتحدّث الـ state */}
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="bg-slate-800 border border-slate-700 text-white placeholder-slate-500 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />

          {/* خانة الباسورد، نفس فكرة الإيميل */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="bg-slate-800 border border-slate-700 text-white placeholder-slate-500 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />

          {/* الزرار بيتعطل لما loading = true علشان المستخدم ميضغطش تاني */}
          <button
            type="submit"
            disabled={loading}
            className="mt-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-400 text-white font-medium py-3 rounded-xl text-sm transition-all duration-200"
          >
            {/* النص بيتغير حسب حالة الطلب */}
            {loading ? "Signing in..." : "Sign in"}
          </button>

        </form>
      </div>
    </div>
  );
}