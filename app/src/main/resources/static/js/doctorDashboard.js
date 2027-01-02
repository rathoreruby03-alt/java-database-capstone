
import { getAllAppointments } from "./services/appointmentRecordService.js";
import { createPatientRow } from "./components/patientRows.js";

// Get the table body
const tableBody = document.getElementById("patientTableBody");

// Initialize today's date in local YYYY-MM-DD format
function getTodayDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

let selectedDate = getTodayDate();
let token = localStorage.getItem("token");
let patientName = "null";

// Load appointments and attach event listeners
document.addEventListener("DOMContentLoaded", () => {

    const searchBar = document.getElementById("searchBar");
    const todayButton = document.getElementById("todayAppointments");
    const datePicker = document.getElementById("appointmentDate");

    if (datePicker) {
        datePicker.value = selectedDate;
    }

    // Search appointments by patient name
    if (searchBar) {
        searchBar.addEventListener("input", () => {
            const searchValue = searchBar.value.trim();

            patientName = searchValue ? searchValue : "null";
            loadAppointments();
        });
    }

    // Show today's appointments
    if (todayButton) {
        todayButton.addEventListener("click", () => {
            selectedDate = getTodayDate();

            if (datePicker) {
                datePicker.value = selectedDate;
            }

            loadAppointments();
        });
    }

    // Filter appointments by selected date
    if (datePicker) {
        datePicker.addEventListener("change", () => {
            selectedDate = datePicker.value;

            if (selectedDate) {
                loadAppointments();
            }
        });
    }

    // Load the dashboard
    if (typeof renderContent === "function") {
        renderContent();
    }

    loadAppointments();
});

// Fetch and display appointments
async function loadAppointments() {

    if (!tableBody) {
        console.error("Patient table body not found.");
        return;
    }

    if (!token) {
        tableBody.innerHTML =
            `<tr><td colspan="5">Please log in again.</td></tr>`;
        return;
    }

    try {
        const appointments = await getAllAppointments(
            selectedDate,
            patientName,
            token
        );

        // Clear previous records
        tableBody.innerHTML = "";

        // Handle empty appointment list
        if (!appointments || appointments.length === 0) {
            tableBody.innerHTML =
                `<tr><td colspan="5" class="noPatientRecord">
                    No Appointments found for today.
                </td></tr>`;
            return;
        }

        // Create a row for each appointment
        appointments.forEach((appointment) => {

            const patient = {
                id: appointment.patient.id,
                name: appointment.patient.name,
                phone: appointment.patient.phone,
                email: appointment.patient.email
            };

            const appointmentId = appointment.id;
            const doctorId = appointment.doctor.id;

            const row = createPatientRow(
                patient,
                appointmentId,
                doctorId
            );

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.error("Error loading appointments:", error);

        tableBody.innerHTML =
            `<tr><td colspan="5" class="noPatientRecord">
                Error loading appointments. Try again later.
            </td></tr>`;
    }
}
