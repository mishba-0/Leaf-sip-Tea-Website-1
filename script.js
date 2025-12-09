const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  mobileMenu.classList.toggle("flex");
});

// Order Button SweetAlert
document.querySelectorAll(".orderBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    Swal.fire({
      icon: "success",
      title: "Order Success",
      text: "Your tea has been added! 🍵",
      confirmButtonColor: '#A0522D',
      timer: 2500,
      timerProgressBar: true
    });
  });
});







const menuBt = document.getElementById("menuBtn");
const mobileMen = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  mobileMenu.classList.toggle("flex");
});
