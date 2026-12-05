<div align="center">

<img src="../../assets/pages/repo-MoodifyAI.svg" alt="MoodifyAI Banner" width="100%" />

**Navigation:** [🏠 Profile Home](../../README.md) · [📦 All Repos](../repos.md) · [🎞️ Slides Deck](../slides.md) · [🔬 Research](../research.md) · [🌐 shiva404.in](https://shiva404.in/)

</div>

---

## 📦 Repository Overview · `MoodifyAI`

> **Theme:** `EMERALD FUSION` &nbsp;|&nbsp; **Primary Language:** `HTML` &nbsp;|&nbsp; **Stars:** `★ 0` &nbsp;|&nbsp; **Source:** [https://github.com/shiva4040/MoodifyAI](https://github.com/shiva4040/MoodifyAI)

### ✨ What It Does
An AI-powered music recommendation system that detects emotions from facial expressions and suggests songs tailored to the user's mood. The system uses a deep learning model to analyze facial expressions and classify them into emotions such as happy, sad, angry, neutral, etc. 2. **Spotify API Integration:**

### 🛠️ Tech Stack
`HTML` `Python`

### 🔹 Key Highlights from README
- Detects emotions from facial expressions using a pre-trained deep learning model.
- Recommends songs based on the detected emotion by integrating with Spotify.
- Provides a user-friendly web interface for interaction.
- **Backend:** Python, Flask, TensorFlow/Keras
- **Frontend:** HTML, CSS, JavaScript
- **Spotify Integration:** Spotify Web API
- **Model:** Pre-trained emotion detection model (`facial_EmotionClassifer.h5`)
- Python 3.x
- Spotify Developer Account
- Flask (`pip install flask`)

<details>
<summary><b>📄 View Full README Source Excerpt</b></summary>
<br/>

```markdown
# **MoodifyAI**
An AI-powered music recommendation system that detects emotions from facial expressions and suggests songs tailored to the user's mood.

---

## **Features**
- Detects emotions from facial expressions using a pre-trained deep learning model.
- Recommends songs based on the detected emotion by integrating with Spotify.
- Provides a user-friendly web interface for interaction.

---

## **Technologies Used**
- **Backend:** Python, Flask, TensorFlow/Keras
- **Frontend:** HTML, CSS, JavaScript
- **Spotify Integration:** Spotify Web API
- **Model:** Pre-trained emotion detection model (`facial_EmotionClassifer.h5`)

---

## **How It Works**
1. **Emotion Detection:**  
   The system uses a deep learning model to analyze facial expressions and classify them into emotions such as happy, sad, angry, neutral, etc.
   
2. **Spotify API Integration:**  
   Based on the detected emotion, the app queries Spotify's API for songs that match the mood and displays the results.

3. **User Interface:**  
   Users interact with the system via a web interface where they can capture or upload images to detect emotions and get music recommendations.

---

## **Getting Started**

### Prerequisites
- Python 3.x
- Spotify Developer Account
- Flask (`pip install flask`)
- TensorFlow/Keras
- Other dependencies listed in `requirements.txt`.

---

### **Steps to Set Up the Project**

#### **1. Clone the Repository**
```bash
git clone https://github.com/shivamprasad1001/MoodifyAI.git
cd MoodifyAI
```

#### **2. Install Dependencies**
```bash
pip install -r requirements.txt
```

#### **3. Get Spotify API Credentials**
- Visit [Spotify Developer Dashboard](https://developer.spotify.com/dashboard).
- Log in or create an account.
- Create a new application and note down the **Client ID** and **Client Secret**.
- Add a redirect URI for authentication (e.g., `http://localhost:5000/callback`).

#### **4. Set Up Environment Variables**
Create a `.env` file in the root directory and add:
```env
SPOTIFY_CLIENT_ID=your_client_id_here
SPOTIFY_CLIENT_SECRET=your_client_secret_here
SPOTIFY_REDIRECT_URI=http://localhost:5000/callback
```

#### **5. Run the Application**
```bash
python app.py
```

</details>

---

<div align="center">

[◀ Prev: `shiva19196.github.io`](./shiva19196.github.io.md) &nbsp;·&nbsp; [📦 Back to Repo Hub](../repos.md) &nbsp;·&nbsp; [🚀 Open on GitHub](https://github.com/shiva4040/MoodifyAI) &nbsp;·&nbsp; [Next: `Calculator` ▶](./Calculator.md)

</div>
