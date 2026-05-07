import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import './CricketField.css';

const DEFAULT_POSITIONS = [
  { id: 'wk', label: 'WK', x: 0, y: 120, type: 'wk' },
  { id: 'b', label: 'B', x: 0, y: -120, type: 'bowler' },
  { id: 'f1', label: '1', x: -80, y: 80, type: 'fielder' },
  { id: 'f2', label: '2', x: 80, y: 80, type: 'fielder' },
  { id: 'f3', label: '3', x: -120, y: 0, type: 'fielder' },
  { id: 'f4', label: '4', x: 120, y: 0, type: 'fielder' },
  { id: 'f5', label: '5', x: -80, y: -80, type: 'fielder' },
  { id: 'f6', label: '6', x: 80, y: -80, type: 'fielder' },
  { id: 'f7', label: '7', x: -180, y: -180, type: 'fielder' },
  { id: 'f8', label: '8', x: 180, y: 180, type: 'fielder' },
  { id: 'f9', label: '9', x: 0, y: 200, type: 'fielder' },
];

export default function CricketField({ positions = DEFAULT_POSITIONS, onPositionChange }) {
  const fieldRef = useRef(null);

  const handleDragEnd = (event, info, id) => {
    // In a real app, calculate normalized x/y based on field dimensions
    console.log(`Fielder ${id} moved to`, info.point);
  };

  return (
    <div className="field-wrapper" ref={fieldRef}>
      <div className="thirty-yard-circle"></div>
      <div className="pitch">
        <div className="crease-top"></div>
        <div className="crease-bottom"></div>
        <div className="stumps top"></div>
        <div className="stumps bottom"></div>
      </div>
      
      {positions.map((pos) => (
        <motion.div
          key={pos.id}
          className={`fielder ${pos.type}`}
          drag
          dragConstraints={fieldRef}
          dragElastic={0}
          dragMomentum={false}
          initial={false}
          animate={{ x: pos.x, y: pos.y }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
          onDragEnd={(e, info) => handleDragEnd(e, info, pos.id)}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 1.1 }}
        >
          {pos.label}
        </motion.div>
      ))}
    </div>
  );
}
