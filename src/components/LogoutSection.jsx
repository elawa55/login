/* زرار السيجن اوت مع modal تأكيد قبل ما يخرج */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../utils/api";

export default function LogoutSection() {

  const navigate = useNavigate();
  const { logout } = useAuth();

  /* showConfirm بتتحكم في ظهور الـ modal */
  const [showConfirm, setShowConfirm] = useState(false);

  /* الفانكشن دي بتشتغل لما المستخدم يأكد اللوجاوت */
  const handleLogout = async () => {
    try {
      /* بنبعت للسيرفر علشان يلغي التوكن من ناحيته */
      await apiRequest("/logout", { method: "POST" });
    } catch (err) {
      /* لو السيرفر مش شغال، مش مشكلة، هنكمّل */
      console.log("Logout error", err);
    } finally {
      /* سواء السيرفر رد أو لأ، بنمسح التوكن ونروح للوجين */
      logout();
      navigate("/login");
    }
  };

  return (
    <>
      {/* الزرار اللي بيفتح الـ modal */}
      <button
        onClick={() => setShowConfirm(true)}
        className="text-sm text-slate-400 hover:text-red-400 border border-slate-700 hover:border-red-500/50 px-4 py-2 rounded-lg transition-all duration-200"
      >
        Sign out
      </button>

      {/* الـ modal بيظهر بس لما showConfirm = true */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full max-w-sm shadow-2xl">

            <h3 className="text-white font-semibold text-lg mb-2">Sign out?</h3>
            <p className="text-slate-400 text-sm mb-6">Are you sure you want to sign out?</p>

            <div className="flex gap-3">
              {/* زرار التأكيد، بينادي على handleLogout */}
              <button
                onClick={handleLogout}
                className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 py-2 rounded-lg text-sm transition-all"
              >
                Sign out
              </button>

              {/* زرار الإلغاء، بيقفل الـ modal من غير ما يعمل حاجة */}
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded-lg text-sm transition-all"
              >
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}