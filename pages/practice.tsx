import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { GameContainer } from '../components/GameContainer.tsx';
import { useAppContext } from '../contexts/AppContext.tsx';

const PracticeGamePage = () => {
    const router = useRouter();
    const { user, streak } = useAppContext();
    const [gameKey, setGameKey] = useState(1);

    // This effect ensures that if we navigate to the same page, we get a new puzzle
    useEffect(() => {
        setGameKey(prev => prev + 1);
    }, [router.asPath]);

    const handlePracticeAgain = () => {
      // router.replace will re-trigger the useEffect and give us a new key
      router.replace('/practice', undefined, { shallow: true });
    };

    return (
        <div className="bg-gray-900 text-white min-h-screen font-sans flex flex-col">
            <GameContainer 
                key={gameKey}
                mode="practice" 
                user={user}
                streak={streak}
                onGoHome={() => router.push('/')}
                onDailyWin={() => {}} // No streak for practice
                onPracticeAgain={handlePracticeAgain}
                onViewLeaderboard={() => {}} // No leaderboard from practice result
            />
        </div>
    );
};

export default PracticeGamePage;
