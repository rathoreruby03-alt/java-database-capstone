
import { deleteDoctor } from "../services/doctorServices.js";
import { getPatientData } from "../services/patientServices.js";
import { showBookingOverlay } from "./modals.js";

export function createDoctorCard(doctor) {

    // Create the main card
    const card = document.createElement("div");
    card.classList.add("doctor-card");

    // Get the user's role
    const role = localStorage.getItem("userRole");

    // Create doctor information section
    const infoDiv = document.createElement("div");
    infoDiv.classList.add("doctor-info");

    const name = document.createElement("h3");
    name.textContent = doctor.name;

    const specialization = document.createElement("p");
    specialization.textContent = `Specialization: ${doctor.specialization}`;

    const email = document.createElement("p");
    email.textContent = `Email: ${doctor.email}`;

    const availability = document.createElement("p");
    availability.textContent =
        `Availability: ${
            Array.isArray(doctor.availableTimes)
                ? doctor.availableTimes.join(", ")
                : doctor.availableTimes
        }`;

    // Add doctor information to the information section
    infoDiv.appendChild(name);
    infoDiv.appendChild(specialization);
    infoDiv.appendChild(email);
    infoDiv.appendChild(availability);

    // Create action buttons container
    const actionsDiv = document.createElement("div");
    actionsDiv.classList.add("card-actions");

    // Admin: Delete button
    if (role === "admin") {

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Delete";

        removeBtn.addEventListener("click", async () => {

            const confirmDelete = confirm(
                `Are you sure you want to delete Dr. ${doctor.name}?`
            );

            if (!confirmDelete) {
                return;
            }

            try {
                const token = localStorage.getItem("token");

                await deleteDoctor(doctor.id, token);

                card.remove();

            } catch (error) {
                console.error("Error deleting doctor:", error);
                alert("Unable to delete doctor. Please try again.");
            }
        });

        actionsDiv.appendChild(removeBtn);
    }

    // Patient: Login required
    else if (role === "patient") {

        const bookNow = document.createElement("button");
        bookNow.textContent = "Book Now";

        bookNow.addEventListener("click", () => {
            alert("Patient needs to login first.");
        });

        actionsDiv.appendChild(bookNow);
    }

    // Logged-in patient: Book appointment
    else if (role === "loggedPatient") {

        const bookNow = document.createElement("button");
        bookNow.textContent = "Book Now";

        bookNow.addEventListener("click", async (e) => {

            try {
                const token = localStorage.getItem("token");

                const patientData = await getPatientData(token);

                showBookingOverlay(e, doctor, patientData);

            } catch (error) {
                console.error("Error fetching patient data:", error);
                alert("Unable to load patient information.");
            }
        });

        actionsDiv.appendChild(bookNow);
    }

    // Final card assembly
    card.appendChild(infoDiv);
    card.appendChild(actionsDiv);

    return card;
}
