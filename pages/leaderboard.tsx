import React from 'react';
import { useRouter } from 'next/router';
import Leaderboard from '../components/Leaderboard.tsx';

const LeaderboardPage = () => {
    const router = useRouter();

    return (
        <div className="bg-gray-900 text-white min-h-screen font-sans flex flex-col">
            <Leaderboard onGoHome={() => router.push('/')} />
        </div>
    );
};

export default LeaderboardPage;
