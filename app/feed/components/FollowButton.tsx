'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';

interface FollowButtonProps {
  userId: string;
  isFollowing: boolean;
  onFollow: (userId: string) => Promise<void>;
  onUnfollow: (userId: string) => Promise<void>;
}

export default function FollowButton({
  userId,
  isFollowing,
  onFollow,
  onUnfollow,
}: FollowButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    try {
      setLoading(true);
      if (isFollowing) {
        await onUnfollow(userId);
      } else {
        await onFollow(userId);
      }
    } catch (error) {
      // Error is handled in parent
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant={isFollowing ? 'ghost' : 'primary'}
      size="sm"
      onClick={handleClick}
      loading={loading}
      disabled={loading}
    >
      {isFollowing ? 'Following' : 'Follow'}
    </Button>
  );
}
