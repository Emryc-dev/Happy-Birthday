import React from 'react';
import ReactConfetti from 'react-confetti';
import { useWindowSize } from 'react-use';

interface PetalConfettiProps {
  isActive: boolean;
}

const PetalConfetti: React.FC<PetalConfettiProps> = ({ isActive }) => {
  const { width, height } = useWindowSize();

  if (!isActive) return null;

  return (
    <ReactConfetti
      width={width}
      height={height}
      numberOfPieces={300}
      gravity={0.15} // Slower fall like petals
      wind={0.02}
      colors={[
        '#FFC0CB', // Pink
        '#FF69B4', // HotPink
        '#FF1493', // DeepPink
        '#DB7093', // PaleVioletRed
        '#FFF0F5', // LavenderBlush
      ]}
      drawShape={(ctx) => {
        // Draw a simple petal/circle shape
        ctx.beginPath();
        for (let i = 0; i < 22; i++) {
          const angle = 0.35 * i;
          const x = (0.2 + 1.5 * angle) * Math.cos(angle);
          const y = (0.2 + 1.5 * angle) * Math.sin(angle);
          ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fill();
        ctx.closePath();
      }}
    />
  );
};

export default PetalConfetti;