import React, { useState } from 'react';
import { Heart } from 'lucide-react';

export default function App() {
  const [maybeSize, setMaybeSize] = useState(1);
  const [showResult, setShowResult] = useState(false);
  const [hearts, setHearts] = useState([]);

  const buttonTexts = {
    maybe: [
      'FORSE',
      'FORSE? 🤔',
      'FORSE DAI 😏',
      'FORSE SÌ PERÒ 💭',
      'MA FORSE EH! 🎯',
      'FORSE FORSE 💫',
      'PROBABILMENTE FORSE ✨',
      'QUASI SICURO FORSE 🌟',
      'FORSE È LA RISPOSTA 💝'
    ],
    yes: [
      'Sì',
      'SÌ!',
      'SÌ! 💕',
      'CERTO! 💖'
    ],
    no: [
      'No',
      'NO!',
      'NO! 💔',
      'ASSOLUTAMENTE NO! 😢'
    ]
  };

  const getButtonText = (type, size) => {
    const texts = buttonTexts[type];
    const index = Math.min(Math.floor(size / 1.5), texts.length - 1);
    return texts[index];
  };

  const handleClick = (answer) => {
    if (answer === 'maybe') {
      // Crea cuoricini quando clicca FORSE
      const newHearts = Array.from({ length: 20 }, (_, i) => ({
        id: Date.now() + i,
        left: Math.random() * 100,
        delay: Math.random() * 0.5
      }));
      setHearts(newHearts);
      
      setTimeout(() => {
        setShowResult(true);
      }, 500);
    } else {
      // Ingrandisce FORSE quando clicca SI o NO
      setMaybeSize(prev => prev + 1.5);
      
      // Trigger riposizionamento pulsanti
      const buttons = document.querySelectorAll('.game-button');
      buttons.forEach(btn => {
        btn.style.animation = 'none';
        setTimeout(() => {
          btn.style.animation = '';
        }, 10);
      });
    }
  };

  if (showResult) {
    return (
      <div className="game-container result-view">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&family=Poppins:wght@400;600;700&display=swap');
          
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          .game-container {
            min-height: 100vh;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            position: relative;
            overflow: hidden;
            font-family: 'Poppins', sans-serif;
          }

          .result-view {
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          }

          .floating-heart {
            position: absolute;
            color: rgba(255, 255, 255, 0.6);
            animation: float-away linear forwards;
          }

          @keyframes float-away {
            from {
              transform: translateY(0) scale(0) rotate(0deg);
              opacity: 0;
            }
            20% {
              opacity: 1;
              transform: translateY(-20vh) scale(1) rotate(180deg);
            }
            to {
              transform: translateY(-120vh) scale(0.5) rotate(720deg);
              opacity: 0;
            }
          }

          .result-container {
            text-align: center;
            animation: fadeIn 0.8s ease;
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: scale(0.8);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          .result-emoji {
            font-size: 8rem;
            margin-bottom: 2rem;
            animation: bounce 1s infinite;
          }

          @keyframes bounce {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-20px);
            }
          }

          .result-text {
            font-family: 'Caveat', cursive;
            font-size: 3.5rem;
            color: white;
            text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.3);
            line-height: 1.4;
            font-weight: 700;
            margin-bottom: 1rem;
          }

          .result-subtext {
            font-family: 'Poppins', sans-serif;
            font-size: 1.5rem;
            color: rgba(255, 255, 255, 0.95);
            font-weight: 600;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
          }

          .signature {
            font-family: 'Caveat', cursive;
            font-size: 2rem;
            color: rgba(255, 255, 255, 0.9);
            margin-top: 2rem;
            font-style: italic;
          }
        `}</style>

        {hearts.map(heart => (
          <Heart
            key={heart.id}
            className="floating-heart"
            size={40}
            fill="currentColor"
            style={{
              left: `${heart.left}%`,
              bottom: '50%',
              animationDelay: `${heart.delay}s`,
              animationDuration: '3s'
            }}
          />
        ))}

        <div className="result-container">
          <div className="result-emoji">🤷‍♂️💝</div>
          <div className="result-text">
            Te lo avevo detto Arianna...<br />
            FORSE ci vediamo a Pasqua! 🐰
          </div>
          <div className="result-subtext">
            (Ma probabilmente sì dai 😏)
          </div>
          <div className="signature">
            Il tuo regalo di San Valentino ♥
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="game-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&family=Poppins:wght@400;600;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .game-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
          overflow: hidden;
          font-family: 'Poppins', sans-serif;
        }

        .game-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
          pointer-events: none;
        }

        .content-wrapper {
          text-align: center;
          max-width: 800px;
          width: 100%;
          position: relative;
          z-index: 1;
        }

        .header {
          margin-bottom: 3rem;
          animation: slideDown 0.8s ease;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .valentine-badge {
          display: inline-block;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          padding: 0.5rem 1.5rem;
          border-radius: 30px;
          font-size: 0.9rem;
          font-weight: 600;
          color: white;
          margin-bottom: 1.5rem;
          border: 2px solid rgba(255, 255, 255, 0.3);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .main-question {
          font-family: 'Caveat', cursive;
          font-size: 3rem;
          color: white;
          text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.2);
          line-height: 1.3;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .question-highlight {
          color: #ffd700;
          font-size: 3.5rem;
          display: block;
          margin-top: 0.5rem;
        }

        .buttons-container {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          margin-top: 3rem;
          position: relative;
          min-height: 300px;
          transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        .game-button {
          background: white;
          border: none;
          border-radius: 20px;
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          position: relative;
          overflow: hidden;
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-10px) rotate(1deg);
          }
          50% {
            transform: translateY(0px) rotate(0deg);
          }
          75% {
            transform: translateY(-5px) rotate(-1deg);
          }
        }

        .game-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, transparent 100%);
          pointer-events: none;
        }

        .game-button:hover {
          transform: translateY(-5px) scale(1.05);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
        }

        .game-button:active {
          transform: translateY(-2px) scale(0.98);
        }

        .yes-button {
          padding: 1.2rem 3rem;
          font-size: 1.3rem;
          background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
          color: white;
          animation: float 3s ease-in-out infinite;
          animation-delay: 0.5s;
        }

        .no-button {
          padding: 1.2rem 3rem;
          font-size: 1.3rem;
          background: linear-gradient(135deg, #eb3349 0%, #f45c43 100%);
          color: white;
          animation: float 3s ease-in-out infinite;
          animation-delay: 1s;
        }

        .maybe-button {
          padding: calc(1rem * var(--size)) calc(2.5rem * var(--size));
          font-size: calc(1.2rem * var(--size));
          background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
          color: #333;
          animation: float-maybe 2.5s ease-in-out infinite, pulse-glow 2s infinite;
          font-weight: 900;
          letter-spacing: 0.05em;
          animation-delay: 0s, 0s;
        }

        @keyframes float-maybe {
          0%, 100% {
            transform: translateY(0px) scale(1) rotate(0deg);
          }
          33% {
            transform: translateY(-15px) scale(1.02) rotate(2deg);
          }
          66% {
            transform: translateY(-8px) scale(0.98) rotate(-2deg);
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 10px 30px rgba(255, 215, 0, 0.4);
          }
          50% {
            box-shadow: 0 10px 50px rgba(255, 215, 0, 0.7);
          }
        }

        @media (max-width: 768px) {
          .main-question {
            font-size: 2rem;
          }

          .question-highlight {
            font-size: 2.5rem;
          }

          .buttons-container {
            flex-direction: column;
          }

          .game-button {
            width: 100%;
            max-width: 300px;
          }
        }
      `}</style>

      <div className="content-wrapper">
        <div className="header">
          <div className="valentine-badge">
            💝 Regalo di San Valentino 2026 💝
          </div>
          <h1 className="main-question">
            Questo è il mio regalo di San Valentino:
            <span className="question-highlight">
              Ci rivedremo a Pasqua? 🐣
            </span>
          </h1>
        </div>

        <div className="buttons-container">
          <button 
            className="game-button yes-button"
            onClick={() => handleClick('yes')}
          >
            {getButtonText('yes', maybeSize)}
          </button>

          <button 
            className="game-button no-button"
            onClick={() => handleClick('no')}
          >
            {getButtonText('no', maybeSize)}
          </button>

          <button 
            className="game-button maybe-button"
            onClick={() => handleClick('maybe')}
            style={{
              '--size': maybeSize
            }}
          >
            {getButtonText('maybe', maybeSize)}
          </button>
        </div>
      </div>
    </div>
  );
}
