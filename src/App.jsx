import { useState, useEffect } from 'react';
import IntroScreen from './components/IntroScreen';
import GameEngine from './components/GameEngine';

export default function App() {
  const [playerInfo, setPlayerInfo] = useState(null);

  useEffect(() => {
    // Check if player has an active session
    const saved = localStorage.getItem('codeQuestProgress');
    if (saved) {
      const parsed = JSON.parse(saved);
      // We don't save the full avatar object, so we might need them to pick again 
      // or we just save avatar in progress too. Let's assume we want them to enter name if no full info.
      // But for simplicity, we'll wait for them to start from Intro unless we have full info.
    }
  }, []);

  const handleStart = (name, avatar) => {
    setPlayerInfo({ name, avatar });
  };

  const handleRestart = () => {
    setPlayerInfo(null);
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      {!playerInfo ? (
        <IntroScreen onStart={handleStart} />
      ) : (
        <GameEngine playerInfo={playerInfo} onRestart={handleRestart} />
      )}
    </div>
  );
}
