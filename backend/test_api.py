import os
import httpx
import asyncio
from dotenv import load_dotenv

load_dotenv()

API_KEY = "8c10df52-0a8b-4317-8ca5-a340a585ff6e"

async def test():
    async with httpx.AsyncClient() as client:
        # First get matches
        matches_url = f"https://api.cricapi.com/v1/currentMatches?apikey={API_KEY}&offset=0"
        res = await client.get(matches_url)
        data = res.json()
        print("Matches API Response:", data)
        if not data.get("data"):
            print("No matches")
            return
            
        first_match_id = data["data"][0]["id"]
        print(f"Testing match ID: {first_match_id}")
        
        # Test match_info
        info_url = f"https://api.cricapi.com/v1/match_info?apikey={API_KEY}&id={first_match_id}"
        info_res = await client.get(info_url)
        info_data = info_res.json()
        print("Match Info Keys:", info_data.get("data", {}).keys())
        
        # Test match_squad
        squad_url = f"https://api.cricapi.com/v1/match_squad?apikey={API_KEY}&id={first_match_id}"
        squad_res = await client.get(squad_url)
        squad_data = squad_res.json()
        if squad_data.get("data"):
            print("Match Squad Keys:", squad_data.get("data")[0].keys() if len(squad_data.get("data")) > 0 else "Empty")
            if len(squad_data.get("data")) > 0:
                print("First team in squad:", squad_data.get("data")[0].get("teamName"))
                print("First player:", squad_data.get("data")[0].get("players")[0] if squad_data.get("data")[0].get("players") else "No players")
        else:
            print("No squad data:", squad_data.get("reason"))

asyncio.run(test())
