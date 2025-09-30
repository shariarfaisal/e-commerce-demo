'use client';

import Link from 'next/link';
import { Box, Flex, Button, IconButton, Text } from '@chakra-ui/react';
import { useState } from 'react';

const navLinks = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/products', label: 'Products' },
  { href: '/cart', label: 'Cart' },
  { href: '/profile', label: 'Profile' },
  { href: '/settings', label: 'Settings' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Box
      as="nav"
      bg="blue.600"
      color="white"
      px={{ base: 4, md: 8 }}
      py={4}
      position="sticky"
      top={0}
      zIndex={10}
      boxShadow="md"
    >
      <Flex justify="space-between" align="center" maxW="1200px" mx="auto">
        <Link href="/dashboard" style={{ textDecoration: 'none' }}>
          <Text fontSize="xl" fontWeight="bold" color="white">
            E-Shop
          </Text>
        </Link>

        {/* Desktop Navigation */}
        <Flex gap={2} display={{ base: 'none', md: 'flex' }}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} passHref>
              <Button
                variant="ghost"
                color="white"
                _hover={{ bg: 'blue.700' }}
                px={6}
              >
                {link.label}
              </Button>
            </Link>
          ))}
        </Flex>

        {/* Mobile Menu Button */}
        <IconButton
          display={{ base: 'flex', md: 'none' }}
          onClick={() => setIsOpen(!isOpen)}
          variant="ghost"
          color="white"
          aria-label="Toggle menu"
        >
          <Box>
            <Box
              w="24px"
              h="2px"
              bg="white"
              mb="6px"
              transition="all 0.3s"
            />
            <Box
              w="24px"
              h="2px"
              bg="white"
              mb="6px"
              transition="all 0.3s"
            />
            <Box w="24px" h="2px" bg="white" transition="all 0.3s" />
          </Box>
        </IconButton>
      </Flex>

      {/* Mobile Navigation */}
      {isOpen && (
        <Box
          display={{ base: 'block', md: 'none' }}
          mt={4}
          pb={4}
        >
          <Flex direction="column" gap={2} maxW="1200px" mx="auto">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} passHref>
                <Button
                  variant="ghost"
                  color="white"
                  w="full"
                  justifyContent="flex-start"
                  _hover={{ bg: 'blue.700' }}
                  onClick={() => setIsOpen(false)}
                  px={6}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
          </Flex>
        </Box>
      )}
    </Box>
  );
}