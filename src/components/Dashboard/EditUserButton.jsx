/* زرار التعديل، لما المستخدم يضغطه بيظهر فورم يعدّل فيه الاسم والإيميل */
import { useState } from "react";
import { apiRequest } from "../../utils/api";

export default function EditUserButton({
  userId,
  initialName,
  initialEmail,
  initialRole,
  onEditSuccess,
}) {

  /* isEditing بتتحكم هنعرض الزرار ولا الفورم */
  const [isEditing, setIsEditing] = useState(false);

  /* بنبدأ بالبيانات الحالية علشان المستخدم يشوفها ويعدّل عليها */
  const [name, setName] = useState(initialName || "");
  const [email, setEmail] = useState(initialEmail || "");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  /* بنتأكد من البيانات قبل ما نبعتها للسيرفر */
  const validate = () => {
    if (name.trim().length < 2) {
      setErrorMsg("Name must be at least 2 characters");
      return false;
    }

    /* بنتأكد إن في @ جوه الإيميل */
    if (!email.includes("@")) {
      setErrorMsg("الإيميل لازم يكون فيه @");
      return false;
    }

    /* بنقسم الإيميل على الـ @ وبناخد الجزء الأول والتاني */
    const [localPart, domainPart] = email.split("@");

    /* بنتأكد إن في حاجة قبل الـ @ */
    if (!localPart || localPart.length < 1) {
      setErrorMsg("لازم تكتب حاجة قبل الـ @");
      return false;
    }

    /* بنتأكد إن في حاجة بعد الـ @ */
    if (!domainPart || domainPart.length < 1) {
      setErrorMsg("لازم تكتب حاجة بعد الـ @");
      return false;
    }

    /* بنتأكد إن في نقطة في الجزء بعد الـ @ */
    if (!domainPart.includes(".")) {
      setErrorMsg("لازم يكون في نقطة بعد الـ @، زي gmail.com");
      return false;
    }

    /* بناخد الجزء الأخير بعد النقطة */
    const domainExtension = domainPart.split(".").pop();

    /* بنتأكد إن في حاجة بعد النقطة زي com أو net */
    if (!domainExtension || domainExtension.length < 2) {
      setErrorMsg("لازم يكون في حاجة بعد النقطة، زي .com أو .net");
      return false;
    }

    return true;
  };

  const validateEmail = (email) => {
    /* بنتأكد إن في @ جوه الإيميل */
    if (!email.includes("@")) {
      setErrorMsg("الإيميل لازم يكون فيه @");
      return false;
    }

    /* بنقسم الإيميل على الـ @ وبناخد الجزء الأول والتاني */
    const [localPart, domainPart] = email.split("@");

    /* بنتأكد إن في حاجة قبل الـ @ */
    if (!localPart || localPart.length < 1) {
      setErrorMsg("لازم تكتب حاجة قبل الـ @");
      return false;
    }

    /* بنتأكد إن في حاجة بعد الـ @ */
    if (!domainPart || domainPart.length < 1) {
      setErrorMsg("لازم تكتب حاجة بعد الـ @");
      return false;
    }

    /* بنتأكد إن في نقطة في الجزء بعد الـ @ */
    if (!domainPart.includes(".")) {
      setErrorMsg("لازم يكون في نقطة بعد الـ @، زي gmail.com");
      return false;
    }

    /* بنقسم الدومين على النقطة وبناخد الجزء الأخير */
    const domainExtension = domainPart.split(".").pop();

    /* بنتأكد إن في حاجة بعد النقطة زي com أو net */
    if (!domainExtension || domainExtension.length < 2) {
      setErrorMsg("لازم يكون في حاجة بعد النقطة، زي .com أو .net");
      return false;
    }

    return true;
  };

  /* الفانكشن دي بتبعت البيانات الجديدة للسيرفر */
  const handleEdit = async () => {
    setErrorMsg("");
    setSuccessMsg("");

    /* لو الـ validation فشل، نوقف من غير ما نبعت للسيرفر */
    if (!validate()) return;

    setLoading(true);

    try {
      await apiRequest(`/users/${userId}`, {
        method: "PUT",
        body: JSON.stringify({
          name,
          email,
          /* السيرفر بيطلب الـ role بحروف صغيرة */
          role: initialRole?.toLowerCase() || "user",
        }),
      });

      setSuccessMsg("Saved!");

      /* بنبلّغ SeeAll إن التعديل نجح علشان تحدّث الكارد في الشاشة */
      if (onEditSuccess) {
        onEditSuccess({ id: userId, name, email, role: initialRole });
      }

      /* بعد ١.٥ ثانية بنقفل الفورم تلقائياً */
      setTimeout(() => {
        setIsEditing(false);
        setSuccessMsg("");
      }, 1500);

    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-1 flex-1">

      {/* لما isEditing = false بنعرض زرار Edit بس */}
      {!isEditing ? (
        <button
          onClick={() => setIsEditing(true)}
          className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
        >
          Edit
        </button>
      ) : (
        /* لما isEditing = true بنعرض الفورم */
        <div className="flex flex-col gap-2 bg-slate-800 p-3 rounded-xl border border-slate-700">

          {/* رسايل الغلط والنجاح */}
          {errorMsg && <p className="text-red-400 text-xs">{errorMsg}</p>}
          {successMsg && <p className="text-green-400 text-xs">{successMsg}</p>}

          {/* خانة الاسم الجديد */}
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="bg-slate-900 border border-slate-700 text-white text-xs px-3 py-1.5 rounded-lg placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />

          {/* خانة الإيميل الجديد */}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="bg-slate-900 border border-slate-700 text-white text-xs px-3 py-1.5 rounded-lg placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />

          <div className="flex gap-2">
            {/* زرار الحفظ */}
            <button
              onClick={handleEdit}
              disabled={loading}
              className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-xs py-1.5 rounded-lg transition-all"
            >
              {loading ? "Saving..." : "Save"}
            </button>

            {/* زرار الإلغاء، بيقفل الفورم ومسح الغلط */}
            <button
              onClick={() => { setIsEditing(false); setErrorMsg(""); }}
              className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-300 text-xs py-1.5 rounded-lg transition-all"
            >
              Cancel
            </button>
          </div>

        </div>
      )}
    </div>
  );
}