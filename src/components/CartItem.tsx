'use client';

import { Box, Text, Image, Flex, Button, IconButton } from '@chakra-ui/react';
import type { CartItem as CartItemType } from '@/types';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

export default function CartItem({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemProps) {
  const { product, quantity } = item;
  const itemTotal = product.price * quantity;

  return (
    <Box
      bg="white"
      p={4}
      borderRadius="lg"
      boxShadow="sm"
      mb={3}
    >
      <Flex gap={4} align="center" flexWrap={{ base: 'wrap', md: 'nowrap' }}>
        <Box w={{ base: '100px', md: '120px' }} h="120px" bg="gray.50" borderRadius="md" flexShrink={0}>
          <Image
            src={product.image}
            alt={product.title}
            w="full"
            h="full"
            objectFit="contain"
            p={2}
          />
        </Box>

        <Box flex="1" minW="0">
          <Text fontWeight="semibold" fontSize="lg" color="gray.800" noOfLines={2} mb={1}>
            {product.title}
          </Text>
          <Text fontSize="sm" color="gray.600" mb={2}>
            {product.category}
          </Text>
          <Text fontSize="xl" fontWeight="bold" color="blue.600">
            ${product.price.toFixed(2)}
          </Text>
        </Box>

        <Flex gap={4} align="center" flexDir={{ base: 'row', md: 'column' }} justify="space-between" w={{ base: 'full', md: 'auto' }}>
          <Flex align="center" gap={2}>
            <IconButton
              size="sm"
              aria-label="Decrease quantity"
              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
              disabled={quantity <= 1}
            >
              -
            </IconButton>
            <Text fontWeight="semibold" fontSize="lg" minW="30px" textAlign="center">
              {quantity}
            </Text>
            <IconButton
              size="sm"
              aria-label="Increase quantity"
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
            >
              +
            </IconButton>
          </Flex>

          <Box textAlign={{ base: 'left', md: 'right' }}>
            <Text fontSize="sm" color="gray.600" mb={1}>
              Subtotal
            </Text>
            <Text fontSize="xl" fontWeight="bold" color="gray.800">
              ${itemTotal.toFixed(2)}
            </Text>
          </Box>
        </Flex>

        <Button
          colorScheme="red"
          variant="ghost"
          size="sm"
          onClick={() => onRemove(product.id)}
        >
          Remove
        </Button>
      </Flex>
    </Box>
  );
}