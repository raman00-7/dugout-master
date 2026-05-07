import React, { useState, useEffect } from 'react';
import CricketField from './components/CricketField';
import { Activity, ShieldAlert, Crosshair, Users } from 'lucide-react';
import './App.css';

const BOWLERS = [
  { id: 'b1', name: 'Arshdeep', type: 'Fast', dotPerc: 42 },
  { id: 'b2', name: 'Rabada', type: 'Fast', dotPerc: 46 },
  { id: 'b3', name: 'Harshal', type: 'Med Fast', dotPerc: 38 },
  { id: 'b4', name: 'Chahar', type: 'Spin', dotPerc: 40 },
  { id: 'b5', name: 'Curran', type: 'Med Fast', dotPerc: 35 },
  { id: 'b6', name: 'Brar', type: 'Spin', dotPerc: 44 },
  { id: 'b7', name: 'Livingstone', type: 'Spin', dotPerc: 30 },
];

const TEMPLATES = [
  { id: 't1', name: 'Death Over', positions: [
    { id: 'wk', label: 'WK', x: 0, y: 120, type: 'wk' },
    { id: 'b', label: 'B', x: 0, y: -120, type: 'bowler' },
    { id: 'f1', label: '1', x: -80, y: 80, type: 'fielder' },
    { id: 'f2', label: '2', x: 80, y: 80, type: 'fielder' },
    { id: 'f3', label: '3', x: -180, y: 0, type: 'fielder' },
    { id: 'f4', label: '4', x: 180, y: 0, type: 'fielder' },
    { id: 'f5', label: '5', x: -180, y: -180, type: 'fielder' },
    { id: 'f6', label: '6', x: 180, y: -180, type: 'fielder' },
    { id: 'f7', label: '7', x: -80, y: -80, type: 'fielder' },
    { id: 'f8', label: '8', x: 80, y: -80, type: 'fielder' },
    { id: 'f9', label: '9', x: 0, y: 220, type: 'fielder' },
  ]},
  { id: 't2', name: 'Powerplay', positions: [
    { id: 'wk', label: 'WK', x: 0, y: 120, type: 'wk' },
    { id: 'b', label: 'B', x: 0, y: -120, type: 'bowler' },
    { id: 'f1', label: '1', x: -60, y: 100, type: 'fielder' },
    { id: 'f2', label: '2', x: 60, y: 100, type: 'fielder' },
    { id: 'f3', label: '3', x: -100, y: 20, type: 'fielder' },
    { id: 'f4', label: '4', x: 100, y: 20, type: 'fielder' },
    { id: 'f5', label: '5', x: -100, y: -40, type: 'fielder' },
    { id: 'f6', label: '6', x: 100, y: -40, type: 'fielder' },
    { id: 'f7', label: '7', x: -60, y: -100, type: 'fielder' },
    { id: 'f8', label: '8', x: -180, y: 180, type: 'fielder' },
    { id: 'f9', label: '9', x: 180, y: 180, type: 'fielder' },
  ]},
  { id: 't3', name: 'Spin Trap', positions: [
    { id: 'wk', label: 'WK', x: 0, y: 120, type: 'wk' },
    { id: 'b', label: 'B', x: 0, y: -120, type: 'bowler' },
    { id: 'f1', label: '1', x: -40, y: 100, type: 'fielder' },
    { id: 'f2', label: '2', x: -20, y: 80, type: 'fielder' },
    { id: 'f3', label: '3', x: 40, y: 80, type: 'fielder' },
    { id: 'f4', label: '4', x: 100, y: 0, type: 'fielder' },
    { id: 'f5', label: '5', x: -100, y: 0, type: 'fielder' },
    { id: 'f6', label: '6', x: 80, y: -80, type: 'fielder' },
    { id: 'f7', label: '7', x: -180, y: -180, type: 'fielder' },
    { id: 'f8', label: '8', x: 180, y: 180, type: 'fielder' },
    { id: 'f9', label: '9', x: -180, y: 180, type: 'fielder' },
  ]},
  { id: 't4', name: 'Aggressive', positions: [
    { id: 'wk', label: 'WK', x: 0, y: 120, type: 'wk' },
    { id: 'b', label: 'B', x: 0, y: -120, type: 'bowler' },
    { id: 'f1', label: '1', x: -40, y: 110, type: 'fielder' },
    { id: 'f2', label: '2', x: -60, y: 100, type: 'fielder' },
    { id: 'f3', label: '3', x: -80, y: 90, type: 'fielder' },
    { id: 'f4', label: '4', x: -100, y: 60, type: 'fielder' },
    { id: 'f5', label: '5', x: 80, y: 80, type: 'fielder' },
    { id: 'f6', label: '6', x: -80, y: -60, type: 'fielder' },
    { id: 'f7', label: '7', x: 80, y: -60, type: 'fielder' },
    { id: 'f8', label: '8', x: 160, y: 0, type: 'fielder' },
    { id: 'f9', label: '9', x: -180, y: 180, type: 'fielder' },
  ]},
  { id: 't5', name: 'Bouncer Trap', positions: [
    { id: 'wk', label: 'WK', x: 0, y: 140, type: 'wk' },
    { id: 'b', label: 'B', x: 0, y: -120, type: 'bowler' },
    { id: 'f1', label: '1', x: -160, y: 160, type: 'fielder' },
    { id: 'f2', label: '2', x: -180, y: 0, type: 'fielder' },
    { id: 'f3', label: '3', x: -180, y: -80, type: 'fielder' },
    { id: 'f4', label: '4', x: -60, y: 0, type: 'fielder' },
    { id: 'f5', label: '5', x: -80, y: -60, type: 'fielder' },
    { id: 'f6', label: '6', x: 80, y: -60, type: 'fielder' },
    { id: 'f7', label: '7', x: 100, y: 0, type: 'fielder' },
    { id: 'f8', label: '8', x: 180, y: -180, type: 'fielder' },
    { id: 'f9', label: '9', x: 40, y: 100, type: 'fielder' },
  ]},
  { id: 't6', name: 'Wide Yorker', positions: [
    { id: 'wk', label: 'WK', x: 0, y: 120, type: 'wk' },
    { id: 'b', label: 'B', x: 0, y: -120, type: 'bowler' },
    { id: 'f1', label: '1', x: 180, y: 0, type: 'fielder' },
    { id: 'f2', label: '2', x: 180, y: 180, type: 'fielder' },
    { id: 'f3', label: '3', x: 160, y: -100, type: 'fielder' },
    { id: 'f4', label: '4', x: 100, y: 0, type: 'fielder' },
    { id: 'f5', label: '5', x: 80, y: -60, type: 'fielder' },
    { id: 'f6', label: '6', x: 40, y: -80, type: 'fielder' },
    { id: 'f7', label: '7', x: 80, y: 100, type: 'fielder' },
    { id: 'f8', label: '8', x: 0, y: -180, type: 'fielder' },
    { id: 'f9', label: '9', x: -180, y: -80, type: 'fielder' },
  ]},
];

function App() {
  const [bowlers, setBowlers] = useState([]);
  const [matchTitle, setMatchTitle] = useState('Loading Live Match...');
  const [matchPhase, setMatchPhase] = useState('Death');
  const [bowlingTeam, setBowlingTeam] = useState('');
  
  const [selectedBowler, setSelectedBowler] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('t1');
  const [aggression, setAggression] = useState(5);
  const [timeLeft, setTimeLeft] = useState(20);
  const [meritScore, setMeritScore] = useState('-');
  const [feedback, setFeedback] = useState('Submit to see analysis');
  const [isScoring, setIsScoring] = useState(false);

  // Fetch Live Match Context on Mount
  useEffect(() => {
    const fetchLiveContext = async () => {
      try {
        const response = await fetch('http://localhost:8000/live_context');
        const data = await response.json();
        setMatchTitle(data.match_title);
        setBowlingTeam(data.bowling_team);
        setMatchPhase(data.phase);
        setBowlers(data.bowlers || []);
        if (data.bowlers && data.bowlers.length > 0) {
          setSelectedBowler(data.bowlers[0].id);
        }
      } catch (error) {
        console.error("Failed to fetch live context", error);
        setMatchTitle("Error Loading Match");
      }
    };
    fetchLiveContext();
  }, []);

  const handleSubmitTactics = async () => {
    setIsScoring(true);
    try {
      const response = await fetch('http://localhost:8000/calculate_merit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bowler_id: selectedBowler,
          template_id: selectedTemplate,
          aggression: aggression,
          match_phase: matchPhase
        })
      });
      const data = await response.json();
      setMeritScore(data.analytical_merit);
      setFeedback(data.feedback);
    } catch (error) {
      console.error("Failed to fetch merit score", error);
      setFeedback('Error connecting to Tactical API');
    }
    setIsScoring(false);
  };

  // Simulate Decision Window Countdown
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setTimeLeft(20), 5000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  return (
    <div className="app-container">
      <header className="header glass-panel">
        <div>
          <h1>Dugout Master</h1>
          <div style={{fontSize: '14px', color: 'var(--text-muted)', marginTop: '4px'}}>
            Match Context: <strong>{matchTitle}</strong> ({bowlingTeam ? `${bowlingTeam} Bowling` : ''})
          </div>
        </div>
        <div className="live-badge">
          <div className="pulse"></div>
          LIVE: Decision Window {timeLeft > 0 ? `(${timeLeft}s)` : '(CLOSED)'}
        </div>
      </header>

      <main className="main-content">
        <section className="field-container glass-panel">
          <CricketField positions={TEMPLATES.find(t => t.id === selectedTemplate).positions} />
        </section>

        <section className="controls-container glass-panel">
          
          <div className="control-section">
            <h3><Users size={16} style={{display: 'inline', marginRight: 8, verticalAlign: 'middle'}}/> Select Bowler</h3>
            <div className="bowler-grid">
              {bowlers.map(b => (
                <div 
                  key={b.id} 
                  className={`option-card ${selectedBowler === b.id ? 'selected' : ''}`}
                  onClick={() => setSelectedBowler(b.id)}
                >
                  <div style={{fontWeight: 'bold'}}>{b.name}</div>
                  <div style={{fontSize: '12px', color: 'var(--text-muted)'}}>{b.type}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="control-section">
            <h3><Crosshair size={16} style={{display: 'inline', marginRight: 8, verticalAlign: 'middle'}}/> Field Template</h3>
            <div className="template-grid">
              {TEMPLATES.map(t => (
                <div 
                  key={t.id} 
                  className={`option-card ${selectedTemplate === t.id ? 'selected' : ''}`}
                  onClick={() => setSelectedTemplate(t.id)}
                >
                  {t.name}
                </div>
              ))}
            </div>
          </div>

          <div className="control-section">
            <h3>
              <ShieldAlert size={16} style={{display: 'inline', marginRight: 8, verticalAlign: 'middle'}}/> 
              Aggression: {aggression}
            </h3>
            <input 
              type="range" 
              min="1" 
              max="10" 
              value={aggression} 
              onChange={(e) => setAggression(parseInt(e.target.value))}
              className="range-slider"
            />
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)'}}>
              <span>Defensive</span>
              <span>Attacking</span>
            </div>
          </div>

          <button 
            className="glow-button" 
            style={{marginTop: 'auto'}}
            onClick={handleSubmitTactics}
            disabled={isScoring}
          >
            <Activity size={18} /> {isScoring ? 'Calculating...' : 'Submit Tactics'}
          </button>

          <div className="stats-panel">
            <div className="stat-row">
              <span className="stat-label">Analytical Merit Score:</span>
              <span className="stat-value" style={{color: 'var(--primary)'}}>
                {meritScore}
              </span>
            </div>
            <div className="stat-row" style={{marginTop: '8px', fontSize: '12px', color: 'var(--accent)'}}>
              <em>{feedback}</em>
            </div>
          </div>

        </section>
      </main>
    </div>
  );
}

export default App;
