'use client';

import {
  Box,
  Container,
  Heading,
  Text,
  Flex,
  Button,
  Divider,
} from '@chakra-ui/react';
import Link from 'next/link';
import { useState } from 'react';
import Navigation from '@/components/Navigation';
import CartItem from '@/components/CartItem';
import type { Cart } from '@/types';

export default function CartPage() {
  // Mock cart state - in real app this would use context/state management
  const [cart, setCart] = useState<Cart>({
    items: [],
    total: 0,
  });

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    setCart((prev) => {
      const newItems = prev.items.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      const newTotal = newItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      return { items: newItems, total: newTotal };
    });
  };

  const handleRemove = (productId: number) => {
    setCart((prev) => {
      const newItems = prev.items.filter((item) => item.product.id !== productId);
      const newTotal = newItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      return { items: newItems, total: newTotal };
    });
  };

  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Navigation />
      <Container maxW="1200px" py={8} mx="auto">
        <Heading as="h1" size="2xl" mb={2} color="gray.800">
          Shopping Cart
        </Heading>
        <Text color="gray.600" fontSize="lg" mb={8}>
          {itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart
        </Text>

        {cart.items.length > 0 ? (
          <Flex
            gap={8}
            flexDir={{ base: 'column', lg: 'row' }}
          >
            <Box flex="1">
              {cart.items.map((item) => (
                <CartItem
                  key={item.product.id}
                  item={item}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemove={handleRemove}
                />
              ))}
            </Box>

            <Box
              w={{ base: 'full', lg: '350px' }}
              bg="white"
              p={6}
              borderRadius="lg"
              boxShadow="md"
              h="fit-content"
              position={{ base: 'relative', lg: 'sticky' }}
              top={{ lg: 24 }}
            >
              <Heading as="h2" size="lg" mb={4} color="gray.800">
                Order Summary
              </Heading>

              <Flex justify="space-between" mb={2}>
                <Text color="gray.600">Subtotal</Text>
                <Text fontWeight="semibold" color="gray.800">
                  ${cart.total.toFixed(2)}
                </Text>
              </Flex>

              <Flex justify="space-between" mb={2}>
                <Text color="gray.600">Shipping</Text>
                <Text fontWeight="semibold" color="green.600">
                  FREE
                </Text>
              </Flex>

              <Flex justify="space-between" mb={4}>
                <Text color="gray.600">Tax</Text>
                <Text fontWeight="semibold" color="gray.800">
                  ${(cart.total * 0.1).toFixed(2)}
                </Text>
              </Flex>

              <Divider mb={4} />

              <Flex justify="space-between" mb={6}>
                <Text fontSize="xl" fontWeight="bold" color="gray.800">
                  Total
                </Text>
                <Text fontSize="2xl" fontWeight="bold" color="blue.600">
                  ${(cart.total * 1.1).toFixed(2)}
                </Text>
              </Flex>

              <Button colorScheme="blue" size="lg" w="full" mb={3}>
                Proceed to Checkout
              </Button>

              <Link href="/products" passHref>
                <Button variant="outline" colorScheme="blue" size="lg" w="full">
                  Continue Shopping
                </Button>
              </Link>
            </Box>
          </Flex>
        ) : (
          <Box
            bg="gray.50"
            p={16}
            borderRadius="lg"
            textAlign="center"
          >
            <Text fontSize="6xl" mb={4}>
              🛒
            </Text>
            <Heading as="h2" size="xl" mb={4} color="gray.700">
              Your cart is empty
            </Heading>
            <Text color="gray.600" fontSize="lg" mb={6}>
              Add some products to your cart to get started
            </Text>
            <Link href="/products" passHref>
              <Button colorScheme="blue" size="lg">
                Browse Products
              </Button>
            </Link>
          </Box>
        )}
      </Container>
    </>
  );
}