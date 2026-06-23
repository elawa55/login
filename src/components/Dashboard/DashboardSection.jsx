// دي صفحة الداشبورد الرئيسية
// فيها النافبار والتابات وبتعرض المحتوى بناءً على التاب المختار

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LogoutSection from "../LogoutSection";
import SeeAll from "./SeeAll";
import CreateUser from "./CreateUser";

export default function DashboardSection() {

  // activeTab بتخزّن اسم التاب اللي المستخدم واقف عليه
  // بتبدأ بـ "users" علشان ده المنطقي يتعرض الأول
  const [activeTab, setActiveTab] = useState("users");

  // navigate علشان لو مفيش توكن نرجع المستخدم للوجين
  const navigate = useNavigate();

  // useEffect بيشتغل مرة واحدة بس لما الصفحة تتفتح
  // الـ [] الفاضية في الآخر هي اللي بتقوله اشتغل مرة وبس
  useEffect(() => {
    // لو مفيش توكن يعني المستخدم مش مسجّل دخول
    // نرجعه لصفحة اللوجين على طول
    if (!localStorage.getItem("token")) {
      navigate("/login");
    }
  }, []);

  // دي قايمة التابات اللي هتتعرض
  // كل تاب عنده key بنستخدمه في الكود واسم بيتعرض للمستخدم
  const tabs = [
    { key: "users", label: "All Users" },
    { key: "create", label: "Create User" },
  ];

  return (
    // min-h-screen علشان الصفحة تاخد ارتفاع الشاشة كلها
    <div className="min-h-screen bg-slate-950 text-white">

      // النافبار اللي فوق
      // sticky top-0 يعني هيفضل ظاهر حتى لو المستخدم سكرول لتحت
      // backdrop-blur يعمل تأثير الضبابية وراه
      <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur border-b border-slate-800 px-8 py-4 flex justify-between items-center">
        <span className="text-xl font-semibold tracking-tight text-white">
          Admin <span className="text-blue-400">Panel</span>
        </span>
        // زرار السيجن اوت
        <LogoutSection />
      </nav>

      // شريط التابات
      <div className="px-8 pt-6 flex gap-2 border-b border-slate-800">
        // بنعمل loop على التابات وبنعرض زرار لكل واحدة
        {tabs.map((tab) => (
          <button
            key={tab.key}
            // لما المستخدم يضغط التاب، بنغيّر activeTab لاسم التاب ده
            onClick={() => setActiveTab(tab.key)}
            // لو التاب ده هو المختار نديه ستايل مختلف
            // لو لأ نديه ستايل عادي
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

      // المحتوى اللي تحت التابات
      <main className="px-8 py-8">
        // لو التاب المختار هو "users" نعرض SeeAll
        {activeTab === "users" && <SeeAll />}

        // لو التاب المختار هو "create" نعرض CreateUser
        {activeTab === "create" && <CreateUser />}
      </main>

    </div>
  );
}