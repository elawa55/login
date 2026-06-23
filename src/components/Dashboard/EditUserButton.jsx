// ده زرار الحذف بتاع كل يوزر
// بيظهر في كل كارد في SeeAll

import { useState } from "react";

export default function DeleteUserButton({
  userId,    // الـ id بتاع اليوزر اللي هيتحذف
  userName,  // اسم اليوزر علشان يتعرض في رسالة التأكيد
  onDeleteSuccess, // فانكشن بتيجي من SeeAll علشان تحذف الكارد من الشاشة
}) {

  // loading بتبقى true لما بنستنى رد السيرفر
  const [loading, setLoading] = useState(false);

  // error بتخزّن رسالة الغلط لو حصلت مشكلة
  const [error, setError] = useState("");

  const handleDelete = async () => {

    // لو مفيش userId ده معناه في مشكلة
    if (!userId) return setError("User ID not found");

    // بنسأل المستخدم يتأكد قبل ما نحذف
    // لو ضغط Cancel بنوقف الفانكشن على طول
    const confirmed = window.confirm(`Delete ${userName || "this user"}?`);
    if (!confirmed) return;

    // بنجيب التوكن من المتصفح
    const token = localStorage.getItem("token");

    // لو مفيش توكن يعني المستخدم مش مسجّل دخول
    if (!token) return setError("Not authorized");

    setLoading(true);
    setError("");

    try {
      // بنبعت طلب حذف للسيرفر
      const res = await fetch(
        // بنحط الـ id في الـ URL علشان السيرفر يعرف مين اللي هيتحذف
        `https://theway4business.27lashabab.com/api/users/${userId}`,
        {
          // DELETE هي الـ method المخصصة للحذف
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      // بنقرأ الرد كـ text الأول
      // لأن بعض الـ APIs مش بترجع حاجة بعد الحذف
      const text = await res.text();

      // لو في رد نحوله JSON، لو فاضي نستخدم object فاضي
      const data = text ? JSON.parse(text) : {};

      // لو السيرفر مش راضي نرمي error
      if (!res.ok) throw new Error(data.message || "Deletion failed");

      // لو الحذف نجح بننادي على الفانكشن اللي جت من SeeAll
      // وبنبعتلها الـ id علشان تحذف الكارد من الشاشة
      if (onDeleteSuccess) onDeleteSuccess(userId);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-1 flex-1">
      // لو في غلط بنعرضه
      {error && <p className="text-red-400 text-xs">{error}</p>}

      <button
        onClick={handleDelete}
        disabled={loading}
        className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 hover:border-red-500/40 px-3 py-1.5 rounded-lg text-xs font-medium transition-all disabled:opacity-40"
      >
        {loading ? "Deleting..." : "Delete"}
      </button>
    </div>
  );
}