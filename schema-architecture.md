# Smart Clinic Management System – Architecture Design

## 1. Architecture Summary

The Smart Clinic Management System follows a three-tier web architecture consisting of the Presentation Tier, Application Tier, and Data Tier.

The application uses Spring Boot and supports both Spring MVC and REST APIs. Thymeleaf templates are used for rendering the Admin and Doctor dashboards, while REST APIs handle modules such as Appointments, Patient Dashboard, and Patient Records.

The application uses two databases. MySQL stores structured information such as Patients, Doctors, Appointments, and Admin records using Spring Data JPA. MongoDB stores flexible document-based information such as Prescriptions using Spring Data MongoDB.

All incoming requests are handled by controllers, which delegate business logic to the Service Layer. The Service Layer communicates with the appropriate repositories to retrieve or store data. The application returns dynamic HTML pages for MVC requests and JSON responses for REST API requests.

## 2. Numbered Flow of Data and Control

1. **User Interface Layer:** Users access the application through Admin Dashboard, Doctor Dashboard, Appointments, Patient Dashboard, or Patient Records. The dashboards use Thymeleaf, while API clients communicate through HTTP requests.

2. **Controller Layer:** Requests are received by the appropriate controller. Thymeleaf Controllers handle dashboard requests, while REST Controllers handle API requests and return JSON responses.

3. **Service Layer:** Controllers pass requests to the Service Layer. It handles business logic, validations, and workflows, such as checking doctor availability before scheduling appointments.

4. **Repository Layer:** The Service Layer communicates with MySQL Repositories or MongoDB Repository depending on the type of data being accessed.

5. **Database Access:** MySQL stores structured data, including patients, doctors, appointments, and admin records. MongoDB stores flexible prescription records.

6. **Model Binding:** Retrieved database information is mapped into Java model classes. MySQL uses JPA Entities annotated with `@Entity`, while MongoDB uses document models annotated with `@Document`.

7. **Application Models and Response:** The models are used to generate the final response. MVC Controllers pass data to Thymeleaf templates to render HTML pages, while REST Controllers serialize data into JSON and return it to API clients.
