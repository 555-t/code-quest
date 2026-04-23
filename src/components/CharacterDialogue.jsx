import { useState, useEffect } from 'react';

export default function CharacterDialogue({ character, text }) {
  const [displayed, setDisplayed] = useState('');
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setDisplayed('');
    setIdx(0);
  }, [text]);

  useEffect(() => {
    if (idx < text.length) {
      const timer = setTimeout(() => {
        setDisplayed((prev) => prev + text[idx]);
        setIdx((prev) => prev + 1);
      }, 25);
      return () => clearTimeout(timer);
    }
  }, [idx, text]);

  const avatarMap = {
    wizard: '🧙',
    troll: '👹',
    fairy: '🧚',
    gnome: '🧔',
    dragon: '🐉'
  };

  return (
    <div className="flex gap-4 items-start bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
      <div 
        className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-inner border-2 border-white"
        style={{ backgroundColor: character.color }}
      >
        {avatarMap[character.avatar] || '👤'}
      </div>
      <div className="flex-1 bg-gray-50 rounded-2xl rounded-tl-none p-4 relative">
        <div className="absolute -left-2 top-4 w-4 h-4 bg-gray-50 transform rotate-45"></div>
        <span className="block font-bold text-gray-800 mb-1 text-sm uppercase tracking-wide">
          {character.name}
        </span>
        <p className="text-gray-700 leading-relaxed min-h-[3rem]">
          {displayed}
          {idx < text.length && <span className="cursor text-purple-500 font-bold ml-1">|</span>}
        </p>
      </div>
    </div>
  );
}
