
function renderHeader() {
    const headerDiv = document.getElementById("header");

    if (!headerDiv) {
        return;
    }

    // Clear session when visiting the homepage
    if (window.location.pathname.endsWith("/")) {
        localStorage.removeItem("userRole");
        localStorage.removeItem("token");
    }

    // Get role and token
    const role = localStorage.getItem("userRole");
    const token = localStorage.getItem("token");

    // Check for invalid session
    if (
        (role === "loggedPatient" ||
         role === "admin" ||
         role === "doctor") && !token
    ) {
        localStorage.removeItem("userRole");
        alert("Session expired or invalid login. Please log in again.");
        window.location.href = "/";
        return;
    }

    let headerContent = "";

    // Admin header
    if (role === "admin") {
        headerContent = `
            <header class="header">
                <h2>Clinic Management System</h2>
                <nav>
                    <button
                        id="addDocBtn"
                        class="adminBtn"
                        onclick="openModal('addDoctor')">
                        Add Doctor
                    </button>
                    <a href="#" id="logoutBtn">Logout</a>
                </nav>
            </header>
        `;
    }

    // Doctor header
    else if (role === "doctor") {
        headerContent = `
            <header class="header">
                <h2>Clinic Management System</h2>
                <nav>
                    <a href="/">Home</a>
                    <a href="#" id="logoutBtn">Logout</a>
                </nav>
            </header>
        `;
    }

    // Patient header (not logged in)
    else if (role === "patient") {
        headerContent = `
            <header class="header">
                <h2>Clinic Management System</h2>
                <nav>
                    <a href="#" id="loginBtn">Login</a>
                    <a href="#" id="signupBtn">Sign Up</a>
                </nav>
            </header>
        `;
    }

    // Logged-in patient header
    else if (role === "loggedPatient") {
        headerContent = `
            <header class="header">
                <h2>Clinic Management System</h2>
                <nav>
                    <a href="/">Home</a>
                    <a href="/pages/patientAppointments.html">Appointments</a>
                    <a href="#" id="logoutPatientBtn">Logout</a>
                </nav>
            </header>
        `;
    }

    headerDiv.innerHTML = headerContent;

    attachHeaderButtonListeners();
}

// Attach event listeners after creating the header
function attachHeaderButtonListeners() {

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", function (event) {
            event.preventDefault();
            logout();
        });
    }

    const logoutPatientBtn =
        document.getElementById("logoutPatientBtn");

    if (logoutPatientBtn) {
        logoutPatientBtn.addEventListener("click", function (event) {
            event.preventDefault();
            logoutPatient();
        });
    }
}

// Logout admin and doctor
function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");

    window.location.href = "/";
}

// Logout patient but retain patient role
function logoutPatient() {
    localStorage.removeItem("token");
    localStorage.setItem("userRole", "patient");

    window.location.href = "/pages/patientDashboard.html";
}

// Render header when the file loads
renderHeader();
