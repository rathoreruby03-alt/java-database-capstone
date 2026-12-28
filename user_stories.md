<img width="1840" height="842" alt="image" src="https://github.com/user-attachments/assets/d4f6a0da-7551-4ea3-bbc8-9946d1de509f" /># User Stories

## User Story Template

**Title:**
_As a [user role], I want [feature/goal], so that [reason]._

**Acceptance Criteria:**
1. [Criteria 1]
2. [Criteria 2]
3. [Criteria 3]

**Priority:** [High/Medium/Low]
**Story Points:** [Estimated Effort in Points]
**Notes:**
- [Additional information or edge cases]

---

## Admin User Stories

## Admin User Stories

### 1. Admin Login

**Title:** As an admin, I want to log in using my username and password, so that I can securely access the clinic management system.

**Acceptance Criteria:**
1. The admin can enter a username and password.
2. The system validates the entered credentials.
3. Successful login redirects the admin to the dashboard.
4. Invalid credentials display an appropriate error message.

**Priority:** High  
**Story Points:** 3

**Notes:**
- Passwords must be stored securely.
- Only authorized administrators can access the admin dashboard.

---

### 2. Admin Logout

**Title:** As an admin, I want to log out of the system, so that my account remains secure when I finish using it.

**Acceptance Criteria:**
1. A logout option is available on the admin dashboard.
2. Selecting logout terminates the admin session.
3. The admin is redirected to the login page.
4. The admin cannot access protected pages without logging in again.

**Priority:** High  
**Story Points:** 2

**Notes:**
- The session or authentication token must be invalidated.

---

### 3. Add Doctors

**Title:** As an admin, I want to add doctors to the clinic system, so that patients can view available doctors and book appointments.

**Acceptance Criteria:**
1. The admin can enter a doctor's name, specialization, and contact information.
2. The system validates the required information.
3. The doctor profile is saved successfully.
4. The newly added doctor appears in the doctor list.

**Priority:** High  
**Story Points:** 5

**Notes:**
- Required fields must not be empty.
- Duplicate doctor records should be handled appropriately.

---

### 4. Delete Doctor Profile

**Title:** As an admin, I want to delete or deactivate a doctor profile, so that unavailable doctors are no longer shown for new appointments.

**Acceptance Criteria:**
1. The admin can select a doctor profile.
2. The system asks for confirmation before deletion or deactivation.
3. The doctor is removed from the list of doctors available for new bookings.
4. Existing appointment records remain accessible.

**Priority:** High  
**Story Points:** 3

**Notes:**
- Prefer deactivation or soft deletion when existing appointment history must be preserved.

---

### 5. Generate Monthly Appointment Statistics

**Title:** As an admin, I want to generate monthly appointment statistics using a MySQL stored procedure, so that I can track clinic usage.

**Acceptance Criteria:**
1. The system provides a way to run the monthly appointment statistics procedure.
2. The stored procedure counts appointments grouped by month and year.
3. The results are displayed to the admin.
4. The statistics reflect the appointment records stored in the database.

**Priority:** Medium  
**Story Points:** 5

**Notes:**
- Use a MySQL stored procedure.
- Group results by both month and year to distinguish different years.

## Patient User Stories

### 1. View Available Doctors

**Title:** As a visitor, I want to view available doctors without logging in, so that I can choose a doctor before creating an account.

**Acceptance Criteria:**
1. Visitors can access the doctor list without authentication.
2. The system displays doctor names and specializations.
3. Visitors cannot access private doctor or patient information.

**Priority:** High  
**Story Points:** 3

**Notes:**
- Only active doctors should appear.

---

### 2. Patient Sign Up

**Title:** As a visitor, I want to register using my email and password, so that I can book doctor appointments.

**Acceptance Criteria:**
1. The visitor can enter their registration details.
2. The system validates the email and password.
3. The system prevents duplicate email registrations.
4. A successful registration creates a patient account.

**Priority:** High  
**Story Points:** 5

**Notes:**
- Passwords must be stored securely.

---

### 3. Patient Login

**Title:** As a patient, I want to log in using my credentials, so that I can manage my appointments.

**Acceptance Criteria:**
1. The patient can enter their email and password.
2. The system validates the credentials.
3. Successful login redirects the patient to their dashboard.
4. Invalid credentials display an error message.

**Priority:** High  
**Story Points:** 3

**Notes:**
- Only authenticated patients can access their personal dashboard.

---

### 4. Patient Logout

**Title:** As a patient, I want to log out of my account, so that my personal information remains secure.

**Acceptance Criteria:**
1. A logout option is available on the patient dashboard.
2. Selecting logout terminates the session.
3. The patient is redirected to the login page.
4. Protected pages cannot be accessed without logging in again.

**Priority:** High  
**Story Points:** 2

**Notes:**
- The authentication session or token must be invalidated.

---

### 5. Book a One-Hour Appointment

**Title:** As a patient, I want to book a one-hour appointment with a doctor, so that I can receive medical consultation.

**Acceptance Criteria:**
1. The patient must be logged in to book an appointment.
2. The patient can select a doctor, date, and available time slot.
3. Each appointment has a duration of 60 minutes.
4. The system checks availability before confirming the booking.
5. The system prevents overlapping appointments.
6. A successful booking displays a confirmation.

**Priority:** High  
**Story Points:** 8

**Notes:**
- Patients should only see available appointment slots.
- The system must prevent double booking.

---

### 6. View Upcoming Appointments

**Title:** As a patient, I want to view my upcoming appointments, so that I can keep track of my scheduled consultations.

**Acceptance Criteria:**
1. The patient can access an upcoming appointments section.
2. The system displays appointment date, time, doctor, and status.
3. Only appointments belonging to the logged-in patient are displayed.

**Priority:** High  
**Story Points:** 3

**Notes:**
- Patients must not be able to view another patient's appointments.

---

## Doctor User Stories

### 1. Doctor Login

**Title:** As a doctor, I want to log in using my credentials, so that I can access my appointment information.

**Acceptance Criteria:**
1. The doctor can enter their login credentials.
2. The system validates the credentials.
3. Successful login redirects the doctor to their dashboard.
4. Invalid credentials display an error message.

**Priority:** High  
**Story Points:** 3

**Notes:**
- Only authorized doctors can access the doctor dashboard.

---

### 2. Doctor Logout

**Title:** As a doctor, I want to log out of the system, so that my account remains secure.

**Acceptance Criteria:**
1. A logout option is available on the doctor dashboard.
2. Selecting logout terminates the session.
3. The doctor is redirected to the login page.
4. Protected pages require authentication.

**Priority:** High  
**Story Points:** 2

**Notes:**
- The authentication session or token must be invalidated.

---

### 3. View Appointment Calendar

**Title:** As a doctor, I want to view my appointment calendar, so that I can manage my daily and upcoming consultations.

**Acceptance Criteria:**
1. The doctor can access an appointment calendar.
2. The calendar displays scheduled appointments.
3. Each appointment shows the date, time, and patient information.
4. The doctor can view appointments in an organized calendar format.

**Priority:** High  
**Story Points:** 5

**Notes:**
- Doctors should only see their own appointments.

---

### 4. Manage Doctor Availability

**Title:** As a doctor, I want to mark myself unavailable during specific dates or time slots, so that patients can only book appointments when I am available.

**Acceptance Criteria:**
1. The doctor can select dates and time slots as unavailable.
2. The system saves the availability changes.
3. Unavailable slots are excluded from patient booking options.
4. Existing appointments are not silently deleted when availability changes.

**Priority:** High  
**Story Points:** 5

**Notes:**
- The system should handle conflicts with already-booked appointments.

---

### 5. Update Doctor Profile

**Title:** As a doctor, I want to update my specialization and contact information, so that my profile remains accurate.

**Acceptance Criteria:**
1. The doctor can access their profile.
2. The doctor can update specialization and contact details.
3. The system validates the updated information.
4. Changes are saved and displayed in the doctor profile.

**Priority:** Medium  
**Story Points:** 3

**Notes:**
- Only the logged-in doctor can update their own profile.

---

### 6. View Patient Details for Upcoming Appointments

**Title:** As a doctor, I want to view patient details for my upcoming appointments, so that I can prepare for consultations.

**Acceptance Criteria:**
1. The doctor can select an upcoming appointment.
2. The system displays the associated patient's permitted details.
3. The doctor can view relevant appointment information.
4. The doctor cannot access patient records unrelated to their authorized appointments.

**Priority:** High  
**Story Points:** 5

**Notes:**
- Patient information must be protected through role-based access control.
