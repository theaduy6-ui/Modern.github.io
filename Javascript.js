// ==========================
// DARK / LIGHT MODE
// ==========================

if (!localStorage.getItem("adminLoggedIn")) {
  window.location.replace("login.html");
}

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  themeToggle.textContent = isDark ? "☀️" : "🌙";

  localStorage.setItem(
    "theme",
    isDark ? "dark" : "light"
  );

});


// ==========================
// MOBILE SIDEBAR
// ==========================

const mobileMenu = document.getElementById("mobileMenu");
const sidebar = document.getElementById("sidebar");

mobileMenu.addEventListener("click", () => {

  sidebar.classList.toggle("show");

});


// ==========================
// MENU ACTIVE
// ==========================

const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(item => {

  item.addEventListener("click", function(e) {

    e.preventDefault();

    menuItems.forEach(menu => {
      menu.classList.remove("active");
    });

    this.classList.add("active");

  });

});


// ==========================
// SEARCH ORDERS
// ==========================

const searchInput = document.getElementById("searchInput");
const ordersTable = document.getElementById("ordersTable");

searchInput.addEventListener("input", () => {

  const searchValue =
    searchInput.value.toLowerCase();

  const rows =
    ordersTable.querySelectorAll("tr");

  rows.forEach(row => {

    const text =
      row.textContent.toLowerCase();

    row.style.display =
      text.includes(searchValue)
        ? ""
        : "none";

  });

});


// ==========================
// CHART PERIOD
// ==========================

const periodSelect =
  document.getElementById("periodSelect");

periodSelect.addEventListener("change", () => {

  const bars =
    document.querySelectorAll(".bar");

  if (periodSelect.value === "Last 12 Months") {

    bars.forEach((bar, index) => {

      const values = [
        35, 45, 50, 58,
        63, 70, 68
      ];

      bar.style.height =
        values[index] + "%";

    });

  }

  else if (periodSelect.value === "This Year") {

    bars.forEach((bar, index) => {

      const values = [
        40, 55, 62, 71,
        75, 85, 95
      ];

      bar.style.height =
        values[index] + "%";

    });

  }

  else {

    const values = [
      45, 62, 52, 78,
      67, 88, 96
    ];

    bars.forEach((bar, index) => {

      bar.style.height =
        values[index] + "%";

    });

  }

});


// ==========================
// ADD NEW BUTTON
// ==========================

const addButton =
  document.querySelector(".primary-btn");

addButton.addEventListener("click", () => {

  alert("Add New feature is ready!");

});


// ==========================
// NOTIFICATION
// ==========================

const notification =
  document.querySelector(".notification");

notification.addEventListener("click", () => {

  alert(
    "You have 1 new notifications."
  );

});


// ==========================
// UPGRADE BUTTON
// ==========================

const upgradeButton =
  document.querySelector(".upgrade-card button");

upgradeButton.addEventListener("click", () => {

  alert(
    "Upgrade Pro selected!"
  );

});

const logoutButton = document.getElementById("logoutButton");
if (logoutButton) {
  logoutButton.addEventListener("click", () => {
    localStorage.removeItem("adminLoggedIn");
    window.location.replace("login.html");
  });
}




