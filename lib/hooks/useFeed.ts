'use client';

import { useState, useEffect } from 'react';
import { socialAPI } from '../api';
import type { FeedItem } from '../types';

export function useFeed(autoRefresh = false) {
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchFeed();

    if (autoRefresh) {
      const interval = setInterval(fetchFeed, 30000); // Refresh every 30 seconds
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  async function fetchFeed() {
    try {
      setLoading(true);
      setError(null);
      const response = await socialAPI.getFeed();
      setFeedItems(response.data.feed || []);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load feed');
    } finally {
      setLoading(false);
    }
  }

  return {
    feedItems,
    loading,
    error,
    refetch: fetchFeed,
  };
}
