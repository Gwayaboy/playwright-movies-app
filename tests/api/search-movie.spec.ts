import { test, expect } from '@playwright/test';

test('search movie API returns correct results', async ({ request }) => {
  // Set up debugging breakpoint here
  console.log('Starting movie search test...');
  
  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
  const accessToken = process.env.NEXT_PUBLIC_TMDB_API_READ_ACCESS_TOKEN;
  
  if (!apiKey || !accessToken) {
    throw new Error('TMDB API credentials not found in environment variables');
  }
  
  const response = await request.get('https://api.themoviedb.org/3/search/movie', {
    params: { 
      query: 'Twisters',
      api_key: apiKey
    },
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    }
  });
  
  // Verify the API call was successful
  await expect(response).toBeOK();
  const json = await response.json();
  
  // Verify response has results array
  expect(json.results).toBeDefined();
  expect(Array.isArray(json.results)).toBe(true);
  expect(json.results.length).toBeGreaterThan(0);
  
  // Verify at least one result matches our search query
  const hasTwistersMovie = json.results.some((movie: any) => movie.title === 'Twisters');
  expect(hasTwistersMovie).toBe(true);
  
});