# 🚀 SnapLink - Modern & Fast URL Shortener

> **Ultra-fast, secure, and modern URL shortening service built for high performance.**  
> *Developed as part of the 10-Hour Marathon challenge.*

---

## 🌟 Project Overview
**SnapLink** is a next-generation URL shortener designed with speed and user experience in mind. It leverages **Redis** for lightning-fast redirection and **PostgreSQL** for reliable data persistence. The frontend is built with **Next.js 14** and **Tailwind CSS**, offering a sleek, modern interface with real-time feedback.

## 🛠️ Tech Stack

### **Backend (Spring Boot)**
- **Java 17** & **Spring Boot 3+**
- **Spring Data JPA** (PostgreSQL Integration)
- **Spring Data Redis** (High-performance caching)
- **Lombok** (Boilerplate reduction)
- **Docker Support**

### **Frontend (Next.js)**
- **Next.js 14** (App Router)
- **TypeScript** & **React**
- **Tailwind CSS** (Modern styling)
- **Lucide React** (Beautiful icons)
- **Framer Motion** (Smooth animations)

### **Infrastructure**
- **PostgreSQL 15** (Primary Database)
- **Redis Alpine** (Caching Layer)
- **Docker Compose** (Container orchestration)

---

## ⚡ Features
- **Instant Shortening:** Generate short links in milliseconds.
- **Smart Caching:** Frequently accessed links are served directly from Redis.
- **Modern UI:** Responsive, dark-themed design with smooth animations.
- **Analytics Ready:** Tracks click counts for every link (Basic implementation).
- **Scalable Architecture:** Built to handle high traffic loads.

---

## 🚀 Getting Started / Kurulum

Follow these steps to get the project running locally.

### 1️⃣ Prerequisites
Make sure you have the following installed:
- **Docker & Docker Compose**
- **Java 17+ (JDK)**
- **Node.js 18+**

### 2️⃣ Start Infrastructure (Database & Cache)
Start PostgreSQL and Redis containers using Docker Compose:
```bash
docker-compose up -d
```
*This will start PostgreSQL on port **5433** and Redis on port **6379**.*

### 3️⃣ Run Backend (Spring Boot)
Navigate to the `backend` directory and start the server:
```bash
cd backend
./mvnw spring-boot:run
```
*The backend API will be available at `http://localhost:8080/api/v1`.*

### 4️⃣ Run Frontend (Next.js)
Open a new terminal, navigate to the `frontend` directory, and start the development server:
```bash
cd frontend
npm install
npm run dev
```
*The application will be running at `http://localhost:3000`.*

---

## 📂 Project Structure

```bash
SnapLink/
├── backend/                 # Spring Boot Application
│   ├── src/                 # Source code (Controller, Service, Repository)
│   ├── pom.xml              # Maven dependencies
│   └── Dockerfile           # Backend container config
├── frontend/                # Next.js Application
│   ├── src/app/             # App Router pages and components
│   ├── public/              # Static assets
│   ├── tailwind.config.ts   # Tailwind configuration
│   └── package.json         # Node.js dependencies
├── docker-compose.yml       # Infrastructure orchestration
└── README.md                # Project documentation
```

---

## 🤝 Contribution
Contributions are welcome! Feel free to open an issue or submit a pull request.

---

<p align="center">
  Developed with ❤️ by <b>Arda</b>
</p>