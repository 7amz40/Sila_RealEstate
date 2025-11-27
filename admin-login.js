document.getElementById("loginAdminBtn").addEventListener("click", () => {
    
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    // 🔐 بيانات دخول مؤقتة حتى نربط قاعدة بيانات
    const correctEmail = "admin@sila.om";
    const correctPassword = "Sila2025";

    if(email === correctEmail && password === correctPassword){
        
        // 🟢 حفظ نوع الحساب كـ (مشغل/أدمن)
        localStorage.setItem("userType", "admin");

        // ☑️ تحويل إلى لوحة المشغل
        location.href = "admin.html";

    } else {
        alert("❌ بيانات الدخول غير صحيحة");
    }

});
