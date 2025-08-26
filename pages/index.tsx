import React from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import LandingPage from '../components/Landing.tsx';
import { useAppContext } from '../contexts/AppContext.tsx';

const Home = () => {
    const router = useRouter();
    const { streak, showStreakAnimation, signIn } = useAppContext();

    // TODO: Replace with your final deployed URL!
    const appUrl = "https://your-app-url.com";

    return (
        <>
            <Head>
                <title>Farnect</title>
                <meta property="og:title" content="Farnect - A Word Connections Game" />
                <meta property="og:description" content="Create four groups of four! A new puzzle every day." />
                <meta property="og:image" content={`${appUrl}/farnect-og.png`} />
                <meta property="fc:frame" content="vNext" />
                <meta property="fc:frame:image" content={`${appUrl}/farnect-frame.png`} />
                <meta property="fc:frame:button:1" content="Play Farnect" />
                <meta property="fc:frame:button:1:action" content="link" />
                <meta property="fc:frame:button:1:target" content={appUrl} />
            </Head>
            <div className="bg-gray-900 text-white min-h-screen font-sans flex flex-col">
                <LandingPage 
                    onPlayDaily={() => router.push('/daily')}
                    onPlayPractice={() => router.push('/practice')}
                    onViewLeaderboard={() => router.push('/leaderboard')}
                    onSignIn={signIn}
                    streak={streak}
                    showStreakAnimation={showStreakAnimation}
                />
            </div>
        </>
    );
};

export default Home;
