import { describe, expect, it } from 'vitest';
import { getYouTubeEmbedUrl } from './video';

describe('getYouTubeEmbedUrl', () => {
  it('parses standard watch URLs into youtube-nocookie embeds', () => {
    expect(getYouTubeEmbedUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe(
      'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0',
    );
  });

  it('parses youtu.be short links', () => {
    expect(getYouTubeEmbedUrl('https://youtu.be/abcDEF12345?t=30')).toBe(
      'https://www.youtube-nocookie.com/embed/abcDEF12345?rel=0',
    );
  });

  it('parses YouTube Shorts URLs', () => {
    expect(getYouTubeEmbedUrl('https://youtube.com/shorts/xyz98765432')).toBe(
      'https://www.youtube-nocookie.com/embed/xyz98765432?rel=0',
    );
  });

  it('returns null for invalid or non-YouTube URLs', () => {
    expect(getYouTubeEmbedUrl('not a url')).toBeNull();
    expect(getYouTubeEmbedUrl('https://vimeo.com/123456')).toBeNull();
    expect(getYouTubeEmbedUrl('')).toBeNull();
  });
});
