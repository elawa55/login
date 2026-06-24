/* صفحة عرض كل اليوزرز مع إمكانية التعديل والحذف */
import { useState, useEffect } from "react";
import EditUserButton from "./EditUserButton";
import DeleteUserButton from "./DeleteUserButton";
import { apiRequest } from "../../utils/api";

export default function SeeAll() {

  /* users بيخزّن قايمة اليوزرز اللي جابها السيرفر */
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  /* بنشيل اليوزر المحذوف من الـ list من غير refresh */
  const handleDeleteSuccess = (deletedId) => {
    setUsers((prev) => prev.filter((u) => u.id !== deletedId));
  };

  /* بنحدّث بيانات اليوزر المتعدّل في الـ list من غير refresh */
  const handleEditSuccess = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
  };

  /* الفانكشن دي بتجيب كل اليوزرز من السيرفر */
  const getAllUsers = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const data = await apiRequest("/users/getall");

      /* السيرفر ممكن يبعت البيانات في أماكن مختلفة، بنجرب الـ 3 */
      const usersArray = data.data || data.users || (Array.isArray(data) ? data : []);
      setUsers(usersArray);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  /* بنجيب اليوزرز تلقائياً لما الصفحة تتفتح من غير ما المستخدم يضغط حاجة */
  useEffect(() => {
    getAllUsers();
  }, []);

  return (
    <div>

      {/* الهيدر، فيه عدد اليوزرز وزرار الريفريش */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-semibold text-white">Users</h2>
          {/* بنعرض عدد اليوزرز الموجودين في الـ array */}
          <p className="text-slate-400 text-sm mt-0.5">{users.length} total</p>
        </div>
        <button
          onClick={getAllUsers}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-400 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200"
        >
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {/* رسالة الغلط لو حصلت مشكلة */}
      {errorMsg && (
        <div className="mb-6 bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-xl">
          {errorMsg}
        </div>
      )}

      {/* سبينر بيظهر أول ما نبدأ التحميل ومفيش يوزرز اترسموا لحد دلوقتي */}
      {loading && users.length === 0 && (
        <div className="flex items-center justify-center py-20">
          <div className="w-6 h-6 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
        </div>
      )}

      {/* رسالة بتظهر لو التحميل خلص ومفيش يوزرز */}
      {!loading && users.length === 0 && !errorMsg && (
        <div className="flex flex-col items-center justify-center py-20 text-slate-500">
          <p className="text-lg font-medium">No users found</p>
          <p className="text-sm mt-1">There are no users to display.</p>
        </div>
      )}

      {/* الجريد اللي بيعرض كروت اليوزرز */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((user) => (
          /* كارد لكل يوزر */
          <div
            key={user.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col gap-4 hover:border-slate-700 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">

                {/* الأفاتار، دايرة فيها أول حرف من اسم اليوزر بالكابيتال */}
                <div className="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-semibold text-sm">
                  {user.name?.[0]?.toUpperCase()}
                </div>

                <div>
                  <p className="text-white font-medium text-sm">{user.name}</p>
                  <p className="text-slate-500 text-xs">{user.email}</p>
                </div>
              </div>

              {/* بيج الـ role زي "admin" أو "user" */}
              <span className="text-xs bg-slate-800 text-slate-400 border border-slate-700 px-2 py-1 rounded-md capitalize">
                {user.role}
              </span>
            </div>

            {/* أزرار التعديل والحذف في أسفل الكارد */}
            <div className="flex gap-2 pt-3 border-t border-slate-800">

              {/* بنبعت لـ EditUserButton كل البيانات اللي محتاجها */}
              <EditUserButton
                userId={user.id}
                initialName={user.name}
                initialEmail={user.email}
                initialRole={user.role}
                onEditSuccess={handleEditSuccess}
              />

              {/* بنبعت لـ DeleteUserButton الـ id والاسم والـ callback */}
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