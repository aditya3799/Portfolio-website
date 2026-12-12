const GITHUB_USERNAME = 'aditya3799';
const CONTRIBUTIONS_QUERY = `
  query($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        totalCommitContributions
        totalIssueContributions
        totalPullRequestContributions
        totalPullRequestReviewContributions
        commitContributionsByRepository(maxRepositories: 50) {
          repository { nameWithOwner url isPrivate }
          contributions { totalCount }
        }
        issueContributionsByRepository(maxRepositories: 50) {
          repository { nameWithOwner url isPrivate }
          contributions { totalCount }
        }
        pullRequestContributionsByRepository(maxRepositories: 50) {
          repository { nameWithOwner url isPrivate }
          contributions { totalCount }
        }
        pullRequestReviewContributionsByRepository(maxRepositories: 50) {
          repository { nameWithOwner url isPrivate }
          contributions { totalCount }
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
    const to = new Date();
    const from = new Date(to.getTime() - 365 * 24 * 60 * 60 * 1000);
    const githubResponse = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'Aditya-Kudale-Portfolio',
      },
      body: JSON.stringify({
        query: CONTRIBUTIONS_QUERY,
        variables: { login: GITHUB_USERNAME, from: from.toISOString(), to: to.toISOString() },
      }),
    });

    const payload = await githubResponse.json();
    const collection = payload.data?.user?.contributionsCollection;
    if (!githubResponse.ok || payload.errors?.length || !collection) {
      console.error('GitHub contribution query failed.');
      return response.status(502).json({ error: 'Could not load GitHub contributions.' });
    }

    const breakdown = [
      { key: 'reviews', label: 'Code review', count: collection.totalPullRequestReviewContributions },
      { key: 'commits', label: 'Commits', count: collection.totalCommitContributions },
      { key: 'issues', label: 'Issues', count: collection.totalIssueContributions },
      { key: 'pullRequests', label: 'Pull requests', count: collection.totalPullRequestContributions },
    ];
    const totalContributions = breakdown.reduce((sum, item) => sum + item.count, 0);

    const repositoryGroups = [
      collection.commitContributionsByRepository,
      collection.issueContributionsByRepository,
      collection.pullRequestContributionsByRepository,
      collection.pullRequestReviewContributionsByRepository,
    ];
    const repositoriesByName = new Map();
    repositoryGroups.flat().forEach(({ repository, contributions }) => {
      const owner = repository.nameWithOwner.split('/')[0].toLowerCase();
      if (repository.isPrivate || owner === GITHUB_USERNAME.toLowerCase()) return;

      const existing = repositoriesByName.get(repository.nameWithOwner) || {
        nameWithOwner: repository.nameWithOwner,
        url: repository.url,
        count: 0,
      };
      existing.count += contributions.totalCount;
      repositoriesByName.set(repository.nameWithOwner, existing);
    });
    const repositories = [...repositoriesByName.values()].sort((a, b) => b.count - a.count);

    response.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return response.status(200).json({
      totalContributions,
      breakdown: breakdown.map((item) => ({
        ...item,
        percentage: totalContributions ? Math.round((item.count / totalContributions) * 100) : 0,
      })),
      repositories: repositories.slice(0, 3),
      otherRepositoriesCount: Math.max(0, repositories.length - 3),
    });
  } catch {
    // Do not log raw errors because runtimes may include authorization headers.
    console.error('GitHub contributions request failed.');
    return response.status(502).json({ error: 'Could not load GitHub contributions.' });
  }
}
