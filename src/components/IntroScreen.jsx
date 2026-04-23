import { useState } from 'react';
import { motion } from 'framer-motion';

const avatars = [
  { id: 1, emoji: '🧙', name: 'Wizard' },
  { id: 2, emoji: '🧝', name: 'Elf' },
  { id: 3, emoji: '🤖', name: 'Robot' },
  { id: 4, emoji: '🦊', name: 'Fox' },
  { id: 5, emoji: '🐉', name: 'Dragon' },
  { id: 6, emoji: '🧚', name: 'Fairy' },
];

export default function IntroScreen({ onStart }) {
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(avatars[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onStart(name.trim(), avatar);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden mt-10 p-8"
    >
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-purple-800 mb-2">Code Quest</h1>
        <p className="text-lg text-gray-600">A magical coding adventure!</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            What is your name, adventurer?
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none transition-all"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Choose your avatar:
          </label>
          <div className="grid grid-cols-3 gap-3">
            {avatars.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setAvatar(a)}
                className={`text-4xl p-3 rounded-xl transition-all ${
                  avatar.id === a.id 
                    ? 'bg-purple-100 ring-2 ring-purple-500 scale-105' 
                    : 'bg-gray-50 hover:bg-gray-100 opacity-70 hover:opacity-100'
                }`}
              >
                {a.emoji}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-6 rounded-xl text-lg transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
          Start Quest! ✨
        </button>
      </form>
    </motion.div>
  );
}
