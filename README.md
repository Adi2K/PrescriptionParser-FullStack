# AI Prescription Parser (Full Stack Task)

Your task is to build a "Prescription Parser" application that allows a doctor to input unstructured notes and converts them into a structured prescription record using the OpenAI API.

You will be using the [OpenAI Node.js Library](https://github.com/openai/openai-node).

**Time Limit:** 1 Hour

## Objectives
We are not just looking for working code. We are evaluating:
1.  **Architecture:** Separation of concerns (Frontend vs Backend).
2.  **Security:** Proper handling of API keys (Backend Proxy pattern).
3.  **AI Integration:** Correct use of Structured Outputs (Zod).
4.  **Code Quality:** Error handling, clean code, and state management.

## The Task

### 1. Backend (Node.js / Express)
Create a simple Express server with the following endpoints:

*   `POST /api/prescriptions/parse`:
    *   Accepts a raw text string (e.g., doctor's notes).
    *   Uses the OpenAI API (specifically **Structured Outputs** with Zod) to extract the prescription details.
    *   Returns the structured JSON.
*   `GET /api/prescriptions`: Returns a list of saved prescriptions.
*   `POST /api/prescriptions`: Saves a prescription to an in-memory array.

**Constraint:** Do not use a real database (Postgres/Mongo). Use a simple in-memory array or a local JSON file.

### 2. Frontend (React / Next.js)
Create a clean, professional UI with:

*   **Input Section:** A text area for the doctor to paste notes and a "Magic Parse" button.
*   **Review Section:** Display the parsed result (Medication, Dosage, Frequency) in a form. Allow the user to edit if needed, then click "Save".
*   **History Section:** A list of previously saved prescriptions.

## Sample Input & Output

**Input (Doctor's Notes):**
```text
Rx: Amoxicillin 500mg. Take 1 capsule three times daily for 7 days.
Patient: John Doe.
Date: 2025-10-01.
```

**Expected Structured Output (JSON):**
```json
{
  "patientName": "John Doe",
  "date": "2025-10-01",
  "medications": [
    {
      "name": "Amoxicillin",
      "dosage": "500mg",
      "frequency": "1 capsule three times daily",
      "duration": "7 days"
    }
  ]
}
```

## Requirements & Hints
*   **Security:** Never expose your OpenAI API Key on the frontend.
*   **State Management:** Use React Context or a custom Hook to manage the application state.
*   **Styling:** You can use plain CSS, Tailwind, or a component library (MUI/Chakra). Keep it simple but professional.
*   **AI SDK:** Use `zodResponseFormat` from the OpenAI SDK for reliable JSON parsing.

## Getting Started

The project is organized as a monorepo with `client` and `server` directories.

### 1. Start the Backend
```bash
cd server
npm install
npm start
# Runs with ts-node on http://localhost:3001
```

### 2. Start the Frontend
Open a new terminal:
```bash
cd client
npm install
npm run dev
# Client runs on http://localhost:5173
```

### 3. Your Mission
The current implementation is **broken and insecure**.
1.  Navigate to the app in your browser.
2.  Try the "Magic Parse" button (it uses mock data because the key is invalid).
3.  **Fix it:** Move the OpenAI logic to the backend, implement the Proxy pattern, and use Structured Outputs.
