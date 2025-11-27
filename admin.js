if(localStorage.getItem("userType") !== "admin"){
    alert("🚫 غير مصرح بالدخول!");
    location.href = "index.html"; // يرجع للصفحة الرئيسية
}

// أزرار للتفاعل لاحقًا بعد الربط بقاعدة البيانات

document.querySelector(".add-btn").addEventListener("click", () => {
  alert("🚀 سيتم فتح نموذج إضافة مشروع جديد");
});

document.querySelectorAll(".btn-edit").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("✏️ سيتم تعديل المشروع قريبًا");
  });
});

document.querySelectorAll(".btn-delete").forEach(btn => {
  btn.addEventListener("click", () => {
    if (confirm("⚠️ هل تريد حذف المشروع؟")) {
      alert("🗑 تم حذف المشروع (تطبيق وهمي الآن)");
    }
  });
});
