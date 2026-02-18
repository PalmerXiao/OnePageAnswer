import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { categories, getRandomAnswer } from './data/answers';
import { useLocalStorage } from './hooks/useLocalStorage';
import './index.css';

function App() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [currentAnswer, setCurrentAnswer] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('random');
  const [showFavorites, setShowFavorites] = useState(false);
  const { 
    favorites, 
    theme, 
    addFavorite, 
    removeFavorite, 
    isFavorite, 
    addToHistory,
    setTheme 
  } = useLocalStorage();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleFlip = useCallback(() => {
    if (isFlipping || isFlipped) return;
    
    setIsFlipping(true);
    
    setTimeout(() => {
      const answer = getRandomAnswer(selectedCategory);
      setCurrentAnswer(answer);
      addToHistory(answer, selectedCategory);
      setIsFlipped(true);
      setIsFlipping(false);
      
      if (navigator.vibrate) {
        navigator.vibrate(10);
      }
    }, 300);
  }, [isFlipping, isFlipped, selectedCategory, addToHistory]);

  const handleReset = useCallback(() => {
    setIsFlipped(false);
    setCurrentAnswer(null);
  }, []);

  const handleCategoryChange = useCallback((categoryId) => {
    setSelectedCategory(categoryId);
    if (isFlipped) {
      handleReset();
    }
  }, [isFlipped, handleReset]);

  const toggleFavorite = useCallback(() => {
    if (!currentAnswer) return;
    
    if (isFavorite(currentAnswer.core)) {
      removeFavorite(currentAnswer.core);
    } else {
      addFavorite(currentAnswer, selectedCategory);
    }
  }, [currentAnswer, selectedCategory, isFavorite, addFavorite, removeFavorite]);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  const handleSwipe = useCallback((e) => {
    if (!isFlipped && (e.velocityX > 500 || (e.direction === 'right' && e.distance > 100))) {
      handleFlip();
    }
  }, [isFlipped, handleFlip]);

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">答案之书</div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            className="theme-toggle" 
            onClick={toggleTheme}
            aria-label="切换主题"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button 
            className="theme-toggle" 
            onClick={() => setShowFavorites(true)}
            aria-label="查看收藏"
            style={{ position: 'relative' }}
          >
            ⭐
            {favorites.length > 0 && (
              <span style={{
                position: 'absolute',
                top: '-5px',
                right: '-5px',
                background: '#c9a87c',
                color: 'white',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                fontSize: '0.7rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {favorites.length}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="main-content">
        <motion.div 
          className="book-container"
          onTap={!isFlipped ? handleFlip : undefined}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(e, { offset, velocity }) => {
            if (!isFlipped && (offset.x > 100 || velocity.x > 500)) {
              handleFlip();
            }
          }}
        >
          <motion.div
            className="book"
            initial={false}
            animate={{ 
              rotateY: isFlipped ? -180 : 0,
              scale: isFlipping ? 0.95 : 1
            }}
            transition={{ 
              duration: 0.6, 
              ease: [0.4, 0, 0.2, 1]
            }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.div 
              className="book-cover"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <motion.h1 
                className="book-cover-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                答案之书
              </motion.h1>
              <motion.p 
                className="book-cover-subtitle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                心中默念你的问题<br />然后翻书
              </motion.p>
              <motion.div 
                className="book-cover-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <span>👆</span> 点击或滑动翻页
              </motion.div>
            </motion.div>

            <motion.div 
              className="book-pages"
              style={{ 
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)'
              }}
            >
              <div className="page-spine" />
              <AnimatePresence mode="wait">
                {currentAnswer && (
                  <motion.div 
                    className="answer-content"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.p 
                      className="answer-core"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      {currentAnswer.core}
                    </motion.p>
                    <motion.p 
                      className="answer-empathy"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      {currentAnswer.empathy}
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </motion.div>

        {!isFlipped && (
          <motion.div 
            className="category-tabs"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`category-tab ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                <span>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </motion.div>
        )}

        <AnimatePresence>
          {isFlipped && currentAnswer && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.3 }}
              className="action-buttons"
            >
              <motion.button 
                className="action-btn primary"
                onClick={toggleFavorite}
                whileTap={{ scale: 0.95 }}
                style={{ flex: 1 }}
              >
                {isFavorite(currentAnswer.core) ? '❤️ 已收藏' : '🤍 收藏答案'}
              </motion.button>
              <motion.button 
                className="action-btn secondary"
                onClick={handleReset}
                whileTap={{ scale: 0.95 }}
                style={{ flex: 1 }}
              >
                🔄 再次提问
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="footer-hint">
          {isFlipped ? '点击"再次提问"获取新答案' : '选择分类后点击书本翻页'}
        </p>
      </main>

      <AnimatePresence>
        {showFavorites && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0,0,0,0.8)',
              zIndex: 100,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '1rem'
            }}
            onClick={() => setShowFavorites(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              style={{
                background: 'var(--card-bg)',
                borderRadius: '16px',
                padding: '1.5rem',
                maxWidth: '400px',
                width: '100%',
                maxHeight: '80vh',
                overflow: 'auto'
              }}
              onClick={e => e.stopPropagation()}
            >
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginBottom: '1rem'
              }}>
                <h2 style={{ fontFamily: 'var(--font-serif)' }}>我的收藏</h2>
                <button 
                  onClick={() => setShowFavorites(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.5rem',
                    cursor: 'pointer',
                    color: 'var(--text-secondary)'
                  }}
                >
                  ×
                </button>
              </div>
              
              {favorites.length === 0 ? (
                <p style={{ 
                  textAlign: 'center', 
                  color: 'var(--text-secondary)',
                  padding: '2rem 0'
                }}>
                  还没有收藏的答案
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {favorites.map((fav, idx) => (
                    <motion.div
                      key={fav.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      style={{
                        padding: '1rem',
                        background: 'var(--bg-secondary)',
                        borderRadius: '12px'
                      }}
                    >
                      <p style={{ 
                        fontFamily: 'var(--font-serif)',
                        fontWeight: 600,
                        color: 'var(--accent-deep)',
                        marginBottom: '0.5rem'
                      }}>
                        {fav.core}
                      </p>
                      <p style={{ 
                        fontSize: '0.85rem', 
                        color: 'var(--text-secondary)',
                        marginBottom: '0.5rem'
                      }}>
                        {fav.empathy || fav.ego}
                      </p>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between',
                        fontSize: '0.75rem',
                        color: 'var(--text-secondary)',
                        opacity: 0.7
                      }}>
                        <span>{categories.find(c => c.id === fav.category)?.label || '随机'}</span>
                        <span>{new Date(fav.savedAt).toLocaleDateString()}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
