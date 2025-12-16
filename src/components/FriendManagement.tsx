import React from 'react';
import { Button } from './ui/button';
import { Check, X, User } from 'lucide-react';

// Friend 타입 정의 (App.tsx에 없으면 여기에 정의)
export interface Friend {
  id: string;
  userId: string;
  name: string;
  status: 'pending' | 'accepted';
}

interface FriendManagementProps {
  friends: Friend[];
  acceptFriend: (friendId: string) => void;
  removeFriend: (friendId: string) => void;
}

export function FriendManagement({ friends, acceptFriend, removeFriend }: FriendManagementProps) {
  const pendingFriends = friends.filter(f => f.status === 'pending');
  const acceptedFriends = friends.filter(f => f.status === 'accepted');

  return (
    <div className="space-y-4">
      {/* 친구 신청 */}
      {pendingFriends.length > 0 && (
        <div>
          <h4 className="text-xs text-[#003087]/60 mb-2">친구 신청</h4>
          <div className="space-y-2">
            {pendingFriends.map(friend => (
              <div key={friend.id} className="flex items-center gap-2 p-2 bg-[#E6F0FA] rounded">
                <User className="w-4 h-4 text-[#003087]" />
                <div className="flex-1">
                  <p className="text-sm text-[#003087]">{friend.name}</p>
                  <p className="text-xs text-[#003087]/60">@{friend.userId}</p>
                </div>
                <div className="flex gap-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7 text-green-600 hover:text-green-700 hover:bg-green-50"
                    onClick={() => acceptFriend(friend.id)}
                  >
                    <Check className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7 text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={() => removeFriend(friend.id)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 친구 목록 */}
      {acceptedFriends.length > 0 && (
        <div>
          <h4 className="text-xs text-[#003087]/60 mb-2">친구 목록</h4>
          <div className="space-y-2">
            {acceptedFriends.map(friend => (
              <div key={friend.id} className="flex items-center gap-2 p-2 hover:bg-[#E6F0FA] rounded transition-colors">
                <User className="w-4 h-4 text-[#003087]" />
                <div className="flex-1">
                  <p className="text-sm text-[#003087]">{friend.name}</p>
                  <p className="text-xs text-[#003087]/60">@{friend.userId}</p>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={() => removeFriend(friend.id)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {friends.length === 0 && (
        <p className="text-sm text-[#003087]/40 py-2">친구가 없습니다</p>
      )}
    </div>
  );
}