import {
  kelvinToCelsius,
  formatDate,
  timeAgo,
  truncate,
} from '@/utils/formatters';

describe('formatters', () => {
  describe('kelvinToCelsius', () => {
    it('should convert Kelvin to Celsius correctly', () => {
      expect(kelvinToCelsius(273.15)).toBe(0);
      expect(kelvinToCelsius(373.15)).toBe(100);
      expect(kelvinToCelsius(293.15)).toBe(20);
    });

    it('should round to nearest integer', () => {
      expect(kelvinToCelsius(273.65)).toBe(1);
      expect(kelvinToCelsius(273.45)).toBe(0);
    });
  });

  describe('formatDate', () => {
    it('should format date string correctly', () => {
      const dateString = '2024-01-15T12:00:00Z';
      const result = formatDate(dateString);
      expect(result).toContain('January');
      expect(result).toContain('15');
      expect(result).toContain('2024');
    });
  });

  describe('timeAgo', () => {
    it('should return "just now" for recent dates', () => {
      const now = new Date().toISOString();
      expect(timeAgo(now)).toBe('just now');
    });

    it('should return minutes ago', () => {
      const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
      expect(timeAgo(fiveMinutesAgo)).toBe('5 minutes ago');
    });

    it('should return hours ago', () => {
      const threeHoursAgo = new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString();
      expect(timeAgo(threeHoursAgo)).toBe('3 hours ago');
    });

    it('should return days ago', () => {
      const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString();
      expect(timeAgo(twoDaysAgo)).toBe('2 days ago');
    });

    it('should return formatted date for old dates', () => {
      const oldDate = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString();
      const result = timeAgo(oldDate);
      expect(result).not.toContain('ago');
    });
  });

  describe('truncate', () => {
    it('should not truncate text shorter than max length', () => {
      const text = 'Short text';
      expect(truncate(text, 20)).toBe(text);
    });

    it('should truncate text longer than max length', () => {
      const text = 'This is a very long text that needs to be truncated';
      const result = truncate(text, 20);
      expect(result).toBe('This is a very long ...');
      expect(result.length).toBe(23);
    });

    it('should handle exact length', () => {
      const text = 'Exact';
      expect(truncate(text, 5)).toBe('Exact');
    });
  });
});