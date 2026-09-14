# MediCare — Java Spring Boot REST API Backend

This is the production-ready Java Spring Boot backend for the **MediCare Doctor Appointment System**.

---

## 🚀 How to Run the Java Backend

### Option 1: Using Maven Command Line (Recommended)

1. Open a terminal / command prompt in this directory:
   ```bash
   cd c:\xampp\htdocs\doctor\backend
   ```

2. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```
   *(Or if using Maven wrapper: `mvnw spring-boot:run`)*

3. The server starts at: **`http://localhost:8080`**
4. Database Console (H2): **`http://localhost:8080/h2-console`**  
   - JDBC URL: `jdbc:h2:mem:medicaredb`
   - User Name: `sa`
   - Password: *(leave blank)*

---

### Option 2: Using IntelliJ IDEA / Eclipse / VS Code

1. Open your IDE (IntelliJ IDEA, Eclipse, or VS Code).
2. Click **Open** or **Import Project** and select the `c:\xampp\htdocs\doctor\backend` folder.
3. Choose **Maven Project**.
4. Right-click `com.medicare.MedicareApplication.java` $\rightarrow$ Click **Run 'MedicareApplication'**.

---

## 🔗 How to Connect the Frontend to This Java Backend

In your frontend code:
Open file: `c:\xampp\htdocs\doctor\js\services\api.js`

Change line 12:
```javascript
const API_CONFIG = {
  BASE_URL: 'http://localhost:8080/api/v1',
  USE_BACKEND_SERVER: true, // <-- SET THIS TO TRUE!
  SIMULATED_LATENCY_MS: 80
};
```

When `USE_BACKEND_SERVER: true`, every click, search, login, and appointment booking in the browser sends **real HTTP REST requests to your Java Spring Boot server on port 8080**!

---

## 📡 REST API Endpoints Provided

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/v1/auth/login` | Authenticate patient/doctor/admin with JWT |
| `POST` | `/api/v1/auth/register` | Register new patient account |
| `GET` | `/api/v1/doctors` | List doctors (with `?specialty=&mode=&search=` filters) |
| `GET` | `/api/v1/doctors/{id}` | Doctor profile details |
| `GET` | `/api/v1/doctors/{id}/slots` | Real-time slots for a date (checks booked slots) |
| `PATCH` | `/api/v1/doctors/{id}/status` | Activate/Deactivate doctor |
| `POST` | `/api/v1/appointments` | Book appointment (**Enforces Online vs Offline doctor rule**) |
| `GET` | `/api/v1/appointments` | List appointments (filter by `patientId`, `doctorId`, `status`) |
| `PATCH` | `/api/v1/appointments/{id}/status` | Update status (`Upcoming`, `Completed`, `Cancelled`, `No-show`) |
| `GET` | `/api/v1/admin/analytics/summary` | KPIs and summary for admin dashboard |

---

## 🗄️ Optional: Connecting to XAMPP MySQL

By default, the backend runs an in-memory database (H2) so it starts instantly without needing any configuration.  
To connect to your **XAMPP MySQL**:

1. In XAMPP Control Panel, start **MySQL**.
2. Open `backend/src/main/resources/application.properties`.
3. Uncomment the MySQL lines:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/medicare_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
   spring.datasource.username=root
   spring.datasource.password=
   spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
   ```
