'use client';

import { Box, Text, Link, Image, Badge } from '@chakra-ui/react';
import { timeAgo, truncate } from '@/utils/formatters';
import type { NewsArticle } from '@/types';

interface NewsCardProps {
  article: NewsArticle;
}

export default function NewsCard({ article }: NewsCardProps) {
  return (
    <Link href={article.url} target="_blank" rel="noopener noreferrer" _hover={{ textDecoration: 'none' }}>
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
        <Image
          src={article.imageUrl}
          alt={article.title}
          w="full"
          h="200px"
          objectFit="cover"
          fallbackSrc="https://via.placeholder.com/400x200?text=News"
        />

        <Box p={4} flex="1" display="flex" flexDirection="column">
          <Badge colorScheme="blue" mb={2} w="fit-content">
            {article.category}
          </Badge>

          <Text
            fontSize="lg"
            fontWeight="bold"
            color="gray.800"
            mb={2}
            lineHeight="1.4"
          >
            {truncate(article.title, 80)}
          </Text>

          <Text fontSize="sm" color="gray.600" mb={4} flex="1">
            {truncate(article.description, 120)}
          </Text>

          <Box>
            <Text fontSize="xs" color="gray.500">
              {article.source} • {timeAgo(article.publishedAt)}
            </Text>
          </Box>
        </Box>
      </Box>
    </Link>
  );
}