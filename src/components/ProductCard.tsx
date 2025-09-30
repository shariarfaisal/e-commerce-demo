'use client';

import { Box, Text, Image, Badge, Flex, Button } from '@chakra-ui/react';
import Link from 'next/link';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Box
      bg="white"
      borderRadius="lg"
      boxShadow="md"
      overflow="hidden"
      transition="transform 0.2s"
      _hover={{ transform: 'translateY(-4px)', boxShadow: 'lg' }}
      h="full"
      display="flex"
      flexDirection="column"
    >
      <Link href={`/products/${product.id}`}>
        <Box position="relative" h="250px" bg="gray.50">
          <Image
            src={product.image}
            alt={product.title}
            w="full"
            h="full"
            objectFit="contain"
            p={4}
            fallbackSrc="https://via.placeholder.com/400x400?text=Product"
          />
        </Box>
      </Link>

      <Box p={4} flex="1" display="flex" flexDirection="column">
        <Badge colorScheme="purple" mb={2} w="fit-content" fontSize="xs">
          {product.category}
        </Badge>

        <Link href={`/products/${product.id}`}>
          <Text
            fontSize="md"
            fontWeight="semibold"
            color="gray.800"
            mb={2}
            lineHeight="1.4"
            noOfLines={2}
            minH="2.8em"
          >
            {product.title}
          </Text>
        </Link>

        <Flex align="center" gap={2} mb={2}>
          <Text fontSize="xs" color="gray.600">
            ⭐ {product.rating.rate.toFixed(1)}
          </Text>
          <Text fontSize="xs" color="gray.500">
            ({product.rating.count} reviews)
          </Text>
        </Flex>

        <Box mt="auto">
          <Text fontSize="2xl" fontWeight="bold" color="blue.600" mb={3}>
            ${product.price.toFixed(2)}
          </Text>

          <Button
            colorScheme="blue"
            size="md"
            w="full"
            onClick={(e) => {
              e.preventDefault();
              onAddToCart?.(product);
            }}
          >
            Add to Cart
          </Button>
        </Box>
      </Box>
    </Box>
  );
}