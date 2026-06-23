// DeleteUserButton.jsx
import { useState } from "react";

export default function DeleteUserButton({
  userId,
  userName,
  onDeleteSuccess,
}) {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleDelete = async () => {
    if (!userId) {
      setErrorMsg("User ID not found");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete the user: ${userName || "This user"}?`,
    );
    if (!confirmDelete) return;

    const token = localStorage.getItem("token");
    if (!token) {
      setErrorMsg("You must log in as an admin");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const res = await fetch(
        `https://theway4business.27lashabab.com/api/users/${userId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const text = await res.text();
      let data = {};
      if (text) data = JSON.parse(text);

      if (!res.ok) {
        throw new Error(data.message || "User deletion failed");
      }

      setSuccessMsg("User successfully deleted");

      // ✅ ده هو الإضافة — بنستدعي الـ callback بعد نجاح الحذف
      if (onDeleteSuccess) {
        onDeleteSuccess(userId);
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      {errorMsg && <p className="text-red-500 text-sm font-bold">{errorMsg}</p>}
      {successMsg && (
        <p className="text-green-600 text-sm font-bold">{successMsg}</p>
      )}
      <button
        onClick={handleDelete}
        disabled={loading}
        className="bg-red-600 text-white px-4 py-1.5 rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-400 text-sm font-medium"
      >
        {loading ? "Deleting..." : "Delete"}
      </button>
    </div>
  );
}
