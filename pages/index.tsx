import React, { useEffect, useState } from 'react';
import { SportmicroClient } from '../src/SportmicroClient';
import { Match } from '../src/types';

const Home: React.FC = () => {
    const [matches, setMatches] = useState<Match[]>([]);
    const [loading, setLoading] = useState(true);
    const client = new SportmicroClient(process.env.SPORTMICRO_API_KEY || '');

    useEffect(() => {
        const fetchMatches = async () => {
            try {
                const data = await client.getMatches();
                setMatches(data);
            } catch (error) {
                console.error('Error fetching matches:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchMatches();
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h1>NFL Live Scores</h1>
            <ul>
                {matches.map((match) => (
                    <li key={match.id}>{match.home_team} vs {match.away_team}</li>
                ))}
            </ul>
        </div>
    );
};

export default Home;