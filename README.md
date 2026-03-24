# 🍽️ Culinary Coordinator

A full-stack microservices-based web application that allows users to explore food items, save favorites, and view ingredient details.

---

## 🚀 Features

* 🔍 Browse food items with pagination
* ❤️ Add / remove favorites
* 🧾 View ingredients for each item
* 🔐 Authentication using JWT
* 🧩 Microservices architecture with API Gateway
* 📡 Kafka-based communication for favorites

---

## 🏗️ Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* Axios

### Backend

* Spring Boot (Microservices)
* Spring Cloud Gateway
* Eureka Server (Service Discovery)
* Kafka (Event-driven communication)
* MySQL

---

## 📁 Project Structure

```
├── frontend/
├── api-gateway/
├── auth-service/
├── user-service/
├── item-service/
├── favourite-service/
├── docker-compose.yml
```

---

## ⚙️ Prerequisites

Make sure you have installed:

* Node.js (v18+)
* Java (17+)
* Maven
* Docker & Docker Compose

---

## 🐳 Run Backend (Docker)

From root folder:

```bash
docker-compose up --build
```

This will start:

* MySQL
* Kafka
* Zookeeper
* All microservices

---

## 💻 Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:
👉 http://localhost:5173

---

## 🔗 API Endpoints

### Authentication

* POST `/auth/login`
* POST `/users/register`

### Items

* GET `/items?page=0&size=10`

### Favorites

* POST `/items/favourite` → Add favorite
* GET `/favourites` → Get favorites
* DELETE `/favourites/{id}` → Remove favorite

---

## 🔐 Authentication Flow

1. User registers → `/users/register`
2. User logs in → `/auth/login`
3. JWT token stored in localStorage
4. Token automatically attached in requests via Axios interceptor

---

## ⚠️ Important Notes

* `/items` endpoint is public (no JWT required)
* `/items/favourite` requires authentication
* Make sure Kafka is running before adding favorites
* If UI shows blank:

  * Check API Gateway (port 8080)
  * Check CORS issues
  * Verify services are registered in Eureka

---

## 🐞 Common Issues & Fixes

### 1. CORS Error

Ensure backend allows:

```
http://localhost:5173
```

---

### 2. Favorites not saving

* Check Kafka is running
* Verify topic: `favourite-items`

---

### 3. Blank UI on /items

* Check API response in Network tab
* Ensure `/items` is allowed in JWT filter

---

## 👨‍💻 Author

Abhishek Bisht

---

## ⭐ Future Improvements

* 🧠 AI-based food recommendations
* 📊 Nutrition tracking
* 📱 Mobile responsive improvements
* 🔍 Advanced search filters


