/* ده الملف اللي بيتكلم مع السيرفر بدل كل الملفات التانية */
const BASE_URL = "https://theway4business.27lashabab.com/api";

/* الفانكشن دي بتبعت طلبات للسيرفر وبترجعلنا البيانات */
export async function apiRequest(endpoint, options = {}) {
  /* بنجيب التوكن من المتصفح علشان السيرفر يعرف مين إحنا */
  const token = localStorage.getItem("token");

  /* بنبعت الطلب للسيرفر ونضيف التوكن والهيدرز تلقائياً */
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      /* بنقول للسيرفر إن البيانات اللي بعتناها JSON */
      "Content-Type": "application/json",
      /* لو في توكن نضيفه، لو مفيش نسيبه */
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  /* بنقرأ الرد كـ text الأول علشان نتأكد إنه مش فاضي */
  const text = await res.text();
  let data = {};

  if (text) {
    try {
      /* بنحوّل الـ text لـ object نقدر نشتغل بيه */
      data = JSON.parse(text);
    } catch {
      /* لو السيرفر بعت حاجة مش JSON، بنرمي error واضح */
      throw new Error("Server returned invalid response");
    }
  }

  /* لو السيرفر قال إن التوكن انتهى، نمسحه ونرجع للوجين */
  if (res.status === 401) {
    localStorage.removeItem("token");
    window.location.href = "/login";
    throw new Error("Session expired. Please login again.");
  }

  /* لو السيرفر مش راضي بأي سبب، بنرمي error بالرسالة بتاعته */
  if (!res.ok) {
    throw new Error(
      data.message || data.error || `Request failed (${res.status})`,
    );
  }

  /* لو كل حاجة تمام، بنرجع البيانات */
  return data;
}
