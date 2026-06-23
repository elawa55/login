// دي صفحة عرض كل اليوزرز
// فيها زرار تحميل، وبعد التحميل بتعرض كارد لكل يوزر

import { useState } from "react";
import EditUserButton from "./EditUserButton";
import DeleteUserButton from "./DeleteUserButton";

export default function SeeAll() {

  // users بيخزّن قايمة اليوزرز اللي جابها السيرفر
  // بتبدأ array فاضية علشان مفيش يوزرز لحد دلوقتي
  const [users, setUsers] = useState([]);

  // loading بتبقى true لما بنجيب البيانات من السيرفر
  const [loading, setLoading] = useState(false);

  // errorMsg بتخزّن رسالة الغلط لو حصلت مشكلة
  const [errorMsg, setErrorMsg] = useState("");

  // handleDeleteSuccess بتتبعت لـ DeleteUserButton كـ prop
  // لما الحذف ينجح، DeleteUserButton بينادي عليها ويبعتلها الـ id اللي اتحذف
  const handleDeleteSuccess = (deletedId) => {
    // filter بترجع array جديدة فيها كل اليوزرز ماعدا اللي اتحذف
    // كده الكارد بتختفي من الشاشة على طول من غير refresh
    setUsers((prev) => prev.filter((u) => u.id !== deletedId));
  };

  // handleEditSuccess بتتبعت لـ EditUserButton كـ prop
  // لما التعديل ينجح، EditUserButton بينادي عليها ويبعتلها بيانات اليوزر الجديدة
  const handleEditSuccess = (updatedUser) => {
    // map بتمشي على كل اليوزرز
    // لو لقت اليوزر اللي اتعدّل بتحطه بالبيانات الجديدة
    // غير كده بتسيبه زي ما هو
    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)),
    );
  };

  // getAllUsers دي الفانكشن اللي بتجيب كل اليوزرز من السيرفر
  // بتشتغل لما المستخدم يضغط زرار "Load users"
  const getAllUsers = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      // بنجيب التوكن من المتصفح علشان نبعته للسيرفر
      const token = localStorage.getItem("token");

      // لو مفيش توكن يعني المستخدم مش مسجّل دخول
      if (!token) throw new Error("Log in first");

      // بنبعت طلب للسيرفر علشان يجيبلنا كل اليوزرز
      const res = await fetch(
        "https://theway4business.27lashabab.com/api/users/getall",
        {
          // GET لأننا بنجيب بيانات مش بنبعت
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            // بنبعت التوكن علشان السيرفر يعرف إن إحنا مسموحلنا
            Authorization: `Bearer ${token}`,
          },
        },
      );

      // بنحوّل رد السيرفر لـ object
      const data = await res.json();

      // لو السيرفر مش راضي نرمي error
      if (!res.ok) throw new Error(data.message || "Fetching failed");

      // السيرفر ممكن يبعت البيانات في أماكن مختلفة
      // بنجرب الـ 3 أماكن دول وبناخد أول واحدة موجودة
      const usersArray =
        data.data || data.users || (Array.isArray(data) ? data : []);

      // بنحفظ اليوزرز في الـ state علشان يتعرضوا على الشاشة
      setUsers(usersArray);
    } catch (err) {
      // لو حصل أي غلط بنعرض الرسالة
      setErrorMsg(err.message);
    } finally {
      // سواء نجح أو فشل بنوقف اللودينج
      setLoading(false);
    }
  };

  return (
    <div>
      // الهيدر اللي فيه العنوان وعدد اليوزرز وزرار التحميل
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-semibold text-white">Users</h2>
          // بنعرض عدد اليوزرز الموجودين في الـ array
          <p className="text-slate-400 text-sm mt-0.5">{users.length} total</p>
        </div>
        <button
          // لما يضغط الزرار بنستدعي getAllUsers
          onClick={getAllUsers}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-400 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200"
        >
          {loading ? "Loading..." : "Load users"}
        </button>
      </div>

      // لو في رسالة غلط بنعرضها
      {errorMsg && (
        <div className="mb-6 bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-xl">
          {errorMsg}
        </div>
      )}

      // grid علشان الكروت تتعرض جنب بعض
      // على موبايل: عمود واحد
      // على تابلت: عمودين
      // على كمبيوتر: 3 أعمدة
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

        // بنعمل loop على كل اليوزرز وبنعرض كارد لكل واحد
        {users.map((user) => (
          <div
            // key لازم تبقى unique لكل عنصر في الـ loop
            // React بتستخدمها علشان تعرف أي كارد هتحدّث
            key={user.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col gap-4 hover:border-slate-700 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">

                // الأفاتار — دايرة فيها أول حرف من اسم اليوزر
                <div className="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-semibold text-sm">
                  // ?. علشان لو name مش موجود ميعطلش
                  // toUpperCase علشان الحرف يبقى كابيتال
                  {user.name?.[0]?.toUpperCase()}
                </div>

                <div>
                  <p className="text-white font-medium text-sm">{user.name}</p>
                  <p className="text-slate-500 text-xs">{user.email}</p>
                </div>
              </div>

              // بيعرض الـ role بتاع اليوزر زي "admin" أو "user"
              <span className="text-xs bg-slate-800 text-slate-400 border border-slate-700 px-2 py-1 rounded-md capitalize">
                {user.role}
              </span>
            </div>

            // أزرار التعديل والحذف
            <div className="flex gap-2 pt-3 border-t border-slate-800">

              // بنبعت لـ EditUserButton كل البيانات اللي محتاجها
              // وبنبعتلها handleEditSuccess علشان تناديها لما التعديل ينجح
              <EditUserButton
                userId={user.id}
                initialName={user.name}
                initialEmail={user.email}
                initialRole={user.role}
                onEditSuccess={handleEditSuccess}
              />

              // بنبعت لـ DeleteUserButton الـ id والاسم
              // وبنبعتلها handleDeleteSuccess علشان تناديها لما الحذف ينجح
              <DeleteUserButton
                userId={user.id}
                userName={user.name}
                onDeleteSuccess={handleDeleteSuccess}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}