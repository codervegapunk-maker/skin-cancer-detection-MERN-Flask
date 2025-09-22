# Skin Cancer Detection Web App

![Home Page Screenshot](screenshots/ss1.png)
![Take a Test Screenshot](screenshots/ss2.png)

A full-stack web application for early skin cancer detection using deep learning, built for hackathons and rapid deployment. Users can upload skin lesion images, get instant predictions, and share results with healthcare professionals.

---

## Features

- **User Authentication:** Secure sign-up, login, and session management.
- **Image Upload & Prediction:** Upload skin images and receive AI-powered diagnostic predictions.
- **Result Sharing:** Share test results via unique links.
- **Test History:** View previous test results.
- **Educational Content:** Learn about skin cancer types and precautions.
- **Modern UI:** Built with React and Tailwind CSS for a responsive experience.

---

## Tech Stack

- **Frontend:** React, Tailwind CSS, Vite, Axios, React Router
- **Backend (API):** Node.js, Express.js, MongoDB, JWT Auth, Multer, Axios
- **ML Microservice:** Python Flask, TensorFlow/Keras, OpenCV, Numpy
- **Other:** Docker-ready, RESTful APIs, Modular codebase

---

## Project Structure

```
skin-cancer-detection/
│
├── backend/         # Node.js + Express API server
├── flask-backend/   # Python Flask ML microservice
├── frontend/        # React + Tailwind web client
└── screenshots/     # App screenshots and diagrams
```

---

## Quick Start

### 1. Clone the Repository

```sh
git clone https://github.com/karantolani/skin-cancer-detection.git
cd skin-cancer-detection
```

### 2. Start the Flask ML Backend

```sh
cd flask-backend
pip install -r requirements.txt
python main.py
```
- Runs on `http://127.0.0.1:5000`

### 3. Start the Node.js API Backend

```sh
cd ../backend
npm install
npm start
```
- Runs on `http://localhost:8080`

### 4. Start the React Frontend

```sh
cd ../frontend
npm install
npm run dev
```
- Runs on `http://localhost:5173` (default)

---

## API Endpoints

- `POST /signup` – Register a new user
- `POST /login` – User login
- `POST /take-test` – Upload image for prediction (auth required)
- `GET /test-results` – Get latest test result (auth required)
- `GET /share-results` – Generate shareable result link
- `GET /test-results/:key` – View shared result

---

## Model & Prediction

- **Model:** Trained with TensorFlow/Keras, supports 7 skin lesion classes.
- **Input:** JPEG/PNG image, resized to 64x64, normalized.
- **Output:** Predicted class and confidence score.

---

## Visual Aids

![High Level Design](screenshots/diagram.png)
![Test Results 1](screenshots/ss4.png)
![Test Results 2](screenshots/ss3.png)

---

## Hackathon Notes

- **Judges:** To demo, start all three services as above. Use the provided test images or upload your own.
- **Extensible:** Easily swap the ML model or connect to cloud storage.
- **Security:** JWT-based auth, CORS enabled, no passwords stored in plaintext in production.

---

## Contributors

- [Your Team Name / Members]
- [GitHub Repo](https://github.com/karantolani/skin-cancer-detection)

---

Let me know if you want this written to your main README.md or want a separate hackathon-specific file!