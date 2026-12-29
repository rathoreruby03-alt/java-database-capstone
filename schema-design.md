# Smart Clinic Management System – Database Schema Design

## 1. Introduction

The Smart Clinic Management System uses a hybrid database architecture consisting of MySQL and MongoDB.

- **MySQL:** Stores structured and relational information such as patients, doctors, appointments, administrators, and doctor availability.
- **MongoDB:** Stores flexible document-based information such as prescriptions, medication details, and doctor notes.

This design supports data consistency, efficient data retrieval, and flexible storage for healthcare information.

---

## 2. MySQL Database Design

**Database Name:** `smart_clinic`

MySQL is used to store structured data with defined relationships, primary keys, foreign keys, and constraints.

### 2.1 Table: patients

Stores patient account and personal information.

| Column Name | Data Type | Constraints |
|---|---|---|
| patient_id | BIGINT | PRIMARY KEY, AUTO_INCREMENT |
| full_name | VARCHAR(100) | NOT NULL |
| email | VARCHAR(150) | NOT NULL, UNIQUE |
| password | VARCHAR(255) | NOT NULL |
| phone | VARCHAR(15) | UNIQUE |
| date_of_birth | DATE | NULL |
| gender | VARCHAR(20) | NULL |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**Design Decisions:**
- Each patient has a unique patient ID and email address.
- Passwords are stored as securely hashed values, not plain text.
- Email and phone format validation will be handled through application-level validation.

### 2.2 Table: doctors

Stores doctor profiles and professional information.

| Column Name | Data Type | Constraints |
|---|---|---|
| doctor_id | BIGINT | PRIMARY KEY, AUTO_INCREMENT |
| full_name | VARCHAR(100) | NOT NULL |
| email | VARCHAR(150) | NOT NULL, UNIQUE |
| password | VARCHAR(255) | NOT NULL |
| specialization | VARCHAR(100) | NOT NULL |
| phone | VARCHAR(15) | UNIQUE |
| is_active | BOOLEAN | NOT NULL, DEFAULT TRUE |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**Design Decisions:**
- Each doctor has a unique ID and email address.
- The is_active field allows administrators to deactivate doctors without deleting their appointment history.
- Doctor profile information can be updated when necessary.

### 2.3 Table: admin

Stores administrator account and authentication information.

| Column Name | Data Type | Constraints |
|---|---|---|
| admin_id | BIGINT | PRIMARY KEY, AUTO_INCREMENT |
| username | VARCHAR(50) | NOT NULL, UNIQUE |
| email | VARCHAR(150) | NOT NULL, UNIQUE |
| password | VARCHAR(255) | NOT NULL |
| role | VARCHAR(30) | NOT NULL, DEFAULT 'ADMIN' |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**Design Decisions:**
- Each administrator has a unique username and email address.
- Passwords are stored as secure password hashes.
- Only authorized administrators can access administrative functions.

### 2.4 Table: appointments

Stores appointment bookings between patients and doctors.

| Column Name | Data Type | Constraints |
|---|---|---|
| appointment_id | BIGINT | PRIMARY KEY, AUTO_INCREMENT |
| patient_id | BIGINT | NOT NULL, FOREIGN KEY |
| doctor_id | BIGINT | NOT NULL, FOREIGN KEY |
| appointment_date | DATE | NOT NULL |
| start_time | TIME | NOT NULL |
| end_time | TIME | NOT NULL |
| status | VARCHAR(30) | NOT NULL, DEFAULT 'SCHEDULED' |
| reason | VARCHAR(255) | NULL |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**Foreign Key Relationships:**
- `patient_id` references `patients(patient_id)`.
- `doctor_id` references `doctors(doctor_id)`.

**Design Decisions:**
- Each appointment belongs to one patient and one doctor.
- One patient can have multiple appointments.
- One doctor can manage multiple appointments.
- Appointment duration is one hour.
- The application checks doctor availability before confirming an appointment.
- The application prevents overlapping appointments.
- Past appointment records should be retained for medical and administrative history.

### 2.5 Table: doctor_availability

Stores doctor working hours and available appointment slots.

| Column Name | Data Type | Constraints |
|---|---|---|
| availability_id | BIGINT | PRIMARY KEY, AUTO_INCREMENT |
| doctor_id | BIGINT | NOT NULL, FOREIGN KEY |
| available_date | DATE | NOT NULL |
| start_time | TIME | NOT NULL |
| end_time | TIME | NOT NULL |
| is_available | BOOLEAN | NOT NULL, DEFAULT TRUE |

**Foreign Key Relationship:**
- `doctor_id` references `doctors(doctor_id)`.

**Design Decisions:**
- A doctor can have multiple available time slots.
- Patients can book appointments only during available slots.
- Doctors can mark specific dates or time slots as unavailable.
- Existing appointments should not be silently deleted when availability changes.

---

## 3. MySQL Entity Relationships

The following relationships are used in the Smart Clinic Management System:

1. **Patient to Appointment:** One-to-Many. One patient can book multiple appointments.
2. **Doctor to Appointment:** One-to-Many. One doctor can manage multiple appointments.
3. **Doctor to Availability:** One-to-Many. One doctor can have multiple availability records.
4. **Admin:** Administrators manage doctors and other administrative operations.

### Relationship Diagram

```text
PATIENTS                  DOCTORS
   |                         |
   | 1                       | 1
   |                         |
   | M                       | M
APPOINTMENTS          DOCTOR_AVAILABILITY
                             |
                             |
                           DOCTORS

ADMINS
   |
   | Administrative Management
   |
   v
SMART CLINIC SYSTEM
```

### Data Integrity and Deletion Rules

- Primary keys uniquely identify each database record.
- Foreign keys maintain relationships between tables.
- Patient and doctor records should preferably be deactivated instead of permanently deleted when appointment history exists.
- Appointment history should be retained for future reference.
- The application must validate appointment availability and prevent overlapping bookings.

---

## 4. MongoDB Collection Design

MongoDB is used to store flexible document-based information that may contain nested structures and arrays.

### Collection: prescriptions

The prescriptions collection stores prescription details associated with patient appointments.

### Example MongoDB Document

```json
{
  "_id": "65f123456789abcdef123456",
  "appointment_id": 1001,
  "patient_id": 101,
  "doctor_id": 201,
  "prescription_date": "2026-12-28",
  "diagnosis": "Seasonal allergy",
  "medications": [
    {
      "medicine_name": "Medicine A",
      "dosage": "10 mg",
      "frequency": "Once daily",
      "duration": "5 days",
      "instructions": "Take after food"
    },
    {
      "medicine_name": "Medicine B",
      "dosage": "5 mg",
      "frequency": "Twice daily",
      "duration": "3 days",
      "instructions": "Take with water"
    }
  ],
  "doctor_notes": {
    "advice": "Avoid known allergens",
    "follow_up_required": true,
    "follow_up_date": "2027-01-05"
  },
  "tags": [
    "allergy",
    "follow-up"
  ],
  "created_at": "2026-12-28T10:30:00Z"
}
```

### MongoDB Design Decisions

1. Each prescription is stored as an individual document.
2. Medication information is stored in an array because one prescription can contain multiple medicines.
3. Doctor notes are stored as a nested document to support flexible information.
4. Patient, doctor, and appointment IDs reference the corresponding MySQL records.
5. Complete patient records are not duplicated in MongoDB, reducing unnecessary data duplication.
6. MongoDB allows additional prescription fields to be introduced without changing a fixed relational table structure.

---

## 5. Database Design Considerations

1. **Data Integrity:** Primary keys, foreign keys, unique constraints, and NOT NULL constraints help maintain accurate data.
2. **Security:** Passwords are stored using secure hashing.
3. **Scalability:** MySQL handles structured relational data, while MongoDB supports flexible document-based information.
4. **Appointment Management:** Application-level validation checks doctor availability and prevents overlapping appointments.
5. **Data Retention:** Historical appointments are retained rather than automatically deleted when a patient or doctor account is deactivated.
6. **Database Integration:** Spring Data JPA is used for MySQL, while Spring Data MongoDB is used for prescription documents.

---

## 6. Conclusion

The Smart Clinic Management System uses MySQL for structured relational information and MongoDB for flexible prescription documents.

The database design establishes the foundation for future Java JPA entity models, MongoDB document models, repository integration, and CRUD operations.
