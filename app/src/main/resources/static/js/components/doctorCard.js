
import { deleteDoctor } from "../services/doctorServices.js";
import { getPatientData } from "../services/patientServices.js";

export function createDoctorCard(doctor) {
    //Create main card
    const card = document.createElement("div");
    card.classList.add("doctor-card");
    //Get  the user's role
    const role = localStorage.getItem("userRole");
    
    const infoDiv = document.createElement("div");
    infoDiv.classList.add("doctor-info");

    const name = document.createElement("h3");
    name.textContent = doctor.name;

    const specialization = document.createElement("p");
    specialization.textContent = `Specialization: ${doctor.specialty}`;

    const email = document.createElement("p");
    email.textContent = `Email: ${doctor.email}`;

    const availability = document.createElement("p");
    availability.textContent =
        `Availability: ${
            Array.isArray(doctor.availableTimes)
                ? doctor.availableTimes.join(", ")
                : doctor.availableTimes
        }`;


    infoDiv.appendChild(name);
    infoDiv.appendChild(specialization);
    infoDiv.appendChild(email);
    infoDiv.appendChild(availability);

    
    const actionsDiv = document.createElement("div");
    actionsDiv.classList.add("card-actions");

    // Admin: Delete doctor
    if (role === "admin") {

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Delete";

        removeBtn.addEventListener("click", async () => {

            const confirmDelete = confirm(
                `Are you sure you want to delete Dr. ${doctor.name}?`
            );

            if (!confirmDelete) return;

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
    
        bookNow.addEventListener("click", () => {
            alert("Appointment booking functionality is not implemented yet.");
        });
    
        actionsDiv.appendChild(bookNow);
    }
    //Final Card Assembly
    card.appendChild(infoDiv);
    card.appendChild(actionsDiv);

    return card;
}
