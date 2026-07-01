⚙️ Setup & Installation1. Backend ConfigurationNavigate to the server directory, spin up a Python virtual environment, and install your dependencies:Bash# Move into server directory
cd server

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows (Git Bash/Bash):
source venv/Scripts/activate
# On Windows (PowerShell):
.\\venv\\Scripts\\Activate.ps1
# On macOS/Linux:
source venv/bin/activate

# Install required dependencies
pip install -r requirements.txt

# Run the Uvicorn development server
uvicorn main:app --reload
The backend API service will now be active at http://127.0.0.1:8000.2. Frontend ConfigurationOpen a secondary terminal workspace, install package requirements, and launch Vite:Bash# Ensure you are at the project root directory
npm install

# Run the local development server
npm run dev
The frontend UI instance will be exposed at http://localhost:5173.🗺️ API ReferenceCreate Bio SignatureEndpoint: /bioMethod: POSTContent-Type: application/jsonRequest Payload SpecificationJSON{
  "name": "string",
  "role": "string",
  "fun_fact": "string"
}
Response Structure (Success 200 OK)JSON{
  "name": "Chucks",
  "role": "Software Developer",
  "fun_fact": "Enjoys advanced prompt engineering",
  "greeting": "Welcome aboard, Chucks! Awesome to have you here.",
  "card_color": "#007bff"
}

🎨 Backend Style Matrix
The backend dynamically selects the hexadecimal color system returned in the card_color parameter by parsing strings matching the user's input role (case-insensitive):

Input Substring Match	Hex Color	Applied Visual UI Accent
Contains "developer"	#007bff	🔵 Electric Blue
Contains "designer"	#6f42c1	🟣 Royal Purple
Contains "student"	#28a745	🟢 Emerald Green
Fallback (Anything else)	#fd7e14	🟠 Safety Orange
🛠️ Data Flow & Architecture Workflow
State Gathering: The frontend tracks user configurations inside a centralized object through interactive text inputs.

Asynchronous Handshake: Upon submission, standard form action reloads are intercepted. React dispatches an asynchronous POST JSON payload to http://127.0.0.1:8000/bio.

Data Sanitization: FastAPI intercepts the data stream. If attributes fail Pydantic structural validations, a structured 422 Unprocessable Entity response is automatically generated.

Context Evaluation: The application isolates the role variable, maps it against structural classification conditions, computes the customized text greeting, and streams back the combined configuration payload.

Dynamic UI Rendering: React flushes the input states, saves the JSON dictionary response, uses the card_color hex to paint the inline container boundaries, and transitions gracefully to the Bio Card view state.

🧑‍💻 Author
Bohanos - Full Stack Web Developer / Software Engineering Student