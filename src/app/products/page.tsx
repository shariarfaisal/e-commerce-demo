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
import ProductCard from '@/components/ProductCard';
import { getProducts } from '@/services/productService';
import { PRODUCT_CATEGORIES } from '@/utils/constants';

export const metadata: Metadata = {
  title: 'Products | E-Shop',
  description: 'Browse our complete collection of products including electronics, jewelry, and clothing',
  openGraph: {
    title: 'Products | E-Shop',
    description: 'Shop from our wide range of quality products',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Products | E-Shop',
    description: 'Shop from our wide range of quality products',
  },
  keywords: ['products', 'shop', 'electronics', 'jewelry', 'clothing', 'online store'],
};

export default async function ProductsPage() {
  const productsResponse = await getProducts();
  const products = productsResponse.success ? productsResponse.data : [];

  return (
    <>
      <Navigation />
      <Container maxW="1200px" py={8} mx="auto">
        <Box mb={8}>
          <Heading as="h1" size="2xl" mb={2} color="gray.800">
            All Products
          </Heading>
          <Text color="gray.600" fontSize="lg">
            Browse our complete collection
          </Text>
        </Box>

        <Box mb={6}>
          <Heading as="h2" size="sm" mb={3} color="gray.700">
            Categories
          </Heading>
          <Flex gap={2} flexWrap="wrap">
            {PRODUCT_CATEGORIES.map((category) => (
              <Badge key={category} colorScheme="purple" fontSize="sm" px={3} py={1}>
                {category}
              </Badge>
            ))}
          </Flex>
        </Box>

        {products && products.length > 0 ? (
          <Grid
            templateColumns={{
              base: '1fr',
              md: 'repeat(2, 1fr)',
              lg: 'repeat(3, 1fr)',
              xl: 'repeat(4, 1fr)',
            }}
            gap={6}
          >
            {products.map((product) => (
              <GridItem key={product.id}>
                <ProductCard product={product} />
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
              No products available at the moment
            </Text>
          </Box>
        )}
      </Container>
    </>
  );
}