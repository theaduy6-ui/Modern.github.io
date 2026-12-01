const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email =
            document.getElementById("email").value;

        const password =
            document.getElementById("password").value;

        const error =
            document.getElementById("loginError");


        if (
            email === "admin@example.com" &&
            password === "123456"
        ) {

            localStorage.setItem(
                "adminLoggedIn",
                "true"
            );

            localStorage.setItem(
                "adminUser",
                JSON.stringify({
                    name: "Admin User",
                    email: email,
                    role: "Administrator"
                })
            );

            window.location.href = "index.html";

        } else {

            error.textContent =
                "Invalid email or password.";

        }

    });

}