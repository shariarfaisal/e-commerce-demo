import { Box, Container, Heading, Text, Grid, GridItem, Button } from '@chakra-ui/react';
import Link from 'next/link';
import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import WeatherWidget from '@/components/WeatherWidget';
import ProductCard from '@/components/ProductCard';
import { getWeather } from '@/services/weatherService';
import { getProducts } from '@/services/productService';
import { DEFAULT_USER } from '@/utils/constants';

export const metadata: Metadata = {
  title: 'Dashboard | E-Shop',
  description: 'Your personal shopping dashboard with weather updates and featured products',
  openGraph: {
    title: 'Dashboard | E-Shop',
    description: 'Shop the latest products and stay updated with weather',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dashboard | E-Shop',
    description: 'Shop the latest products and stay updated with weather',
  },
};

export default async function DashboardPage() {
  const weatherResponse = await getWeather(DEFAULT_USER.location);
  const productsResponse = await getProducts(6);

  const weather = weatherResponse.success ? weatherResponse.data : null;
  const products = productsResponse.success ? productsResponse.data : [];

  return (
    <>
      <Navigation />
      <Container maxW="1200px" py={8} mx="auto">
        <Box mb={8}>
          <Heading as="h1" size="2xl" mb={2} color="gray.800">
            Welcome back, {DEFAULT_USER.name}!
          </Heading>
          <Text color="gray.600" fontSize="lg">
            Discover amazing products today
          </Text>
        </Box>

        <Box mb={8}>
          <Heading as="h2" size="lg" mb={4} color="gray.700">
            Weather
          </Heading>
          <WeatherWidget weather={weather ?? null} />
        </Box>

        <Box>
          <Heading as="h2" size="lg" mb={4} color="gray.700">
            Featured Products
          </Heading>
          {products && products.length > 0 ? (
            <>
              <Grid
                templateColumns={{
                  base: '1fr',
                  md: 'repeat(2, 1fr)',
                  lg: 'repeat(3, 1fr)',
                }}
                gap={6}
                mb={6}
              >
                {products.map((product) => (
                  <GridItem key={product.id}>
                    <ProductCard product={product} />
                  </GridItem>
                ))}
              </Grid>
              <Box textAlign="center">
                <Link href="/products" passHref>
                  <Button colorScheme="blue" size="lg">
                    View All Products
                  </Button>
                </Link>
              </Box>
            </>
          ) : (
            <Text color="gray.500">No products available</Text>
          )}
        </Box>
      </Container>
    </>
  );
}