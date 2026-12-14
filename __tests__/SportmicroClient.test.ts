import { SportmicroClient } from '../src/SportmicroClient';
import { Match } from '../src/types';
import fetchMock from 'jest-fetch-mock';

fetchMock.enableMocks();

describe('SportmicroClient', () => {
    let client: SportmicroClient;
    const apiKey = 'test_api_key';

    beforeEach(() => {
        client = new SportmicroClient(apiKey);
    });

    afterEach(() => {
        fetchMock.resetMocks();
    });

    it('should fetch matches successfully', async () => {
        const mockMatches: Match[] = [
            { id: '1', home_team: 'Team A', away_team: 'Team B' },
            { id: '2', home_team: 'Team C', away_team: 'Team D' },
        ];

        fetchMock.mockResponseOnce(JSON.stringify(mockMatches));

        const matches = await client.getMatches();
        expect(matches).toEqual(mockMatches);
        expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it('should handle errors', async () => {
        fetchMock.mockReject(new Error('API Error'));

        await expect(client.getMatches()).rejects.toThrow('Error fetching data: API Error');
        expect(fetchMock).toHaveBeenCalledTimes(1);
    });
});