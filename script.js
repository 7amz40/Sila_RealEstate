document.querySelector(".cta").onclick = () => {
    alert("قريبًا سيتم فتح باب الاستثمار 🎉");
};
document.querySelectorAll(".small-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        alert("سيتم تحويلك لصفحة الاستثمار قريبًا 🚀");
    });
});
function showSignUp() {
    document.getElementById("login-box").classList.add("hidden");
    document.getElementById("signup-box").classList.remove("hidden");
}

function showLogin() {
    document.getElementById("signup-box").classList.add("hidden");
    document.getElementById("login-box").classList.remove("hidden");
}
function validateForm() {
    let name = document.getElementById("pName").value;
    let desc = document.getElementById("pDesc").value;
    let loc  = document.getElementById("pLocation").value;
    let cost = document.getElementById("pCost").value;
    let profit = document.getElementById("pProfit").value;
    let img = document.getElementById("pImage").value;

    if (!name || !desc || !loc || !cost || !profit || !img) {
        alert("⚠ يرجى تعبئة جميع الحقول");
        return false;
    }

    alert("🎉 تم استلام المشروع وسيتم مراجعته!");
    return true;
}

