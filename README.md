# Dugout Master 🏏

**Built for the Agentic Premier League by Google**

Dugout Master was developed as a submission for Google's Agentic Premier League. The goal was to demonstrate how AI and modern full-stack development can create highly interactive, real-time sports simulations. 

It acts as a "Shadow Captain" platform, allowing cricket fans to make tactical field placements and bowling changes synced with live matches, and scores their tactical IQ using an Analytical Merit algorithm.

## Features
- **Live Match Integration:** Automatically syncs with live cricket data to populate the current match and bowling squad.
- **360° Interactive Pitch:** A fully interactive, drag-and-drop cricket pitch built with React and Framer Motion.
- **Tactical Templates:** Predefined animated fielding templates (Powerplay, Death Over, Spin Trap, etc.).
- **Analytical Merit Backend:** A Python FastAPI microservice that calculates a tactical IQ score based on your fielding synergy, aggression, and match phase.

## Tech Stack
- **Frontend:** React, Vite, Framer Motion, CSS Variables (Dark Mode/Glassmorphism).
- **Backend:** Python, FastAPI, Uvicorn.
- **External Data:** Integrated with live cricket REST APIs (CricAPI/CricketData).

## Setup Instructions

### 1. Frontend Setup
```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

### 2. Backend Setup
```bash
cd backend

# Create and activate virtual environment (Mac/Linux)
python3 -m venv venv
source venv/bin/activate

# Install requirements
pip install -r requirements.txt

# Create environment file
touch .env
# Add your CRICKET_API_KEY inside .env (e.g., CRICKET_API_KEY="your_key_here")
# Add CRICKET_API_PROVIDER=cricketdata

# Start the FastAPI server
uvicorn main:app --reload
```

## Contributing
Contributions are welcome! Please ensure you do not commit any `.env` files containing live API keys.
