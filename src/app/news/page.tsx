import {
  Box,
  Container,
  Heading,
  Text,
  Grid,
  GridItem,
  Flex,
  Badge,
} from '@chakra-ui/react';
import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import NewsCard from '@/components/NewsCard';
import { getNews } from '@/services/newsService';
import { NEWS_CATEGORIES } from '@/utils/constants';

export const metadata: Metadata = {
  title: 'News | User Dashboard App',
  description: 'Browse the latest news headlines from various categories including technology, business, and more',
  openGraph: {
    title: 'News | User Dashboard App',
    description: 'Stay informed with the latest news headlines',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'News | User Dashboard App',
    description: 'Stay informed with the latest news headlines',
  },
  keywords: ['news', 'headlines', 'technology', 'business', 'latest news'],
};

export default async function NewsPage() {
  const newsResponse = await getNews();
  const news = newsResponse.success ? newsResponse.data : [];

  return (
    <>
      <Navigation />
      <Container maxW="1200px" py={8}>
        <Box mb={8}>
          <Heading as="h1" size="2xl" mb={2} color="gray.800">
            Latest News
          </Heading>
          <Text color="gray.600" fontSize="lg">
            Stay updated with the latest headlines
          </Text>
        </Box>

        <Box mb={6}>
          <Heading as="h2" size="sm" mb={3} color="gray.700">
            Available Categories
          </Heading>
          <Flex gap={2} flexWrap="wrap">
            {NEWS_CATEGORIES.map((category) => (
              <Badge key={category} colorScheme="blue" fontSize="sm" px={3} py={1}>
                {category}
              </Badge>
            ))}
          </Flex>
        </Box>

        {news && news.length > 0 ? (
          <Grid
            templateColumns={{
              base: '1fr',
              md: 'repeat(2, 1fr)',
              lg: 'repeat(3, 1fr)',
            }}
            gap={6}
          >
            {news.map((article) => (
              <GridItem key={article.id}>
                <NewsCard article={article} />
              </GridItem>
            ))}
          </Grid>
        ) : (
          <Box
            bg="gray.50"
            p={8}
            borderRadius="lg"
            textAlign="center"
          >
            <Text color="gray.600" fontSize="lg">
              No news articles available at the moment
            </Text>
          </Box>
        )}
      </Container>
    </>
  );
}