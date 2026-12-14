import fetch from 'cross-fetch';
import { Match } from './types';

export class SportmicroClient {
    private apiKey: string;
    private baseUrl: string;

    constructor(apiKey: string) {
        this.apiKey = apiKey;
        this.baseUrl = 'https://american-football.sportmicro.com';
    }

    private async request(endpoint: string, params: Record<string, string> = {}): Promise<any> {
        const url = new URL(`${this.baseUrl}${endpoint}`);
        Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));

        const response = await fetch(url.toString(), {
            headers: { 'Authorization': `Bearer ${this.apiKey}` }
        });

        if (!response.ok) {
            throw new Error(`Error fetching data: ${response.statusText}`);
        }

        return await response.json();
    }

    public async getMatches(params: Record<string, string> = {}): Promise<Match[]> {
        return await this.request('/matches', params);
    }

    public async getMatchStatistics(matchId: string) {
        return await this.request('/matches-statistics', { match_id: matchId });
    }

    public async getTeams() {
        return await this.request('/teams');
    }
}