import { motion } from 'framer-motion';

export default function WinScreen({ score, totalChapters, onRestart }) {
  const stars = score === 5 ? 3 : score >= 3 ? 2 : 1;
  const badges = [];
  
  if (score === 5) badges.push({ id: 'perfect', name: 'Perfect Score', emoji: '🌟' });
  badges.push({ id: 'dragon_slayer', name: 'Dragon Slayer', emoji: '🗡️' });

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden mt-10 p-8 text-center"
    >
      <div className="text-6xl mb-6">🏆</div>
      <h1 className="text-4xl font-extrabold text-purple-800 mb-2">Quest Complete!</h1>
      
      <div className="flex justify-center gap-2 mb-6 text-5xl">
        {[...Array(3)].map((_, i) => (
          <motion.span 
            key={i}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: i < stars ? 1 : 0.5, opacity: i < stars ? 1 : 0.3, rotate: 0 }}
            transition={{ delay: i * 0.2, type: 'spring', stiffness: 200 }}
          >
            ⭐
          </motion.span>
        ))}
      </div>

      <p className="text-2xl font-bold text-gray-700 mb-8">
        You scored {score} out of {totalChapters}!
      </p>

      <div className="bg-purple-50 rounded-xl p-6 mb-8 text-left">
        <h3 className="font-bold text-purple-900 mb-3">You learned:</h3>
        <ul className="space-y-2 text-purple-800">
          <li>✅ Variables (Storing data in jars)</li>
          <li>✅ Conditions (Making choices with if/else)</li>
          <li>✅ Loops (Repeating magic spells)</li>
          <li>✅ Functions (Reusable recipes)</li>
          <li>✅ Objects (Grouping related data)</li>
        </ul>
      </div>

      <div className="mb-8">
        <h3 className="font-bold text-gray-700 mb-3">Badges Earned:</h3>
        <div className="flex justify-center gap-4">
          {badges.map(b => (
            <div key={b.id} className="bg-gray-100 px-4 py-2 rounded-lg flex items-center gap-2 font-semibold">
              <span>{b.emoji}</span> {b.name}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4 justify-center">
        <button 
          onClick={onRestart}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-xl transition-colors shadow-md"
        >
          Play Again 🔄
        </button>
      </div>
    </motion.div>
  );
}
