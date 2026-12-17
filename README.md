# 🚀 ATS Resume Checker – AI-Powered Resume Analyzer

\<p align="center">   \<strong>Make Your Resume Stand Out. Get Closer to Your Dream Job!\</strong> \</p>

\<p align="center">   An intelligent Chrome Extension that analyzes your resume against a Job Description using Google Gemini AI and provides an ATS compatibility score, keyword analysis, and actionable improvement suggestions. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/React-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)" />   \<img src="[https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge\&logo=vite\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Node.js-339933?style=for-the-badge\&logo=nodedotjs\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white](https://img.shields.io/badge/Express.js-000000?style=for-the-badge\&logo=express\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white](https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge\&logo=googlegemini\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/Chrome_Extension-MV3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white](https://img.shields.io/badge/Chrome_Extension-MV3-4285F4?style=for-the-badge\&logo=googlechrome\&logoColor=white)" /> \</p>

---

## 📌 About the Project

**ATS Resume Checker** is an AI-powered Chrome Extension designed to help job seekers understand how well their resumes match a specific job description.

Many companies use Applicant Tracking Systems (ATS) to screen resumes before they reach recruiters. This project helps candidates identify missing skills, discover matching keywords, and improve their resumes according to job requirements.

By combining React, Node.js, PDF text extraction, and Google's Gemini AI, the application provides an easy way to analyze resume compatibility directly from a browser.

### 🎯 Project Objectives

- Simplify resume screening and analysis.
- Compare resume content with job requirements.
- Identify matching and missing keywords.
- Generate an AI-powered ATS compatibility score.
- Provide practical suggestions to improve resumes.

---

## ✨ Key Features

| Feature                      | Description                                                  |
| ---------------------------- | ------------------------------------------------------------ |
| 📄 Resume Upload             | Upload your resume in PDF format.                            |
| 📝 PDF Text Extraction       | Extract readable text from the uploaded resume.              |
| 🌐 Job Description Selection | Select job description text directly from websites.          |
| 🤖 AI-Powered Analysis       | Use Google Gemini AI to compare resume and job requirements. |
| 📊 ATS Score                 | Generate a resume compatibility score as a percentage.       |
| ✅ Matching Keywords          | Identify skills and keywords present in both documents.      |
| ❌ Missing Keywords           | Find important job-related keywords missing from the resume. |
| 💡 Improvement Suggestions   | Receive actionable recommendations to improve your resume.   |

---

## 🔄 How It Works

1. **Upload Resume** – Upload your resume as a PDF through the Chrome Extension.
2. **Select Job Description** – Highlight the relevant job description text on a website.
3. **Extract Information** – The backend extracts text from the uploaded PDF.
4. **AI Processing** – Resume content and job description are sent to Google Gemini AI.
5. **Generate Results** – Gemini analyzes the content and returns structured JSON.
6. **View Analysis** – The extension displays the ATS score, matching keywords, missing keywords, and improvement suggestions.

---

## 🏗️ System Architecture

```text
          USER
           |
           v
    Chrome Extension
       (React UI)
           |
           v
    Select Job Description
           |
           v
     Background Script
           |
           v
     Node.js + Express
           |
           v
      PDF Text Extraction
         (pdf-parse)
           |
           v
      Google Gemini AI
           |
           v
      Resume Analysis
           |
     -------------------
     |        |        |
     v        v        v
   ATS     Matching   Missing
  Score    Keywords   Keywords
     |
     v
 Improvement Suggestions
     |
     v
  Display Results
```

---

## 🛠️ Technology Stack

### Frontend – Chrome Extension

- **React.js** – Building the user interface.
- **Vite** – Frontend development and production build tool.
- **JavaScript** – Application functionality.
- **Chrome Extension API** – Browser integration and extension features.
- **Manifest V3** – Chrome extension configuration.

### Backend

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend API development.
- **PDF-Parse** – Extracting text from PDF resumes.
- **Google Gemini AI** – Intelligent resume and job description comparison.
- **dotenv** – Managing environment variables.
- **CORS** – Handling cross-origin requests.

---

## 📂 Project Structure

```text
ATS-Resume-Checker/
│
├── backend/
│   ├── node_modules/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
└── chrome-exe/
    ├── public/
    │   ├── background.js
    │   ├── content.js
    │   ├── manifest.json
    │   └── icons/
    │
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── main.jsx
    │   └── assets/
    │
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## 🚀 Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Haribabu-72/AI-Resume-Analyser.git
```

```bash
cd AI-Resume-Analyser
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Start the backend server:

```bash
npm start
```

The backend runs at:

```text
http://localhost:4000
```

### 3. Frontend Setup

Open another terminal and navigate to the Chrome extension folder:

```bash
cd chrome-exe
```

Install dependencies:

```bash
npm install
```

Build the Chrome Extension:

```bash
npm run build
```

### 4. Load Extension in Google Chrome

1. Open Google Chrome.
2. Navigate to `chrome://extensions/`.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the generated `dist` folder inside `chrome-exe`.
6. The ATS Resume Checker extension will appear in Chrome.

---

## 🔐 Environment Variables & Security

The backend uses environment variables to protect sensitive API credentials.

Example:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

**Important security practices:**

- Never upload `.env` files to GitHub.
- Never expose your Gemini API key in frontend code.
- Add `.env` and `node_modules/` to `.gitignore`.
- Keep API credentials private.

---

## 🎯 Expected Output

The application generates an AI-based resume analysis containing:

| Output            | Result                                          |
| ----------------- | ----------------------------------------------- |
| ATS Score         | Resume compatibility percentage                 |
| Matching Keywords | Skills found in both resume and job description |
| Missing Keywords  | Important skills not found in the resume        |
| Suggestions       | Recommendations to improve resume content       |

*Note: The ATS score is an AI-generated estimate for guidance, not a guarantee of selection or an actual employer ATS result.*

---

## 🌟 Benefits of the Project

- Helps job seekers understand resume compatibility.
- Reduces manual effort in comparing resumes with job descriptions.
- Identifies missing technical and professional skills.
- Provides personalized resume improvement suggestions.
- Makes resume analysis accessible directly through Chrome.

---

## 🔮 Future Enhancements

- 📄 Support for additional document formats.
- 📊 Detailed resume analysis dashboard.
- 🎯 Job-specific resume optimization.
- 📈 Resume improvement tracking.
- 💼 Multiple job description comparison.
- 📥 Downloadable resume analysis reports.

---

## 👨‍💻 Developer

**Haribabu**

GitHub: [@Haribabu-72](https://github.com/Haribabu-72)

Project: [ATS Resume Checker](https://github.com/Haribabu-72/AI-Resume-Analyser)

---

\<p align="center">
&#x20; \<strong>Built with ❤️ using React, Node.js and Google Gemini AI\</strong>
\</p>

\<p align="center">
&#x20; ⭐ If you find this project useful, consider giving it a star on GitHub!
\</p>
