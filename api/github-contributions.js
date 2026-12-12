const GITHUB_USERNAME = 'aditya3799';
const CONTRIBUTIONS_QUERY = `
  query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays { date contributionCount contributionLevel }
          }
          months { name year firstDay totalWeeks }
        }
      }
    }
  }
`;

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).json({ error: 'Method not allowed' });
  }

  const token = process.env.GITHUB_ACCESS_TOKEN || process.env.GITHUB_TOKEN;
  if (!token) {
    return response.status(503).json({ error: 'GitHub contributions are not configured yet.' });
  }

  try {
    const githubResponse = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'Aditya-Kudale-Portfolio',
      },
      body: JSON.stringify({ query: CONTRIBUTIONS_QUERY, variables: { login: GITHUB_USERNAME } }),
    });

    const payload = await githubResponse.json();
    if (!githubResponse.ok || payload.errors?.length || !payload.data?.user) {
      console.error('GitHub contribution query failed:', payload.errors || githubResponse.status);
      return response.status(502).json({ error: 'Could not load GitHub contributions.' });
    }

    response.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return response.status(200).json(payload.data.user.contributionsCollection.contributionCalendar);
  } catch (error) {
    // Avoid logging request errors here: some runtimes include header values in
    // Headers.append errors, which could expose the GitHub token in deployment logs.
    console.error('GitHub contributions request failed.');
    return response.status(502).json({ error: 'Could not load GitHub contributions.' });
  }
}
