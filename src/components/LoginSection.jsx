// دي صفحة اللوجين
// المستخدم يكتب إيميله وباسورده ويضغط Sign in

import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function LoginSection() {

  // navigate ده زي ريموت كنترول الصفحات
  // لما أقوله navigate("/dashboard") يودي المستخدم هناك على طول
  const navigate = useNavigate();

  // email بيخزّن اللي المستخدم بيكتبه في خانة الإيميل
  // بتبدأ فاضية ""
  const [email, setEmail] = useState("");

  // password بيخزّن اللي المستخدم بيكتبه في خانة الباسورد
  // بتبدأ فاضية ""
  const [password, setPassword] = useState("");

  // loading بتبقى true لما بنستنى رد السيرفر
  // وبتبقى false تاني لما السيرفر يرد
  // بنستخدمها علشان نعطّل الزرار ونغير نصه
  const [loading, setLoading] = useState(false);

  // error بتخزّن رسالة الغلط لو حصلت مشكلة
  // بتبدأ فاضية "" يعني مفيش غلط
  const [error, setError] = useState("");

  // handleLogin دي الفانكشن اللي بتشتغل
  // لما المستخدم يضغط زرار Sign in
  // async معناها هتستنى — مش هتخلص في ثانية
  const handleLogin = async (e) => {

    // e.preventDefault بتمنع الصفحة من إنها تعمل refresh لوحدها
    // ده بيحصل بشكل افتراضي في أي form في HTML
    e.preventDefault();

    // بنقول إن الطلب بدأ
    // هيخلي الزرار يتعطّل ونصه يتغير لـ "Signing in..."
    setLoading(true);

    // بنمسح أي رسالة غلط قديمة
    // علشان لو المستخدم جرب تاني ميبقاش شايف الغلط القديم
    setError("");

    try {
      // بنبعت طلب للسيرفر
      // علشان يتأكد إن الإيميل والباسورد صح
      const res = await fetch(
        // ده عنوان الـ API بتاع اللوجين في السيرفر
        "https://theway4business.27lashabab.com/api/login",
        {
          // POST لأننا بنبعت بيانات للسيرفر مش بنجيب
          method: "POST",

          // بنقول للسيرفر إن البيانات اللي بعتناها JSON
          headers: { "Content-Type": "application/json" },

          // بنحوّل الـ object لنص JSON وبنبعته
          // مش في الـ URL علشان الباسورد ميبقاش ظاهر
          body: JSON.stringify({ email, password }),
        },
      );

      // بنحوّل رد السيرفر من نص لـ object
      // علشان نقدر نوصل للبيانات جوّاه
      const data = await res.json();

      // res.ok بتبقى true لو السيرفر قالنا كل حاجة تمام
      // يعني الـ status code بين 200 و 299
      if (!res.ok) {
        // لو السيرفر مش راضي، نعرض رسالته
        // أو رسالة افتراضية لو مبعتش رسالة
        setError(data.message || "Login failed");
      } else {
        // السيرفر ممكن يبعت التوكن في أماكن مختلفة
        // فبنجرب الـ 3 أماكن دول وبناخد أول واحدة موجودة
        const tokenToSave = data.token || data.access_token || data.data?.token;

        if (tokenToSave) {
          // بنحفظ التوكن في المتصفح
          // علشان يفضل موجود حتى لو المستخدم عمل refresh
          localStorage.setItem("token", tokenToSave);

          // بنودي المستخدم لصفحة الداشبورد
          navigate("/dashboard");
        } else {
          // السيرفر ردّ بنجاح بس ملقيناش التوكن في أي مكان
          setError("Could not retrieve login token");
        }
      }
    } catch (err) {
      // لو حصل خطأ تقني زي انقطاع النت
      // بنعرض رسالة الخطأ للمستخدم
      setError(err.message);
    } finally {
      // سواء نجح أو فشل
      // بنوقف اللودينج في الحالتين
      setLoading(false);
    }
  };

  return (
    // min-h-screen علشان الصفحة تاخد ارتفاع الشاشة كلها
    // flex items-center justify-center علشان نوسّط الكارد في النص
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">

      // الكارد اللي فيها الفورم
      <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">

        // العنوان وتحته سطر ترحيب
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold text-white">Welcome back</h1>
          <p className="text-slate-400 text-sm mt-1">Sign in to your account</p>
        </div>

        // لو في رسالة غلط بنعرضها في باكس أحمر
        // لو error فاضية الباكس ده مش هيظهر خالص
        {error && (
          <div className="mb-4 bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        // onSubmit بنربطه بـ handleLogin
        // علشان لما المستخدم يضغط Enter أو الزرار تشتغل
        <form onSubmit={handleLogin} className="flex flex-col gap-4">

          <input
            type="email"
            placeholder="Email address"
            // value بنربطه بالـ state علشان يعرض القيمة الحالية
            value={email}
            // onChange بيشتغل كل ضغطة كيبورد وبيحدّث الـ state
            onChange={(e) => setEmail(e.target.value)}
            // required يعني الفورم ميتبعتش لو الخانة دي فاضية
            required
            className="bg-slate-800 border border-slate-700 text-white placeholder-slate-500 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="bg-slate-800 border border-slate-700 text-white placeholder-slate-500 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />

          <button
            type="submit"
            // disabled يعني الزرار متعطّل لما loading تكون true
            // علشان المستخدم ميضغطش تاني وهو لسه مستنى
            disabled={loading}
            className="mt-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-400 text-white font-medium py-3 rounded-xl text-sm transition-all duration-200"
          >
            // لو loading نعرض "Signing in..." لو لأ نعرض "Sign in"
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}