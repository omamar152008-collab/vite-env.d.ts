import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import ImageGenerator from './components/ImageGenerator';
import AuthModal from './components/AuthModal';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [generationsUsed, setGenerationsUsed] = useState<number>(0);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);

  // Load state from local storage on mount
  useEffect(() => {
    const storedLogin = localStorage.getItem('amar_is_logged_in');
    const storedGens = localStorage.getItem('amar_generations_used');

    if (storedLogin === 'true') {
      setIsLoggedIn(true);
    }
    if (storedGens) {
      setGenerationsUsed(parseInt(storedGens, 10));
    }
  }, []);

  const handleLogin = (provider: string) => {
    // In a real production app, this would redirect to an OAuth endpoint.
    // For this demonstration, we simulate a successful login and save to localStorage.
    console.log(`Logging in via ${provider}...`);
    
    setTimeout(() => {
      localStorage.setItem('amar_is_logged_in', 'true');
      setIsLoggedIn(true);
      setShowAuthModal(false);
    }, 1000);
  };

  const checkLimitAndProceed = (): boolean => {
    if (isLoggedIn) return true;

    if (generationsUsed >= 2) {
      setShowAuthModal(true);
      return false;
    }

    // Increment usage
    const newCount = generationsUsed + 1;
    setGenerationsUsed(newCount);
    localStorage.setItem('amar_generations_used', newCount.toString());
    return true;
  };

  return (
    <div className="min-h-screen bg-black text-white font-body pb-12">
      <Hero />
      
      <div className="container mx-auto px-4 -mt-20 relative z-20 space-y-12">
        <ImageGenerator onCheckLimit={checkLimitAndProceed} />
      </div>

      <AuthModal 
        isOpen={showAuthModal} 
        onLogin={handleLogin} 
        onClose={() => setShowAuthModal(false)}
      />

      <footer className="text-center py-8 text-gray-600 mt-12 border-t border-gray-900">
        <p className="font-display tracking-widest text-sm">AMAR SCRIPT &copy; 2025</p>
        <p className="text-xs mt-2">Powered by Gemini Nano Banana Pro</p>
        {!isLoggedIn && (
           <p className="text-xs text-amar-purple mt-1">
             Free Trial: {generationsUsed}/2 Used
           </p>
        )}
      </footer>
    </div>
  );
};

export default App;