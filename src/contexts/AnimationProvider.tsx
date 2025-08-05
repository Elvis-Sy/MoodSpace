import React, { createContext, useContext, useState, useEffect } from 'react';

type AnimationType = 'none' | 'bubbles' | 'snow' | 'particles' | 'fireflies';

interface AnimationContextType {
  animationType: AnimationType;
  setAnimationType: (type: AnimationType) => void;
  isAnimationEnabled: boolean;
  setIsAnimationEnabled: (enabled: boolean) => void;
}

const AnimationContext = createContext<AnimationContextType | undefined>(undefined);

export function useAnimation() {
  const context = useContext(AnimationContext);
  if (!context) {
    throw new Error('useAnimation must be used within AnimationProvider');
  }
  return context;
}

export function AnimationProvider({ children }: { children: React.ReactNode }) {
  const [animationType, setAnimationType] = useState<AnimationType>('bubbles');
  const [isAnimationEnabled, setIsAnimationEnabled] = useState(true);

  // Load preferences from localStorage
  useEffect(() => {
    const savedType = localStorage.getItem('animation-type') as AnimationType;
    const savedEnabled = localStorage.getItem('animation-enabled');
    
    if (savedType) {
      setAnimationType(savedType);
    }
    if (savedEnabled !== null) {
      setIsAnimationEnabled(savedEnabled === 'true');
    }
  }, []);

  // Save preferences to localStorage
  useEffect(() => {
    localStorage.setItem('animation-type', animationType);
    localStorage.setItem('animation-enabled', isAnimationEnabled.toString());
  }, [animationType, isAnimationEnabled]);

  return (
    <AnimationContext.Provider value={{
      animationType,
      setAnimationType,
      isAnimationEnabled,
      setIsAnimationEnabled
    }}>
      {children}
    </AnimationContext.Provider>
  );
}