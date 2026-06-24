/* صفحة إنشاء يوزر جديد، الأدمن بيملا البيانات ويضغط Create */
import { useState } from "react";
import { apiRequest } from "../../utils/api";

export default function CreateUser() {

  /* المتغيرات دول بيخزنوا بيانات اليوزر الجديد */
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  /* role بيبدأ بـ "user" كـ default */
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  /* بنتأكد من البيانات قبل ما نبعتها للسيرفر */
  const validate = () => {
    if (name.trim().length < 2) {
      setErrorMsg("Name must be at least 2 characters");
      return false;
    }
    /* regex بيتأكد إن الإيميل بشكله الصح */
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMsg("Please enter a valid email");
      return false;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters");
      return false;
    }
    return true;
  };

  /* الفانكشن دي بتشتغل لما الأدمن يضغط Create */
  const handleCreateUser = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    /* لو الـ validation فشل، نوقف من غير ما نبعت للسيرفر */
    if (!validate()) return;

    setLoading(true);

    try {
      await apiRequest("/create-user", {
        method: "POST",
        body: JSON.stringify({ name, email, password, role }),
      });

      setSuccessMsg("User created successfully");

      /* بنفرّغ الخانات علشان الأدمن يقدر يضيف يوزر تاني على طول */
      setName("");
      setEmail("");
      setPassword("");
      setRole("user");

    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center py-10">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-2xl">

        <h2 className="text-xl font-semibold text-white mb-6">Add new user</h2>

        {/* رسالة النجاح، بتظهر بس لما اليوزر يتنشأ بنجاح */}
        {successMsg && (
          <div className="mb-4 bg-green-500/10 border border-green-500/30 text-green-400 text-sm px-4 py-3 rounded-lg">
            {successMsg}
          </div>
        )}

        {/* رسالة الغلط، بتظهر لو حصلت مشكلة */}
        {errorMsg && (
          <div className="mb-4 bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-lg">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleCreateUser} className="flex flex-col gap-4">

          {/* خانة الاسم */}
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="bg-slate-800 border border-slate-700 text-white placeholder-slate-500 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />

          {/* خانة الإيميل */}
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="bg-slate-800 border border-slate-700 text-white placeholder-slate-500 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />

          {/* خانة الباسورد */}
          <input
            type="password"
            placeholder="Password (min. 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="bg-slate-800 border border-slate-700 text-white placeholder-slate-500 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />

          {/* قايمة الـ role، الأدمن بيختار user أو admin */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          {/* زرار الإنشاء، بيتعطل لما loading = true */}
          <button
            type="submit"
            disabled={loading}
            className="mt-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-400 text-white font-medium py-3 rounded-xl text-sm transition-all duration-200"
          >
            {loading ? "Creating..." : "Create user"}
          </button>

        </form>
      </div>
    </div>
  );
}