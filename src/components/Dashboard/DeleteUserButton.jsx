/* زرار الحذف مع modal تأكيد بدل window.confirm القديمة */
import { useState } from "react";
import { apiRequest } from "../../utils/api";

export default function DeleteUserButton({ userId, userName, onDeleteSuccess }) {

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  /* showConfirm بتتحكم في ظهور الـ modal */
  const [showConfirm, setShowConfirm] = useState(false);

  /* الفانكشن دي بتبعت طلب الحذف للسيرفر */
  const handleDelete = async () => {
    setLoading(true);
    setErrorMsg("");

    try {
      await apiRequest(`/users/${userId}`, { method: "DELETE" });

      /* بنبلّغ SeeAll إن الحذف نجح علشان تشيل الكارد من الشاشة */
      if (onDeleteSuccess) onDeleteSuccess(userId);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
      setShowConfirm(false);
    }
  };

  return (
    <div className="flex flex-col gap-1 flex-1">

      {/* رسالة الغلط لو الحذف فشل */}
      {errorMsg && <p className="text-red-400 text-xs">{errorMsg}</p>}

      {/* الزرار ده بيفتح الـ modal مش بيحذف على طول */}
      <button
        onClick={() => setShowConfirm(true)}
        disabled={loading}
        className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 hover:border-red-500/40 px-3 py-1.5 rounded-lg text-xs font-medium transition-all disabled:opacity-40"
      >
        {loading ? "Deleting..." : "Delete"}
      </button>

      {/* الـ modal بيظهر بس لما showConfirm = true */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full max-w-sm shadow-2xl">

            <h3 className="text-white font-semibold text-lg mb-2">Delete user?</h3>
            <p className="text-slate-400 text-sm mb-6">
              Are you sure you want to delete{" "}
              {/* بنعرض اسم اليوزر في رسالة التأكيد */}
              <span className="text-white font-medium">{userName}</span>?
              This action cannot be undone.
            </p>

            <div className="flex gap-3">
              {/* زرار التأكيد، بينادي على handleDelete */}
              <button
                onClick={handleDelete}
                disabled={loading}
                className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 py-2 rounded-lg text-sm transition-all disabled:opacity-40"
              >
                {loading ? "Deleting..." : "Delete"}
              </button>

              {/* زرار الإلغاء، بيقفل الـ modal من غير ما يحذف حاجة */}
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
    </div>
  );
}