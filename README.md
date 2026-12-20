# 🚗 WebOfCar – Car Rental Management System

WebOfCar is a Java-based web application developed using **Java Servlets, JSP, HTML, CSS, JavaScript, Oracle Database, and Apache Tomcat**.

The project provides a simple car rental platform where users can register, log in, view car-related information, make bookings, and submit contact information.

## 🛠️ Technologies Used

- Java
- Java Servlets
- JSP
- HTML5
- CSS3
- JavaScript
- Oracle Database
- JDBC
- Apache Tomcat 9
- Git & GitHub

## 📂 Project Structure

```text
WebOfCar/
├── src/
│   └── main/
│       ├── java/
│       │   └── com/vinod/main/
│       │       ├── BookingServlet.java
│       │       ├── ContactServlet.java
│       │       ├── DBConnection.java
│       │       ├── LoginServlet.java
│       │       └── RegisterServlet.java
│       │
│       └── webapp/
│           ├── index.html
│           ├── Register.html
│           ├── edit.jsp
│           ├── script.js
│           ├── Style.css
│           └── WEB-INF/
│               ├── lib/
│               └── web.xml
│
└── README.md
```

## ✨ Features

- User registration
- User login
- Car booking functionality
- Contact form
- Oracle database connectivity
- Servlet-based backend
- JSP pages
- Responsive web interface

## ⚙️ How to Run

### 1. Clone the repository

```bash
git clone https://github.com/vinodchavan9518/WebOfCar.git
```

### 2. Open the project

Open the project in **IntelliJ IDEA, Eclipse, or VS Code**.

### 3. Configure Java

Make sure Java is installed and configured.

### 4. Configure Apache Tomcat

This project uses **Apache Tomcat 9** because it uses the `javax.servlet` API.

### 5. Configure Oracle Database

Update the database connection details in:

```text
src/main/java/com/vinod/main/DBConnection.java
```

### 6. Deploy the application

Deploy the `src/main/webapp` application using Tomcat.

Example local URL:

```text
http://localhost:8087/WebOfCar/index.html
```

## 👨‍💻 Developer

**Vinod Chavan**

Java Full Stack Developer | Java | Spring Boot | React | Oracle

## 📌 Repository

GitHub:  
https://github.com/vinodchavan9518/WebOfCar
