# Krishi Saathi 🌾

**Krishi Saathi** is an AI-powered agricultural companion designed to empower farmers with real-time insights, disease detection, and crop recommendations. It bridges the gap between technology and traditional farming to maximize yield and profitability.

## 🚀 Features

-   **🌱 Smart Soil Scanner**: Analyze soil images to classify soil type and get personalized crop recommendations.
-   **🍃 Leaf Doctor**: Detect diseases in rice plants by simply uploading a photo of the leaf.
-   **🌦️ Real-time Weather**: Get accurate weather forecasts and alerts for your location (powered by OpenWeatherMap).
-   **💬 Krishi Mitra Chatbot**: An AI assistant to answer all your farming-related queries.
-   **📢 Government Schemes**: Stay updated with the latest agricultural schemes and subsidies.
-   **🗣️ Voice Support**: Text-to-speech functionality for better accessibility.
-   **🌐 Multi-language**: Support for English and Hindi.

## 🛠️ Tech Stack

-   **Frontend**: Next.js 14, Tailwind CSS, Lucide React
-   **Backend**: Flask (Python)
-   **Machine Learning**: TensorFlow, Keras, OpenCV, NumPy
-   **APIs**: OpenWeatherMap

## ⚙️ Installation & Setup

### Prerequisites
-   Node.js & npm
-   Python 3.8+
-   Git

### 1. Clone the Repository
```bash
git clone https://github.com/SamarthTiwari16/krishi-saathi.git
cd krishi-saathi
```

### 2. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
pip install -r requirements.txt
```
Start the Flask server:
```bash
python server.py
```
The backend will run on `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal, navigate to the web directory, and install dependencies:
```bash
cd web
npm install
```
Start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

## 🔑 Environment Variables

To enable weather features, ensure the OpenWeatherMap API key is configured in `backend/weather/app.py`.

## 📸 Usage

1.  **Dashboard**: View weather updates and quick links.
2.  **Soil Scanner**: Upload a soil image to get crop advice.
3.  **Leaf Doctor**: Upload a rice leaf image to check for diseases like Brown Spot, Leaf Blast, or Hispa.
4.  **Chat**: Ask questions like "Best fertilizer for cotton?"

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
