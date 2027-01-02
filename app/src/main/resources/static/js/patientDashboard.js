import { getDoctors, filterDoctors } from "./services/doctorServices.js";
import { openModal } from "./components/modals.js";
import { createDoctorCard } from "./components/doctorCard.js";
import { patientSignup, patientLogin } from "./services/patientServices.js";

// Initialize dashboard after the DOM is loaded
document.addEventListener("DOMContentLoaded", () => {

    loadDoctorCards();

    // Patient signup modal
    const signupBtn = document.getElementById("patientSignup")
        || document.getElementById("signupBtn");

    if (signupBtn) {
        signupBtn.addEventListener("click", () => {
            openModal("patientSignup");
        });
    }

    // Patient login modal
    const loginBtn = document.getElementById("patientLogin")
        || document.getElementById("loginBtn");

    if (loginBtn) {
        loginBtn.addEventListener("click", () => {
            openModal("patientLogin");
        });
    }

    // Search and filter event listeners
    const searchBar = document.getElementById("searchBar");
    const filterTime = document.getElementById("filterTime");
    const filterSpecialty = document.getElementById("filterSpecialty");

    if (searchBar) {
        searchBar.addEventListener("input", filterDoctorsOnChange);
    }

    if (filterTime) {
        filterTime.addEventListener("change", filterDoctorsOnChange);
    }

    if (filterSpecialty) {
        filterSpecialty.addEventListener("change", filterDoctorsOnChange);
    }
});

// Fetch and display all doctors
async function loadDoctorCards() {
    try {
        const doctors = await getDoctors();
        renderDoctorCards(doctors);
    } catch (error) {
        console.error("Failed to load doctors:", error);

        const contentDiv = document.getElementById("content");
        if (contentDiv) {
            contentDiv.innerHTML = "<p>Unable to load doctors. Please try again later.</p>";
        }
    }
}
// Filter doctors using search and dropdown values
async function filterDoctorsOnChange() {
    try {
        const name = document.getElementById("searchBar")?.value.trim() || null;
        const time = document.getElementById("filterTime")?.value || null;
        const specialty = document.getElementById("filterSpecialty")?.value || null;

        const response = await filterDoctors(name, time, specialty);

        const doctors = Array.isArray(response)
            ? response
            : response?.doctors || [];

        renderDoctorCards(doctors);

    } catch (error) {
        console.error("Failed to filter doctors:", error);

        const contentDiv = document.getElementById("content");
        if (contentDiv) {
            contentDiv.innerHTML = "<p>An error occurred while filtering doctors.</p>";
        }
    }
}

// Render doctor cards
function renderDoctorCards(doctors) {
    const contentDiv = document.getElementById("content");

    if (!contentDiv) return;

    contentDiv.innerHTML = "";

    if (!doctors || doctors.length === 0) {
        contentDiv.innerHTML = "<p>No doctors found with the given filters.</p>";
        return;
    }

    doctors.forEach(doctor => {
        const card = createDoctorCard(doctor);
        contentDiv.appendChild(card);
    });
}

// Register a new patient
window.signupPatient = async function () {
    try {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const phone = document.getElementById("phone").value.trim();
        const address = document.getElementById("address").value.trim();

        if (!name || !email || !password || !phone || !address) {
            alert("Please fill in all fields.");
            return;
        }

        const data = { name, email, password, phone, address };
        const result = await patientSignup(data);

        if (result.success) {
            alert(result.message);
            document.getElementById("modal").style.display = "none";
            window.location.reload();
        } else {
            alert(result.message);
        }

    } catch (error) {
        console.error("Signup failed:", error);
        alert("An error occurred while signing up.");
    }
};
// Patient login
window.loginPatient = async function () {
    try {
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (!email || !password) {
            alert("Please enter your email and password.");
            return;
        }

        const data = { email, password };
        const response = await patientLogin(data);

        if (response.ok) {
            const result = await response.json();

            // Save token before redirecting
            localStorage.setItem("token", result.token);
            selectRole("loggedPatient");

            // Explicit redirect because the current render.js
            // has an issue in its loggedPatient condition.
            window.location.href = "/pages/loggedPatientDashboard.html";

        } else {
            alert("Invalid credentials!");
        }

    } catch (error) {
        console.error("Patient login failed:", error);
        alert("Failed to log in. Please try again.");
    }
};
