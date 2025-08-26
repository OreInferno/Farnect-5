import React from 'react';
import { useRouter } from 'next/router';
import { GameContainer } from '../components/GameContainer.tsx';
import { useAppContext } from '../contexts/AppContext.tsx';

const DailyGamePage = () => {
    const router = useRouter();
    const { user, streak, handleDailyWin } = useAppContext();

    return (
        <div className="bg-gray-900 text-white min-h-screen font-sans flex flex-col">
            <GameContainer 
                key="daily"
                mode="daily" 
                user={user} 
                streak={streak}
                onGoHome={() => router.push('/')} 
                onDailyWin={handleDailyWin}
                onPracticeAgain={() => router.replace('/practice')} // For consistency, though not used here
                onViewLeaderboard={() => router.push('/leaderboard')}
            />
        </div>
    );
};

export default DailyGamePage;
