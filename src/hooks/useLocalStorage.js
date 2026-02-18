import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'onepageanswer_data';

const defaultData = {
  favorites: [],
  history: [],
  theme: 'dark'
};

export const useLocalStorage = () => {
  const [data, setData] = useState(defaultData);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setData(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('Failed to load from localStorage:', e);
    }
  }, []);

  const saveData = useCallback((newData) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
      setData(newData);
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  }, []);

  const addFavorite = useCallback((answer, category) => {
    const answerId = answer.core.substring(0, 20);
    const newData = {
      ...data,
      favorites: [
        {
          core: answer.core,
          empathy: answer.empathy,
          category,
          savedAt: new Date().toISOString()
        },
        ...data.favorites.filter(f => f.core !== answer.core)
      ]
    };
    saveData(newData);
  }, [data, saveData]);

  const removeFavorite = useCallback((answerCore) => {
    const newData = {
      ...data,
      favorites: data.favorites.filter(f => f.core !== answerCore)
    };
    saveData(newData);
  }, [data, saveData]);

  const isFavorite = useCallback((answerCore) => {
    return data.favorites.some(f => f.core === answerCore);
  }, [data.favorites]);

  const addToHistory = useCallback((answer, category) => {
    const newData = {
      ...data,
      history: [
        {
          ...answer,
          category,
          viewedAt: new Date().toISOString()
        },
        ...data.history.slice(0, 49)
      ]
    };
    saveData(newData);
  }, [data, saveData]);

  const setTheme = useCallback((theme) => {
    const newData = { ...data, theme };
    saveData(newData);
    document.documentElement.setAttribute('data-theme', theme);
  }, [data, saveData]);

  const clearHistory = useCallback(() => {
    const newData = { ...data, history: [] };
    saveData(newData);
  }, [data, saveData]);

  const clearAll = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setData(defaultData);
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  return {
    favorites: data.favorites,
    history: data.history,
    theme: data.theme,
    addFavorite,
    removeFavorite,
    isFavorite,
    addToHistory,
    setTheme,
    clearHistory,
    clearAll
  };
};
