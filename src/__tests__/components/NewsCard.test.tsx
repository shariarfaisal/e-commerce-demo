import { render, screen } from '@testing-library/react';
import { ChakraProvider, defaultSystem } from '@chakra-ui/react';
import NewsCard from '@/components/NewsCard';
import type { NewsArticle } from '@/types';

const mockArticle: NewsArticle = {
  id: '1',
  title: 'Test News Article',
  description: 'This is a test description for the news article',
  content: 'Full content here',
  author: 'Test Author',
  source: 'Test Source',
  url: 'https://example.com/article',
  imageUrl: 'https://example.com/image.jpg',
  publishedAt: new Date().toISOString(),
  category: 'technology',
};

const renderWithChakra = (ui: React.ReactElement) => {
  return render(
    <ChakraProvider value={defaultSystem}>{ui}</ChakraProvider>
  );
};

describe('NewsCard', () => {
  it('should render article title', () => {
    renderWithChakra(<NewsCard article={mockArticle} />);
    expect(screen.getByText('Test News Article')).toBeInTheDocument();
  });

  it('should render article description', () => {
    renderWithChakra(<NewsCard article={mockArticle} />);
    expect(
      screen.getByText('This is a test description for the news article')
    ).toBeInTheDocument();
  });

  it('should render category badge', () => {
    renderWithChakra(<NewsCard article={mockArticle} />);
    expect(screen.getByText('technology')).toBeInTheDocument();
  });

  it('should render source and time ago', () => {
    renderWithChakra(<NewsCard article={mockArticle} />);
    expect(screen.getByText(/Test Source/)).toBeInTheDocument();
  });

  it('should render link with correct href', () => {
    renderWithChakra(<NewsCard article={mockArticle} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', 'https://example.com/article');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('should render image with correct src', () => {
    renderWithChakra(<NewsCard article={mockArticle} />);
    const image = screen.getByRole('img');
    expect(image).toHaveAttribute('src');
    expect(image).toHaveAttribute('alt', 'Test News Article');
  });
});