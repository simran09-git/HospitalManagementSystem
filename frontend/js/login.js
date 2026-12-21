/* =====================================
   SIDDHI LIFECARE
   SECURE FRONTEND LOGIN SYSTEM
===================================== */

const form = document.getElementById("loginForm");
const password = document.getElementById("password");
const eye = document.getElementById("showPassword");


// =====================================
// SHOW / HIDE PASSWORD
// =====================================

if (eye) {
    eye.onclick = function () {

        if (password.type === "password") {
            password.type = "text";

            eye.classList.replace(
                "fa-eye",
                "fa-eye-slash"
            );

        } else {
            password.type = "password";

            eye.classList.replace(
                "fa-eye-slash",
                "fa-eye"
            );
        }
    };
}


// =====================================
// LOGIN SYSTEM
// =====================================

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const pass = password.value;

    const loginError = document.getElementById("error");

    if (loginError) {
        loginError.innerHTML = "";
    }

    if (!email || !pass) {
        if (loginError) {
            loginError.innerHTML = "Please enter email and password.";
        }
        return;
    }

    try {

        // =====================================
        // ADMIN LOGIN
        // =====================================

        const adminResponse = await fetch(
            "http://localhost:5000/api/auth/admin-login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: pass
                })
            }
        );

        const adminResult = await adminResponse.json();

        if (adminResponse.ok) {

            localStorage.setItem("token", adminResult.token);

            localStorage.setItem("role", "admin");

            localStorage.setItem(
                "currentUser",
                JSON.stringify(adminResult.admin)
            );

            window.location.href = "admin/admin-dashboard.html";
            return;
        }


        // =====================================
        // DOCTOR LOGIN
        // =====================================

        const doctorResponse = await fetch(
            "http://localhost:5000/api/auth/doctor-login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: pass
                })
            }
        );

        const doctorResult = await doctorResponse.json();

        if (doctorResponse.ok) {

            localStorage.setItem("role", "doctor");

            localStorage.setItem(
                "currentUser",
                JSON.stringify(doctorResult.doctor)
            );

            window.location.href = "doctor/doctor-dashboard.html";
            return;
        }


        // =====================================
        // PATIENT LOGIN
        // =====================================

        const patientResponse = await fetch(
            "http://localhost:5000/api/auth/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: pass
                })
            }
        );

        const patientResult = await patientResponse.json();

        if (patientResponse.ok) {

            localStorage.setItem("role", "patient");

            localStorage.setItem(
                "patient",
                JSON.stringify(patientResult.patient)
            );

            localStorage.setItem(
                "currentUser",
                JSON.stringify(patientResult.patient)
            );

            window.location.href = "patient/dashboard.html";
            return;
        }


        // =====================================
        // INVALID LOGIN
        // =====================================

        if (loginError) {
            loginError.innerHTML = "Invalid Email or Password";
        }

    } catch (error) {

        console.error("Login Error:", error);

        alert("Server Connection Failed. Please check your backend server.");

    }

});