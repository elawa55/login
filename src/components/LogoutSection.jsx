// ده زرار السيجن اوت
// لما المستخدم يضغطه يتمسح التوكن ويرجع لصفحة اللوجين

export default function LogoutSection() {

  // handleLogout دي الفانكشن اللي بتشتغل لما المستخدم يضغط الزرار
  const handleLogout = async () => {
    try {
      // بنبعت طلب للسيرفر علشان يلغي التوكن من ناحيته
      // علشان حد تاني ميقدرش يستخدمه
      await fetch("https://theway4business.27lashabab.com/api/logout", {
        method: "POST",
        headers: {
          // بنبعت التوكن علشان السيرفر يعرف مين اللي بيعمل logout
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
    } catch (err) {
      // لو السيرفر مش شغال، مش مشكلة
      // هنكمّل ونمسح التوكن بردو
      console.log("Logout error", err);
    } finally {
      // سواء السيرفر رد أو لأ
      // بنمسح التوكن من المتصفح
      localStorage.removeItem("token");

      // بنودي المستخدم لصفحة اللوجين
      // window.location.href بيعمل redirect كامل مع refresh
      window.location.href = "/login";
    }
  };

  return (
    // الزرار اللي المستخدم بيضغطه علشان يخرج
    <button
      onClick={handleLogout}
      className="text-sm text-slate-400 hover:text-red-400 border border-slate-700 hover:border-red-500/50 px-4 py-2 rounded-lg transition-all duration-200"
    >
      Sign out
    </button>
  );
}