# CampusHub Backend API

Robust REST API service powering **CampusHub**, the single platform for campus events and B2B brand engagement.

## Architecture & Features
- **Framework**: Node.js & Express (ES Module)
- **CORS enabled**: Ready for React frontend on `http://localhost:5173`
- **Endpoints**:
  - `GET /health`: Health and uptime check
  - `GET /api/events`: List events with filters (`?category=Tech`, `?search=hackathon`, `?featured=true`, `?campus=IIT`)
  - `GET /api/events/:id`: Get detailed single event
  - `POST /api/events/register`: Student registration for events
  - `GET /api/campuses`: List partner campuses
  - `GET /api/campuses/:id`: Get campus profile
  - `POST /api/partners/inquire`: B2B brand & corporate sponsorship/recruitment inquiries
  - `POST /api/newsletter/subscribe`: Student and corporate newsletter subscription

## Running the Server
```bash
cd server
npm install
node src/index.js # Runs on port 5000
```

