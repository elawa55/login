/* صفحة الداشبورد الرئيسية، فيها النافبار والتابات */
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LogoutSection from "../LogoutSection";
import SeeAll from "./SeeAll";
import CreateUser from "./CreateUser";

export default function DashboardSection() {

  /* activeTab بتخزّن اسم التاب اللي المستخدم واقف عليه دلوقتي */
  const [activeTab, setActiveTab] = useState("users");

  /* checking علشان نمنع الداشبورد من إنها تتعرض قبل ما نتأكد من التوكن */
  const [checking, setChecking] = useState(true);

  const navigate = useNavigate();

  /* بنتأكد من التوكن مرة واحدة لما الصفحة تتفتح */
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      /* لو مفيش توكن، نبعته للوجين على طول */
      navigate("/login");
    }
    /* خلصنا من الفحص، نوقف الـ checking */
    setChecking(false);
  }, []);

  const tabs = [
    { key: "users", label: "All Users" },
    { key: "create", label: "Create User" },
  ];

  /* لو لسه بنتأكد من التوكن، نعرض سبينر بدل الداشبورد */
  if (checking) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-6 h-6 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* النافبار، sticky يعني بيفضل فوق وانت بتسكرول */}
      <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur border-b border-slate-800 px-8 py-4 flex justify-between items-center">
        <span className="text-xl font-semibold tracking-tight text-white">
          Admin <span className="text-blue-400">Panel</span>
        </span>
        {/* زرار السيجن اوت */}
        <LogoutSection />
      </nav>

      {/* شريط التابات */}
      <div className="px-8 pt-6 flex gap-2 border-b border-slate-800">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            /* لما يضغط تاب، بنغيّر activeTab لاسمه */
            onClick={() => setActiveTab(tab.key)}
            /* التاب المختار بياخد ستايل مختلف */
            className={`px-5 py-2.5 text-sm font-medium rounded-t-lg border-b-2 transition-all duration-200
              ${activeTab === tab.key
                ? "text-blue-400 border-blue-400 bg-slate-800"
                : "text-slate-400 border-transparent hover:text-white hover:bg-slate-800/50"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* المحتوى بيتغير حسب التاب المختار */}
      <main className="px-8 py-8">
        {activeTab === "users" && <SeeAll />}
        {activeTab === "create" && <CreateUser />}
      </main>

    </div>
  );
}