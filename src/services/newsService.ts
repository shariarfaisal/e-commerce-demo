import { API_ENDPOINTS, API_KEYS } from '@/utils/constants';
import type { NewsArticle, NewsResponse, ApiResponse } from '@/types';

/**
 * Fetch news articles
 */
export async function getNews(
  category?: string,
  country: string = 'us'
): Promise<ApiResponse<NewsArticle[]>> {
  try {
    // For demo purposes, if no API key is set, return mock data
    if (API_KEYS.NEWS === 'demo_key') {
      return getMockNewsData(category);
    }

    const params = new URLSearchParams({
      country,
      apiKey: API_KEYS.NEWS,
    });

    if (category) {
      params.append('category', category);
    }

    const url = `${API_ENDPOINTS.NEWS}?${params.toString()}`;

    const response = await fetch(url, {
      next: { revalidate: 1800 }, // Cache for 30 minutes
    });

    if (!response.ok) {
      throw new Error(`News API error: ${response.status}`);
    }

    const data: NewsResponse = await response.json();

    const articles: NewsArticle[] = data.articles.map((article, index) => ({
      id: `${Date.now()}-${index}`,
      title: article.title,
      description: article.description || '',
      content: article.content || '',
      author: article.author || 'Unknown',
      source: article.source.name,
      url: article.url,
      imageUrl: article.urlToImage || '/placeholder-news.jpg',
      publishedAt: article.publishedAt,
      category: category || 'general',
    }));

    return {
      success: true,
      data: articles,
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : 'Failed to fetch news data',
    };
  }
}

/**
 * Get mock news data for demo purposes
 */
function getMockNewsData(category?: string): ApiResponse<NewsArticle[]> {
  const mockArticles: NewsArticle[] = [
    {
      id: '1',
      title: 'Next.js 15 Released with Enhanced Performance',
      description:
        'The latest version of Next.js brings significant performance improvements and new features.',
      content:
        'Next.js 15 has been released with major updates including improved server components, better caching strategies, and enhanced developer experience.',
      author: 'Tech News Daily',
      source: 'Tech News',
      url: 'https://example.com/nextjs-15',
      imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
      publishedAt: new Date().toISOString(),
      category: category || 'technology',
    },
    {
      id: '2',
      title: 'TypeScript Adoption Reaches All-Time High',
      description:
        'More developers are choosing TypeScript for their projects in 2024.',
      content:
        'A recent survey shows TypeScript adoption has reached 78% among professional developers, making it one of the most popular programming languages.',
      author: 'Developer Weekly',
      source: 'Dev News',
      url: 'https://example.com/typescript-adoption',
      imageUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800',
      publishedAt: new Date(Date.now() - 3600000).toISOString(),
      category: category || 'technology',
    },
    {
      id: '3',
      title: 'New Web Standards Improve Accessibility',
      description:
        'W3C announces new accessibility guidelines for modern web applications.',
      content:
        'The World Wide Web Consortium has released updated accessibility guidelines that will help developers create more inclusive web experiences.',
      author: 'Web Standards News',
      source: 'W3C Blog',
      url: 'https://example.com/accessibility-standards',
      imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
      publishedAt: new Date(Date.now() - 7200000).toISOString(),
      category: category || 'technology',
    },
    {
      id: '4',
      title: 'Cloud Computing Trends for 2024',
      description:
        'Industry experts share predictions for the future of cloud computing.',
      content:
        'As we move through 2024, cloud computing continues to evolve with new trends in serverless architecture, edge computing, and AI integration.',
      author: 'Cloud Insights',
      source: 'Tech Trends',
      url: 'https://example.com/cloud-trends',
      imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
      publishedAt: new Date(Date.now() - 10800000).toISOString(),
      category: category || 'technology',
    },
  ];

  return {
    success: true,
    data: mockArticles,
  };
}