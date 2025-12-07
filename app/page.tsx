'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Scene {
  id: number;
  text: string;
  characters: string[];
  background: string;
}

const scenes: Scene[] = [
  {
    id: 1,
    text: 'राजस्थान की तपती धरती पर रहने वाली एक दादी को हमेशा से ठंड पसंद थी।',
    characters: ['grandma'],
    background: 'desert'
  },
  {
    id: 2,
    text: 'एक दिन दादी ने सोचा— "क्यों न मैं यहाँ गरमी में एक बर्फ़ का घर बना लूँ!"',
    characters: ['grandma-thinking'],
    background: 'desert'
  },
  {
    id: 3,
    text: 'दादी मैदान में पहुँची और ठंडी–ठंडी जादुई बर्फ़ इकट्ठा करने लगी।',
    characters: ['grandma-collecting'],
    background: 'desert-ice'
  },
  {
    id: 4,
    text: 'लेकिन बर्फ़ उठाते-उठाते उनका हाथ थक गया।',
    characters: ['grandma-tired'],
    background: 'desert-ice'
  },
  {
    id: 5,
    text: 'तभी पेड़ पर बैठा एक शरारती बंदर उछलकर नीचे आया और बोला— "दादी, मैं मदद करूँ?"',
    characters: ['grandma-tired', 'monkey-jumping'],
    background: 'desert-ice'
  },
  {
    id: 6,
    text: 'दादी हँसकर बोलीं— "क्यों नहीं बेटा, आज हम दोनों मिलकर राजस्थान में बर्फ़ का महल बनाएँगे!"',
    characters: ['grandma-happy', 'monkey'],
    background: 'desert-ice'
  },
  {
    id: 7,
    text: 'दोनों ने मिलकर गोल–गोल बर्फ़ के ब्लॉक बनाए, उन्हें जोड़कर एक सुंदर सफेद घर तैयार किया।',
    characters: ['grandma-building', 'monkey-building'],
    background: 'building-ice-house'
  },
  {
    id: 8,
    text: 'दादी ने दरवाज़े पर एक छोटी रंगोली भी बना दी—बर्फ़ की बनी हुई!',
    characters: ['grandma-rangoli'],
    background: 'ice-house-rangoli'
  },
  {
    id: 9,
    text: 'अंत में बंदर ने अपनी पूँछ से घर की छत साफ की और बोला— "दादी, ये घर तो पूरा राजसी लग रहा है!"',
    characters: ['monkey-cleaning', 'grandma-watching'],
    background: 'ice-house-complete'
  },
  {
    id: 10,
    text: 'शाम होने तक दोनों उस ठंडे घर में बैठकर छाछ पीते हुए राजस्थान की गर्मी से बचते रहे।',
    characters: ['grandma-relaxing', 'monkey-relaxing'],
    background: 'ice-house-sunset'
  }
];

export default function Home() {
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTitle, setShowTitle] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentScene < scenes.length - 1) {
      interval = setInterval(() => {
        setCurrentScene(prev => prev + 1);
      }, 5000);
    } else if (currentScene >= scenes.length - 1) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentScene]);

  const startStory = () => {
    setShowTitle(false);
    setCurrentScene(0);
    setIsPlaying(true);
  };

  const nextScene = () => {
    if (currentScene < scenes.length - 1) {
      setCurrentScene(prev => prev + 1);
    }
  };

  const prevScene = () => {
    if (currentScene > 0) {
      setCurrentScene(prev => prev - 1);
    }
  };

  const resetStory = () => {
    setCurrentScene(0);
    setIsPlaying(false);
    setShowTitle(true);
  };

  const renderCharacter = (character: string, index: number) => {
    const baseClass = "absolute transition-all duration-500";
    const positionClass = index === 0 ? "left-1/4" : "right-1/4";

    switch(character) {
      case 'grandma':
      case 'grandma-thinking':
      case 'grandma-tired':
      case 'grandma-happy':
      case 'grandma-building':
      case 'grandma-rangoli':
      case 'grandma-watching':
      case 'grandma-relaxing':
        return (
          <motion.div
            key={character}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className={`${baseClass} ${positionClass} bottom-20`}
          >
            <div className="relative">
              {/* Grandma character */}
              <div className="text-8xl animate-bounce-slow">👵🏽</div>
              {character === 'grandma-thinking' && (
                <div className="absolute -top-16 -right-8 text-4xl animate-float">💭🧊</div>
              )}
              {character === 'grandma-tired' && (
                <div className="absolute -top-16 -right-8 text-4xl">😮‍💨</div>
              )}
              {character === 'grandma-happy' && (
                <div className="absolute -top-16 -right-8 text-4xl animate-bounce">😊</div>
              )}
            </div>
          </motion.div>
        );

      case 'monkey':
      case 'monkey-jumping':
      case 'monkey-building':
      case 'monkey-cleaning':
      case 'monkey-relaxing':
        return (
          <motion.div
            key={character}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: character === 'monkey-jumping' ? [0, -30, 0] : 0
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{
              duration: 0.5,
              y: { repeat: character === 'monkey-jumping' ? Infinity : 0, duration: 1 }
            }}
            className={`${baseClass} ${positionClass} bottom-20`}
          >
            <div className="text-8xl">🐵</div>
          </motion.div>
        );

      case 'grandma-collecting':
        return (
          <motion.div
            key={character}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`${baseClass} left-1/3 bottom-20`}
          >
            <div className="relative">
              <div className="text-8xl">👵🏽</div>
              <motion.div
                className="absolute -right-12 top-4 text-5xl"
                animate={{ rotate: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 1 }}
              >
                🧊
              </motion.div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  const getBackgroundElements = (background: string) => {
    switch(background) {
      case 'desert':
        return (
          <>
            <motion.div
              className="absolute top-10 right-10 text-9xl"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            >
              ☀️
            </motion.div>
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-orange-300 to-transparent"></div>
            <div className="absolute bottom-0 left-10 text-6xl">🌵</div>
            <div className="absolute bottom-0 right-20 text-6xl">🌵</div>
          </>
        );

      case 'desert-ice':
        return (
          <>
            <motion.div className="absolute top-10 right-10 text-9xl">☀️</motion.div>
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-orange-300 to-transparent"></div>
            <motion.div
              className="absolute bottom-32 left-1/2 -translate-x-1/2 text-7xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              🧊🧊🧊
            </motion.div>
          </>
        );

      case 'building-ice-house':
        return (
          <>
            <motion.div className="absolute top-10 right-10 text-8xl">☀️</motion.div>
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1 }}
            >
              <div className="relative">
                <div className="text-9xl">🏠</div>
                <motion.div
                  className="absolute inset-0 text-9xl"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  ✨
                </motion.div>
              </div>
            </motion.div>
          </>
        );

      case 'ice-house-rangoli':
        return (
          <>
            <div className="absolute top-10 right-10 text-8xl">☀️</div>
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 text-9xl">🏠</div>
            <motion.div
              className="absolute bottom-48 left-1/2 -translate-x-1/2 text-6xl"
              initial={{ scale: 0, rotate: 0 }}
              animate={{ scale: 1, rotate: 360 }}
              transition={{ duration: 1 }}
            >
              🌸🌺🌸
            </motion.div>
          </>
        );

      case 'ice-house-complete':
      case 'ice-house-sunset':
        return (
          <>
            <motion.div
              className={`absolute top-10 right-10 text-8xl ${background === 'ice-house-sunset' ? 'text-orange-500' : ''}`}
            >
              {background === 'ice-house-sunset' ? '🌅' : '☀️'}
            </motion.div>
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 text-9xl">🏠</div>
            <div className="absolute bottom-44 left-1/2 -translate-x-1/2 text-5xl">🌸🌺🌸</div>
            {background === 'ice-house-sunset' && (
              <div className="absolute inset-0 bg-gradient-to-b from-orange-200 via-pink-200 to-purple-200 opacity-40"></div>
            )}
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        {showTitle ? (
          <motion.div
            key="title"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center max-w-4xl"
          >
            <motion.h1
              className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-blue-500 mb-8"
              animate={{
                backgroundPosition: ['0%', '100%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              दादी और बंदर का<br />बर्फ़ का घर
            </motion.h1>

            <motion.div
              className="text-8xl mb-8 flex justify-center gap-8"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <span>👵🏽</span>
              <span>🏠</span>
              <span>🐵</span>
            </motion.div>

            <p className="text-2xl md:text-3xl text-gray-700 mb-12 font-semibold">
              राजस्थान की गर्मी में एक अनोखी कहानी
            </p>

            <motion.button
              onClick={startStory}
              className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-12 py-6 rounded-full text-2xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              कहानी शुरू करें 🎬
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="story"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-7xl"
          >
            {/* Story Scene */}
            <div className="relative bg-gradient-to-b from-sky-200 to-orange-100 rounded-3xl shadow-2xl overflow-hidden" style={{ height: '600px' }}>
              {/* Background Elements */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`bg-${currentScene}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {getBackgroundElements(scenes[currentScene].background)}
                </motion.div>
              </AnimatePresence>

              {/* Characters */}
              <AnimatePresence mode="wait">
                {scenes[currentScene].characters.map((character, index) => (
                  <div key={`${currentScene}-${character}`}>
                    {renderCharacter(character, index)}
                  </div>
                ))}
              </AnimatePresence>

              {/* Scene Counter */}
              <div className="absolute top-4 left-4 bg-white/80 backdrop-blur px-4 py-2 rounded-full text-sm font-semibold">
                दृश्य {currentScene + 1} / {scenes.length}
              </div>
            </div>

            {/* Story Text */}
            <motion.div
              key={currentScene}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 bg-white rounded-2xl p-8 shadow-xl"
            >
              <p className="text-2xl md:text-3xl text-center font-semibold text-gray-800 leading-relaxed">
                {scenes[currentScene].text}
              </p>
            </motion.div>

            {/* Controls */}
            <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
              <button
                onClick={prevScene}
                disabled={currentScene === 0}
                className="bg-gray-500 text-white px-6 py-3 rounded-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 transition-all"
              >
                ⬅️ पिछला
              </button>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
              >
                {isPlaying ? '⏸️ रोकें' : '▶️ चलाएं'}
              </button>

              <button
                onClick={nextScene}
                disabled={currentScene === scenes.length - 1}
                className="bg-blue-500 text-white px-6 py-3 rounded-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 transition-all"
              >
                अगला ➡️
              </button>

              <button
                onClick={resetStory}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
              >
                🔄 फिर से शुरू करें
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mt-6 w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-orange-500 via-pink-500 to-blue-500"
                initial={{ width: 0 }}
                animate={{ width: `${((currentScene + 1) / scenes.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
