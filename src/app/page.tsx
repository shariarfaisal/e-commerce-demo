import { Box, Container, Heading, Text, Button, Flex, Grid, GridItem, Image, Badge } from '@chakra-ui/react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Home | E-Shop - Online Shopping Store',
  description: 'Shop quality products online at E-Shop. Browse electronics, jewelry, and clothing with Next.js 15, TypeScript, and Chakra UI',
  openGraph: {
    title: 'E-Shop - Your Online Shopping Destination',
    description: 'Shop quality products with a seamless shopping experience',
    type: 'website',
  },
};

export default function Home() {
  return (
    <Box bg="white">
      {/* Hero Section - Split Layout */}
      <Container maxW="1400px" mx="auto" py={{ base: 16, md: 24 }} px={{ base: 6, md: 8 }}>
        <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={{ base: 12, lg: 20 }} alignItems="center">
          {/* Left Side - Content */}
          <Box pr={{ base: 0, lg: 8 }}>
            <Badge
              colorScheme="yellow"
              fontSize="sm"
              px={4}
              py={2}
              borderRadius="full"
              mb={8}
              fontWeight="bold"
            >
              ✨ New Arrivals Available
            </Badge>

            <Heading
              as="h1"
              fontSize={{ base: '4xl', md: '6xl', lg: '7xl' }}
              fontWeight="extrabold"
              lineHeight="1.1"
              mb={8}
              color="gray.900"
            >
              Discover Your
              <Text
                as="span"
                display="block"
                bgGradient="linear(to-r, #FFD700, #FFA500)"
                bgClip="text"
                mt={2}
              >
                Perfect Style
              </Text>
            </Heading>

            <Text
              fontSize={{ base: 'lg', md: 'xl' }}
              color="gray.600"
              mb={10}
              lineHeight="1.8"
              maxW="500px"
            >
              Shop quality electronics, jewelry, and fashion with confidence.
              Trusted by thousands of happy customers worldwide.
            </Text>

            <Flex gap={4} mb={12} flexWrap="wrap">
              <Link href="/products" passHref>
                <Button
                  size="lg"
                  px={10}
                  py={7}
                  fontSize="lg"
                  bg="yellow.400"
                  color="gray.900"
                  _hover={{
                    bg: 'yellow.500',
                    transform: 'translateY(-2px)',
                    boxShadow: 'xl',
                  }}
                  transition="all 0.3s"
                  borderRadius="xl"
                  fontWeight="bold"
                  boxShadow="md"
                >
                  Explore Products
                </Button>
              </Link>
              <Link href="/dashboard" passHref>
                <Button
                  size="lg"
                  px={10}
                  py={7}
                  fontSize="lg"
                  variant="outline"
                  borderColor="gray.300"
                  color="gray.700"
                  _hover={{
                    bg: 'gray.50',
                    transform: 'translateY(-2px)',
                  }}
                  transition="all 0.3s"
                  borderRadius="xl"
                  fontWeight="semibold"
                >
                  Dashboard
                </Button>
              </Link>
            </Flex>

            {/* Trust Indicators */}
            <Flex gap={10} flexWrap="wrap" align="center">
              <Box>
                <Text fontSize="2xl" fontWeight="bold" color="gray.900">
                  312k+
                </Text>
                <Text fontSize="sm" color="gray.500">
                  Shop Owners
                </Text>
              </Box>
              <Box>
                <Flex align="center" gap={1} mb={1}>
                  <Text fontSize="2xl" fontWeight="bold" color="gray.900">
                    4.8
                  </Text>
                  <Text fontSize="xl" color="yellow.500">
                    ★★★★★
                  </Text>
                </Flex>
                <Text fontSize="sm" color="gray.500">
                  Excellent Reviews
                </Text>
              </Box>
            </Flex>
          </Box>

          {/* Right Side - Product Showcase */}
          <Box position="relative" display={{ base: 'none', lg: 'block' }}>
            <Grid
              templateColumns="repeat(2, 1fr)"
              gap={4}
              h="600px"
            >
              <GridItem>
                <Box
                  bg="purple.50"
                  borderRadius="2xl"
                  p={6}
                  h="full"
                  display="flex"
                  flexDirection="column"
                  justifyContent="center"
                  alignItems="center"
                  boxShadow="lg"
                  transition="all 0.3s"
                  _hover={{ transform: 'scale(1.02)' }}
                >
                  <Box
                    w="200px"
                    h="200px"
                    bg="white"
                    borderRadius="xl"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    mb={4}
                    p={4}
                  >
                    <Text fontSize="8xl">💎</Text>
                  </Box>
                  <Heading size="md" color="purple.700" mb={2}>
                    Premium Jewelry
                  </Heading>
                  <Text color="purple.600" fontWeight="semibold">
                    Starting at $99
                  </Text>
                </Box>
              </GridItem>

              <GridItem display="flex" flexDirection="column" gap={4}>
                <Box
                  bg="blue.50"
                  borderRadius="2xl"
                  p={6}
                  flex="1"
                  display="flex"
                  flexDirection="column"
                  justifyContent="center"
                  alignItems="center"
                  boxShadow="lg"
                  transition="all 0.3s"
                  _hover={{ transform: 'scale(1.02)' }}
                >
                  <Text fontSize="5xl" mb={2}>💻</Text>
                  <Heading size="sm" color="blue.700" textAlign="center">
                    Electronics
                  </Heading>
                </Box>

                <Box
                  bg="pink.50"
                  borderRadius="2xl"
                  p={6}
                  flex="1"
                  display="flex"
                  flexDirection="column"
                  justifyContent="center"
                  alignItems="center"
                  boxShadow="lg"
                  transition="all 0.3s"
                  _hover={{ transform: 'scale(1.02)' }}
                >
                  <Text fontSize="5xl" mb={2}>👗</Text>
                  <Heading size="sm" color="pink.700" textAlign="center">
                    Fashion
                  </Heading>
                </Box>
              </GridItem>
            </Grid>
          </Box>
        </Grid>
      </Container>

      {/* Bento Grid Section - Mixed Size Cards */}
      <Box bg="gray.50" py={{ base: 16, md: 24 }}>
        <Container maxW="1400px" mx="auto" px={{ base: 6, md: 8 }}>
          <Flex justify="space-between" align="center" mb={12}>
            <Box>
              <Heading
                as="h2"
                fontSize={{ base: '3xl', md: '5xl' }}
                fontWeight="extrabold"
                color="gray.900"
                mb={2}
              >
                Featured Collections
              </Heading>
              <Text fontSize="lg" color="gray.600">
                Curated products just for you
              </Text>
            </Box>
            <Link href="/products">
              <Button
                variant="ghost"
                colorScheme="gray"
                rightIcon={<Text>→</Text>}
                display={{ base: 'none', md: 'flex' }}
              >
                View All
              </Button>
            </Link>
          </Flex>

          <Grid
            templateColumns={{ base: '1fr', md: 'repeat(6, 1fr)' }}
            templateRows={{ base: 'auto', md: 'repeat(3, 200px)' }}
            gap={4}
          >
            {/* Large Card - Spanning 2x2 */}
            <GridItem colSpan={{ base: 1, md: 2 }} rowSpan={{ base: 1, md: 2 }}>
              <Box
                bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                borderRadius="2xl"
                p={8}
                h="full"
                display="flex"
                flexDirection="column"
                justifyContent="flex-end"
                position="relative"
                overflow="hidden"
                boxShadow="xl"
                cursor="pointer"
                transition="all 0.3s"
                _hover={{ transform: 'scale(1.02)' }}
              >
                <Box
                  position="absolute"
                  top="-20px"
                  right="-20px"
                  fontSize="15rem"
                  opacity={0.2}
                >
                  🛍️
                </Box>
                <Badge
                  colorScheme="yellow"
                  w="fit-content"
                  mb={3}
                  fontSize="xs"
                  px={3}
                  py={1}
                  borderRadius="full"
                >
                  TRENDING
                </Badge>
                <Heading size="lg" color="white" mb={2}>
                  Summer Sale
                </Heading>
                <Text color="whiteAlpha.900" mb={4}>
                  Up to 50% off on selected items
                </Text>
                <Button
                  size="sm"
                  bg="white"
                  color="purple.600"
                  w="fit-content"
                  _hover={{ bg: 'yellow.400', color: 'gray.900' }}
                  borderRadius="lg"
                  fontWeight="bold"
                >
                  Shop Now
                </Button>
              </Box>
            </GridItem>

            {/* Medium Card */}
            <GridItem colSpan={{ base: 1, md: 2 }} rowSpan={{ base: 1, md: 1 }}>
              <Box
                bg="yellow.100"
                borderRadius="2xl"
                p={6}
                h="full"
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                boxShadow="md"
                cursor="pointer"
                transition="all 0.3s"
                _hover={{ transform: 'translateY(-4px)', boxShadow: 'lg' }}
              >
                <Box>
                  <Heading size="md" color="gray.900" mb={2}>
                    Electronics
                  </Heading>
                  <Text color="gray.700" fontSize="sm" mb={3}>
                    Latest gadgets
                  </Text>
                  <Text color="gray.900" fontWeight="bold" fontSize="2xl">
                    1000+
                  </Text>
                </Box>
                <Text fontSize="6xl">💻</Text>
              </Box>
            </GridItem>

            {/* Medium Card */}
            <GridItem colSpan={{ base: 1, md: 2 }} rowSpan={{ base: 1, md: 1 }}>
              <Box
                bg="blue.100"
                borderRadius="2xl"
                p={6}
                h="full"
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                boxShadow="md"
                cursor="pointer"
                transition="all 0.3s"
                _hover={{ transform: 'translateY(-4px)', boxShadow: 'lg' }}
              >
                <Box>
                  <Heading size="md" color="gray.900" mb={2}>
                    Free Shipping
                  </Heading>
                  <Text color="gray.700" fontSize="sm">
                    On orders over $50
                  </Text>
                </Box>
                <Text fontSize="6xl">🚚</Text>
              </Box>
            </GridItem>

            {/* Tall Card */}
            <GridItem colSpan={{ base: 1, md: 2 }} rowSpan={{ base: 1, md: 2 }}>
              <Box
                bg="pink.50"
                borderRadius="2xl"
                p={6}
                h="full"
                display="flex"
                flexDirection="column"
                justifyContent="space-between"
                boxShadow="md"
                cursor="pointer"
                transition="all 0.3s"
                _hover={{ transform: 'scale(1.02)' }}
              >
                <Box>
                  <Badge colorScheme="pink" mb={3} fontSize="xs" px={3} py={1} borderRadius="full">
                    NEW
                  </Badge>
                  <Heading size="lg" color="gray.900" mb={3}>
                    Women's Fashion
                  </Heading>
                  <Text color="gray.600" mb={4}>
                    Explore trendy styles and timeless classics
                  </Text>
                </Box>
                <Box textAlign="center">
                  <Text fontSize="10xl">👗</Text>
                </Box>
              </Box>
            </GridItem>

            {/* Wide Card */}
            <GridItem colSpan={{ base: 1, md: 4 }} rowSpan={{ base: 1, md: 1 }}>
              <Box
                bgGradient="linear(to-r, orange.400, pink.400)"
                borderRadius="2xl"
                p={6}
                h="full"
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                boxShadow="md"
                cursor="pointer"
                transition="all 0.3s"
                _hover={{ transform: 'translateY(-4px)' }}
              >
                <Box>
                  <Heading size="md" color="white" mb={2}>
                    ⭐ Customer Favorite - Rated 4.8/5
                  </Heading>
                  <Text color="whiteAlpha.900">
                    Join 312,000+ satisfied customers worldwide
                  </Text>
                </Box>
                <Button
                  bg="white"
                  color="orange.600"
                  _hover={{ bg: 'yellow.400', color: 'gray.900' }}
                  borderRadius="lg"
                  fontWeight="bold"
                  display={{ base: 'none', md: 'flex' }}
                >
                  Read Reviews
                </Button>
              </Box>
            </GridItem>
          </Grid>
        </Container>
      </Box>

      {/* Features Section - Minimal */}
      <Box py={{ base: 16, md: 24 }}>
        <Container maxW="1400px" mx="auto" px={{ base: 6, md: 8 }}>
          <Heading
            as="h2"
            fontSize={{ base: '3xl', md: '4xl' }}
            textAlign="center"
            mb={4}
            color="gray.900"
            fontWeight="extrabold"
          >
            Why Shop With Us
          </Heading>
          <Text
            fontSize="lg"
            textAlign="center"
            color="gray.600"
            mb={16}
            maxW="600px"
            mx="auto"
          >
            Experience seamless shopping with premium features
          </Text>

          <Grid
            templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }}
            gap={8}
          >
            {[
              {
                icon: '🔒',
                title: 'Secure Payments',
                desc: 'Shop with confidence',
                color: 'green.500',
              },
              {
                icon: '⚡',
                title: 'Fast Delivery',
                desc: 'Quick shipping worldwide',
                color: 'orange.500',
              },
              {
                icon: '💳',
                title: 'Easy Returns',
                desc: '30-day return policy',
                color: 'blue.500',
              },
              {
                icon: '⭐',
                title: '24/7 Support',
                desc: 'Always here to help',
                color: 'purple.500',
              },
            ].map((feature, idx) => (
              <Box
                key={idx}
                textAlign="center"
                p={6}
                transition="all 0.3s"
                _hover={{ transform: 'translateY(-4px)' }}
              >
                <Text fontSize="5xl" mb={4}>
                  {feature.icon}
                </Text>
                <Heading as="h3" size="md" mb={2} color="gray.900">
                  {feature.title}
                </Heading>
                <Text color="gray.600">
                  {feature.desc}
                </Text>
              </Box>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Social Proof Section */}
      <Box bg="gray.50" py={{ base: 16, md: 24 }}>
        <Container maxW="1400px" mx="auto" px={{ base: 6, md: 8 }}>
          <Heading
            as="h2"
            fontSize={{ base: '3xl', md: '4xl' }}
            textAlign="center"
            mb={4}
            color="gray.900"
            fontWeight="extrabold"
          >
            Happy Customers, Happy Walls
          </Heading>
          <Text
            fontSize="lg"
            textAlign="center"
            color="gray.600"
            mb={12}
          >
            See what our customers are saying
          </Text>

          <Grid
            templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }}
            gap={6}
          >
            {[
              {
                name: 'Sarah Johnson',
                role: 'Fashion Blogger',
                review: 'Amazing quality and fast shipping! The jewelry collection is absolutely stunning.',
                rating: 5,
                avatar: '👩',
              },
              {
                name: 'Mike Chen',
                role: 'Tech Enthusiast',
                review: 'Best place to buy electronics. Great prices and authentic products.',
                rating: 5,
                avatar: '👨',
              },
              {
                name: 'Emma Wilson',
                role: 'Style Consultant',
                review: 'Love the fashion selection! Found so many unique pieces for my wardrobe.',
                rating: 5,
                avatar: '👱‍♀️',
              },
            ].map((testimonial, idx) => (
              <Box
                key={idx}
                bg="white"
                p={6}
                borderRadius="xl"
                boxShadow="md"
                transition="all 0.3s"
                _hover={{ transform: 'translateY(-4px)', boxShadow: 'lg' }}
              >
                <Flex mb={4}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Text key={i} color="yellow.400" fontSize="lg">
                      ★
                    </Text>
                  ))}
                </Flex>
                <Text color="gray.700" mb={4} lineHeight="1.8">
                  "{testimonial.review}"
                </Text>
                <Flex align="center" gap={3}>
                  <Box
                    w="40px"
                    h="40px"
                    bg="gray.100"
                    borderRadius="full"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    fontSize="2xl"
                  >
                    {testimonial.avatar}
                  </Box>
                  <Box>
                    <Text fontWeight="bold" color="gray.900">
                      {testimonial.name}
                    </Text>
                    <Text fontSize="sm" color="gray.500">
                      {testimonial.role}
                    </Text>
                  </Box>
                </Flex>
              </Box>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Categories Section - Image Based */}
      <Box py={{ base: 16, md: 24 }}>
        <Container maxW="1400px" mx="auto" px={{ base: 6, md: 8 }}>
          <Heading
            as="h2"
            fontSize={{ base: '3xl', md: '4xl' }}
            textAlign="center"
            mb={4}
            color="gray.900"
            fontWeight="extrabold"
          >
            Shop by Category
          </Heading>
          <Text
            fontSize="lg"
            textAlign="center"
            color="gray.600"
            mb={12}
          >
            Find exactly what you're looking for
          </Text>

          <Grid
            templateColumns={{ base: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }}
            gap={6}
          >
            {[
              { name: 'Electronics', emoji: '💻', color: 'blue', bg: 'blue.50' },
              { name: 'Jewelry', emoji: '💎', color: 'purple', bg: 'purple.50' },
              { name: "Men's Fashion", emoji: '👔', color: 'gray', bg: 'gray.100' },
              { name: "Women's Fashion", emoji: '👗', color: 'pink', bg: 'pink.50' },
            ].map((category, idx) => (
              <Link key={idx} href="/products" passHref>
                <Box
                  bg={category.bg}
                  borderRadius="2xl"
                  textAlign="center"
                  h="280px"
                  display="flex"
                  flexDirection="column"
                  justifyContent="center"
                  alignItems="center"
                  transition="all 0.3s"
                  _hover={{
                    transform: 'scale(1.05)',
                    boxShadow: 'xl',
                  }}
                  cursor="pointer"
                  border="2px solid transparent"
                  _active={{ borderColor: `${category.color}.500` }}
                >
                  <Text fontSize="8xl" mb={4}>
                    {category.emoji}
                  </Text>
                  <Heading as="h3" size="md" color={`${category.color}.700`} fontWeight="bold">
                    {category.name}
                  </Heading>
                </Box>
              </Link>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Final CTA - Clean & Simple */}
      <Box bg="gray.900" py={{ base: 16, md: 24 }}>
        <Container maxW="1400px" mx="auto" px={{ base: 6, md: 8 }} textAlign="center">
          <Heading
            as="h2"
            fontSize={{ base: '3xl', md: '5xl' }}
            color="white"
            mb={6}
            fontWeight="extrabold"
          >
            Ready to Start Shopping?
          </Heading>
          <Text
            fontSize="xl"
            color="gray.300"
            mb={8}
            maxW="600px"
            mx="auto"
          >
            Join thousands of happy customers and discover amazing products today
          </Text>
          <Link href="/products" passHref>
            <Button
              size="lg"
              px={12}
              py={8}
              fontSize="xl"
              bg="yellow.400"
              color="gray.900"
              _hover={{
                bg: 'yellow.500',
                transform: 'scale(1.05)',
                boxShadow: '0 20px 40px rgba(251, 191, 36, 0.4)',
              }}
              transition="all 0.3s"
              borderRadius="xl"
              fontWeight="bold"
              boxShadow="xl"
            >
              Shop Now →
            </Button>
          </Link>
        </Container>
      </Box>
    </Box>
  );
}