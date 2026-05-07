import os
import httpx
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("CRICKET_API_KEY", "").strip('"').strip("'")
PROVIDER = os.getenv("CRICKET_API_PROVIDER", "mock").split("#")[0].strip()

IPL_SQUADS = {
    "Chennai Super Kings": [
        { "id": "csk1", "name": "Pathirana", "type": "Fast", "dotPerc": 48 },
        { "id": "csk2", "name": "Theekshana", "type": "Spin", "dotPerc": 42 },
        { "id": "csk3", "name": "Jadeja", "type": "Spin", "dotPerc": 38 },
        { "id": "csk4", "name": "Chahar", "type": "Fast", "dotPerc": 40 },
        { "id": "csk5", "name": "Deshpande", "type": "Fast", "dotPerc": 35 },
    ],
    "Sunrisers Hyderabad": [
        { "id": "srh1", "name": "Cummins", "type": "Fast", "dotPerc": 45 },
        { "id": "srh2", "name": "Bhuvneshwar", "type": "Fast", "dotPerc": 40 },
        { "id": "srh3", "name": "Natarajan", "type": "Fast", "dotPerc": 35 },
        { "id": "srh4", "name": "Markande", "type": "Spin", "dotPerc": 30 },
        { "id": "srh5", "name": "Unadkat", "type": "Fast", "dotPerc": 32 },
    ],
    "Mumbai Indians": [
        { "id": "mi1", "name": "Bumrah", "type": "Fast", "dotPerc": 50 },
        { "id": "mi2", "name": "Coetzee", "type": "Fast", "dotPerc": 42 },
        { "id": "mi3", "name": "Hardik", "type": "Med Fast", "dotPerc": 38 },
        { "id": "mi4", "name": "Piyush", "type": "Spin", "dotPerc": 40 },
        { "id": "mi5", "name": "Madhwal", "type": "Fast", "dotPerc": 35 },
    ],
    "Lucknow Super Giants": [
        { "id": "lsg1", "name": "Bishnoi", "type": "Spin", "dotPerc": 45 },
        { "id": "lsg2", "name": "Naveen", "type": "Fast", "dotPerc": 40 },
        { "id": "lsg3", "name": "Yash Thakur", "type": "Fast", "dotPerc": 38 },
        { "id": "lsg4", "name": "Krunal", "type": "Spin", "dotPerc": 42 },
        { "id": "lsg5", "name": "Mohsin", "type": "Fast", "dotPerc": 35 },
    ],
    "Royal Challengers Bengaluru": [
        { "id": "rcb1", "name": "Siraj", "type": "Fast", "dotPerc": 42 },
        { "id": "rcb2", "name": "Dayal", "type": "Fast", "dotPerc": 38 },
        { "id": "rcb3", "name": "Ferguson", "type": "Fast", "dotPerc": 40 },
        { "id": "rcb4", "name": "Maxwell", "type": "Spin", "dotPerc": 30 },
        { "id": "rcb5", "name": "Karn", "type": "Spin", "dotPerc": 35 },
    ]
}

def get_fallback_bowlers(team_name):
    return IPL_SQUADS.get(team_name, [
        { "id": "gen1", "name": f"{team_name} Fast 1", "type": "Fast", "dotPerc": 40 },
        { "id": "gen2", "name": f"{team_name} Spin 1", "type": "Spin", "dotPerc": 35 },
        { "id": "gen3", "name": f"{team_name} Fast 2", "type": "Fast", "dotPerc": 38 },
        { "id": "gen4", "name": f"{team_name} Spin 2", "type": "Spin", "dotPerc": 36 },
        { "id": "gen5", "name": f"{team_name} Med Fast", "type": "Med Fast", "dotPerc": 32 },
    ])

async def get_live_match_context():
    # Force reload dotenv inside the function so it picks up changes without restarting the whole server
    load_dotenv(override=True)
    current_key = os.getenv("CRICKET_API_KEY", "").strip('"').strip("'")
    current_provider = os.getenv("CRICKET_API_PROVIDER", "mock").split("#")[0].strip()

    if not current_key or current_key == "YOUR_API_KEY_HERE" or current_provider == "mock":
        return {
            "match_title": "LSG vs RCB (Fallback Mock)",
            "bowling_team": "Lucknow Super Giants",
            "batting_team": "Royal Challengers Bengaluru",
            "phase": "Death",
            "bowlers": IPL_SQUADS["Lucknow Super Giants"]
        }

    try:
        if current_provider == "cricketdata":
            async with httpx.AsyncClient() as client:
                url = f"https://api.cricapi.com/v1/currentMatches?apikey={current_key}&offset=0"
                response = await client.get(url)
                data = response.json()
                
                if data.get("status") != "success":
                    print("API Error:", data.get("reason"))
                    return {"match_title": "API Key Error", "bowlers": []}
                
                matches = data.get("data", [])
                
                # Try to find an IPL match first
                ipl_match = next((m for m in matches if "Indian Premier League" in m.get("name", "")), None)
                # Fallback to the first available T20
                target_match = ipl_match or matches[0] if matches else None
                
                if not target_match:
                    return {"match_title": "No Live Matches Found", "bowlers": []}
                
                teams = target_match.get("teams", ["Team A", "Team B"])
                # Simplistic logic: assume Team 2 is bowling (in reality, you'd check toss/innings)
                bowling_team = teams[1] if len(teams) > 1 else teams[0]
                batting_team = teams[0]
                
                bowlers = get_fallback_bowlers(bowling_team)
                
                return {
                    "match_title": f"{teams[0]} vs {teams[1]}",
                    "bowling_team": bowling_team,
                    "batting_team": batting_team,
                    "phase": "Middle", # Mocked phase for now
                    "bowlers": bowlers
                }
    except Exception as e:
        print(f"Error fetching live API data: {e}")
        return {
            "match_title": "API Connection Error",
            "bowlers": []
        }
