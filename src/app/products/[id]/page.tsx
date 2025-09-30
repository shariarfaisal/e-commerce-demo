import {
  Box,
  Container,
  Heading,
  Text,
  Image,
  Flex,
  Badge,
  Button,
  Grid,
  GridItem,
} from '@chakra-ui/react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { getProductById } from '@/services/productService';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const productResponse = await getProductById(parseInt(id));
  const product = productResponse.success ? productResponse.data : null;

  if (!product) {
    return {
      title: 'Product Not Found | E-Shop',
    };
  }

  return {
    title: `${product.title} | E-Shop`,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [product.image],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: product.title,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const productResponse = await getProductById(parseInt(id));
  const product = productResponse.success ? productResponse.data : null;

  if (!product) {
    return (
      <>
        <Navigation />
        <Container maxW="1200px" py={16} textAlign="center">
          <Heading as="h1" size="2xl" mb={4} color="gray.800">
            Product Not Found
          </Heading>
          <Text color="gray.600" fontSize="lg" mb={6}>
            The product you're looking for doesn't exist
          </Text>
          <Link href="/products" passHref>
            <Button colorScheme="blue" size="lg">
              Back to Products
            </Button>
          </Link>
        </Container>
      </>
    );
  }

  return (
    <>
      <Navigation />
      <Container maxW="1200px" py={8} mx="auto">
        <Link href="/products">
          <Button variant="ghost" colorScheme="blue" mb={6}>
            ← Back to Products
          </Button>
        </Link>

        <Grid
          templateColumns={{ base: '1fr', md: '1fr 1fr' }}
          gap={12}
        >
          <GridItem>
            <Box
              bg="white"
              borderRadius="lg"
              boxShadow="md"
              p={8}
              position="sticky"
              top={24}
            >
              <Image
                src={product.image}
                alt={product.title}
                w="full"
                h="auto"
                maxH="500px"
                objectFit="contain"
                fallbackSrc="https://via.placeholder.com/600x600?text=Product"
              />
            </Box>
          </GridItem>

          <GridItem>
            <Box>
              <Badge colorScheme="purple" mb={3} fontSize="sm">
                {product.category}
              </Badge>

              <Heading as="h1" size="2xl" mb={4} color="gray.800">
                {product.title}
              </Heading>

              <Flex align="center" gap={3} mb={6}>
                <Text fontSize="lg" color="gray.600">
                  ⭐ {product.rating.rate.toFixed(1)} / 5.0
                </Text>
                <Text fontSize="md" color="gray.500">
                  ({product.rating.count} reviews)
                </Text>
              </Flex>

              <Text fontSize="4xl" fontWeight="bold" color="blue.600" mb={6}>
                ${product.price.toFixed(2)}
              </Text>

              <Box mb={8}>
                <Heading as="h2" size="md" mb={3} color="gray.700">
                  Description
                </Heading>
                <Text color="gray.700" fontSize="lg" lineHeight="1.8">
                  {product.description}
                </Text>
              </Box>

              <Flex gap={4} flexWrap="wrap">
                <Button colorScheme="blue" size="lg" flex="1" minW="200px">
                  Add to Cart
                </Button>
                <Button variant="outline" colorScheme="blue" size="lg">
                  Add to Wishlist
                </Button>
              </Flex>

              <Box mt={8} p={6} bg="gray.50" borderRadius="lg">
                <Heading as="h3" size="sm" mb={3} color="gray.700">
                  Product Details
                </Heading>
                <Grid templateColumns="1fr 2fr" gap={3}>
                  <Text fontWeight="semibold" color="gray.600">Category:</Text>
                  <Text color="gray.800">{product.category}</Text>
                  <Text fontWeight="semibold" color="gray.600">Rating:</Text>
                  <Text color="gray.800">
                    {product.rating.rate} / 5.0 ({product.rating.count} reviews)
                  </Text>
                  <Text fontWeight="semibold" color="gray.600">Product ID:</Text>
                  <Text color="gray.800">#{product.id}</Text>
                </Grid>
              </Box>
            </Box>
          </GridItem>
        </Grid>
      </Container>
    </>
  );
}