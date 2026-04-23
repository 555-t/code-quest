import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { chapters } from '../data/chapters';
import CharacterDialogue from './CharacterDialogue';
import HintButton from './HintButton';
import WinScreen from './WinScreen';

export default function GameEngine({ playerInfo, onRestart }) {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [gameOver, setGameOver] = useState(false);

  // Load progress
  useEffect(() => {
    const saved = localStorage.getItem('codeQuestProgress');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.name === playerInfo.name) {
        setCurrentChapter(parsed.chapter || 0);
        setScore(parsed.score || 0);
      }
    }
  }, [playerInfo.name]);

  // Save progress
  useEffect(() => {
    if (!gameOver) {
      localStorage.setItem('codeQuestProgress', JSON.stringify({
        name: playerInfo.name,
        chapter: currentChapter,
        score
      }));
    } else {
      localStorage.removeItem('codeQuestProgress');
    }
  }, [currentChapter, score, playerInfo.name, gameOver]);

  const handleOptionSelect = (option, index) => {
    if (answered) return;
    
    setAnswered(true);
    setSelectedOption(index);
    
    if (option.correct) {
      setScore(prev => prev + 1);
      // Play sound here if Howler was added
    }
  };

  const handleNext = () => {
    if (currentChapter < chapters.length - 1) {
      setCurrentChapter(prev => prev + 1);
      setAnswered(false);
      setSelectedOption(null);
    } else {
      setGameOver(true);
    }
  };

  if (gameOver) {
    return <WinScreen score={score} totalChapters={chapters.length} onRestart={onRestart} />;
  }

  const chapter = chapters[currentChapter];

  const pageVariants = {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -60 }
  };

  return (
    <div className="max-w-2xl mx-auto w-full">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{playerInfo.avatar.emoji}</span>
          <span className="font-bold text-lg">{playerInfo.name}</span>
        </div>
        <div className="flex items-center gap-2 font-bold text-amber-500 bg-amber-50 px-3 py-1 rounded-full">
          <span>⭐</span>
          <span>{score} / 5</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentChapter}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.3 }}
          className="space-y-6 pb-20"
        >
          {/* Chapter Title & Scene */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <div className="bg-purple-700 text-white p-4">
              <div className="text-sm font-bold text-purple-200 uppercase tracking-wider mb-1">
                {chapter.concept}
              </div>
              <h2 className="text-2xl font-extrabold">{chapter.title}</h2>
            </div>
            <div className="p-6 text-gray-700 text-lg leading-relaxed bg-purple-50/30">
              {chapter.scene}
            </div>
          </div>

          {/* Dialogue */}
          {chapter.characters.map((char, i) => (
            <CharacterDialogue key={i} character={char} text={char.dialogue} />
          ))}

          {/* Concept & Code */}
          <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100 shadow-sm">
            <h3 className="font-bold text-emerald-800 mb-2 flex items-center gap-2">
              <span>📖</span> Concept Explanation
            </h3>
            <p className="text-emerald-900 mb-4">{chapter.conceptExplain}</p>
            <div className="bg-gray-900 text-green-400 font-mono p-4 rounded-xl text-sm overflow-x-auto whitespace-pre">
              {chapter.code}
            </div>
          </div>

          {/* Challenge Panel */}
          <div className="bg-white rounded-2xl shadow-md p-6 border-t-4 border-blue-500">
            <h3 className="text-xl font-bold text-gray-800 mb-4">{chapter.question}</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              {chapter.options.map((opt, i) => {
                let btnClass = "bg-gray-50 hover:bg-gray-100 border-2 border-gray-200 text-gray-700";
                
                if (answered) {
                  if (opt.correct) {
                    btnClass = "bg-green-100 border-green-500 text-green-800 shadow-inner";
                  } else if (selectedOption === i) {
                    btnClass = "bg-red-100 border-red-500 text-red-800 opacity-70";
                  } else {
                    btnClass = "bg-gray-50 border-gray-200 text-gray-400 opacity-50";
                  }
                }

                return (
                  <button
                    key={i}
                    disabled={answered}
                    onClick={() => handleOptionSelect(opt, i)}
                    className={`p-4 rounded-xl font-semibold text-left transition-all ${btnClass}`}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>

            {/* Feedback */}
            {answered && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl font-medium mt-4 ${
                  chapter.options[selectedOption].correct 
                    ? 'bg-green-100 text-green-800 border border-green-200' 
                    : 'bg-red-100 text-red-800 border border-red-200'
                }`}
              >
                {chapter.options[selectedOption].correct 
                  ? chapter.feedbackCorrect 
                  : chapter.feedbackWrong}
              </motion.div>
            )}

            {/* Hint */}
            {!answered && (
              <HintButton concept={chapter.concept} question={chapter.question} />
            )}

            {/* Next Button */}
            {answered && (
              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleNext}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-md transition-colors flex items-center gap-2"
                >
                  {currentChapter < chapters.length - 1 ? 'Next Chapter' : 'Finish Quest'} 
                  <span>→</span>
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Progress Pips */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-10">
        <div className="max-w-2xl mx-auto flex justify-center gap-3">
          {chapters.map((_, i) => (
            <div 
              key={i} 
              className={`w-3 h-3 rounded-full transition-colors ${
                i < currentChapter ? 'bg-green-500' 
                : i === currentChapter ? 'bg-purple-600 ring-4 ring-purple-200' 
                : 'bg-gray-300'
              }`} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}
