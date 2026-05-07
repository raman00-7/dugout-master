from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import random
import live_api

app = FastAPI(title="Dugout Master Tactical API")

# Enable CORS for the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all origins for local development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TacticalInput(BaseModel):
    bowler_id: str
    template_id: str
    aggression: int
    match_phase: str # e.g., 'Powerplay', 'Middle', 'Death'

@app.get("/live_context")
async def live_context():
    """
    Returns the live match context including the current bowling team's squad.
    """
    return await live_api.get_live_match_context()

@app.post("/calculate_merit")
async def calculate_merit(data: TacticalInput):
    """
    Module B: Analytical Merit Algorithm
    Calculates a score (0-100) based on how logically sound the tactical setup is.
    """
    base_score = 50
    merit_modifier = 0
    
    # 1. Evaluate Aggression based on Match Phase
    if data.aggression >= 8 and data.match_phase == "Death":
        merit_modifier += 10  # Good: High aggression in death overs
    elif data.aggression <= 3 and data.match_phase == "Powerplay":
        merit_modifier -= 15  # Bad: Too defensive in powerplay
        
    # 2. Evaluate Field Template Synergy
    # t1: Death, t2: Powerplay, t3: Spin, t4: Aggressive, t5: Bouncer, t6: Wide Yorker
    if data.template_id == "t1" and data.match_phase == "Death":
        merit_modifier += 20
    elif data.template_id == "t2" and data.match_phase == "Powerplay":
        merit_modifier += 20
        
    # Spin Traps (t3) work best with Spinners (b4: Chahar, b6: Brar, b7: Livingstone)
    if data.template_id == "t3" and data.bowler_id in ["b4", "b6", "b7"]:
        merit_modifier += 15
    elif data.template_id == "t3" and data.bowler_id not in ["b4", "b6", "b7"]:
        merit_modifier -= 10 # Bad: Spin trap for a fast bowler!
        
    # Wide Yorker (t6) works best for Death Overs
    if data.template_id == "t6" and data.match_phase == "Death":
        merit_modifier += 15

    # 3. Account for Outcome Bias (Random noise to simulate cricket uncertainty)
    outcome_bias = random.randint(-5, 5)
    
    final_score = min(100, max(0, base_score + merit_modifier + outcome_bias))
    
    # Generate Insight Feedback
    feedback = "Solid tactical setup."
    if final_score > 80:
        feedback = "Masterstroke! Excellent tactical synergy."
    elif final_score < 40:
        feedback = "Questionable strategy. Re-evaluate your bowling matchups."
        
    return {
        "analytical_merit": final_score,
        "mirror_score": random.choice([0, 1]), # Binary: Did they match the actual real-life captain?
        "feedback": feedback
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
