// دي صفحة إنشاء يوزر جديد
// الأدمن بيملا الاسم والإيميل والباسورد والـ role

import { useState } from "react";

export default function CreateUser() {

  // المتغيرات دول بيخزنوا بيانات اليوزر الجديد
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // role بيبدأ بـ "user" كـ default
  const [role, setRole] = useState("user");

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleCreateUser = async (e) => {
    // بنمنع الـ form من إنه يعمل refresh
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    const token = localStorage.getItem("token");

    // لو مفيش توكن يعني الأدمن مش مسجّل دخول
    if (!token) {
      setErrorMsg("You must log in as an admin first.");
      setLoading(false);
      return;
    }

    try {
      // بنبعت طلب إنشاء يوزر جديد للسيرفر
      const res = await fetch(
        "https://theway4business.27lashabab.com/api/create-user",
        {
          // POST لأننا بنبعت بيانات جديدة للسيرفر
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          // بنبعت بيانات اليوزر الجديد
          body: JSON.stringify({ name, email, password, role }),
        },
      );

      // بنقرأ الرد كـ text الأول علشان نتأكد إنه مش فاضي
      const text = await res.text();
      let data = {};

      // لو في رد نحوله JSON
      if (text) {
        data = JSON.parse(text);
      }

      if (!res.ok) {
        throw new Error(data.error || "User creation failed");
      }

      // لو الإنشاء نجح بنعرض رسالة نجاح
      setSuccessMsg("✅ User created successfully");

      // بنفرّغ الخانات علشان الأدمن يقدر يضيف يوزر تاني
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
    <div className="min-h-screen flex text-black items-center justify-center">
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-4">Add a new user</h2>

        // لو الإنشاء نجح بنعرض رسالة خضرا
        {successMsg && (
          <p className="text-green-600 text-center mb-3">{successMsg}</p>
        )}

        // لو في غلط بنعرض رسالة حمرا
        {errorMsg && (
          <p className="text-red-600 text-center mb-3">{errorMsg}</p>
        )}

        <form onSubmit={handleCreateUser} className="space-y-4">

          <input
            type="text"
            placeholder="the name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 border rounded-lg"
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border rounded-lg"
            required
          />

          <input
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border rounded-lg"
            required
          />

          // select ده القايمة اللي الأدمن يختار منها الـ role
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-3 border rounded-lg"
          >
            // الاختيار الأول "user" وده الـ default
            <option value="user">User</option>

            // الاختيار التاني "admin"
            <option value="admin">Admin</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Adding..." : "Adding user"}
          </button>
        </form>
      </div>
    </div>
  );
}