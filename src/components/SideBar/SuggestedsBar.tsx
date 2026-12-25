import { Avatar, Button, Input } from "@heroui/react";
import { LuUsers, LuSearch, LuUserPlus, LuUserCheck } from "react-icons/lu";
import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { FollowUser, getFollow } from "../../services/follow.services";
import type { IFriend } from "../../types/postCard";

export default function SuggestedFriends() {
  const [friends, setFriends] = useState<IFriend[]>([]);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [loadingIds, setLoadingIds] = useState<string[]>([]);
  const [followedIds, setFollowedIds] = useState<string[]>([]);

  async function getSuggestions() {
    try {
      const res = await getFollow();
      if (res.success) {
        setFriends(res.data.suggestions);
      } else {
        setIsError(true);
      }
    } catch (error) {
      setIsError(true);
      if (isAxiosError(error)) console.log(error.response);
      else console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  async function followFriend(userId: string) {
    if (loadingIds.includes(userId) || followedIds.includes(userId)) return;
    setLoadingIds((prev) => [...prev, userId]);

    try {
      const res = await FollowUser(userId);
      if (res.success) {
        setFollowedIds((prev) => [...prev, userId]);
      }
    } catch (error) {
      if (isAxiosError(error)) console.log(error.response);
      else console.log(error);
    } finally {
      setLoadingIds((prev) => prev.filter((id) => id !== userId));
    }
  }

  useEffect(() => {
    getSuggestions();
  }, []);

  const search = query.trim().toLowerCase();
  const filteredFriends = friends.filter(
    (friend) =>
      friend.name.toLowerCase().includes(search) ||
      friend.username?.toLowerCase().includes(search)
  );

  return (
    <section className="w-full overflow-hidden rounded-3xl border border-indigo-100 bg-white/80 shadow-xl shadow-indigo-100/60">
      {/* Accent bar */}
      <div className="h-1 w-full bg-linear-to-r from-blue-500 via-indigo-500 to-violet-500" />

      <div className="p-4">
        {/* Section 1: Header */}
        <header className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-violet-500 text-white shadow-md shadow-violet-300/50">
              <LuUsers className="h-5 w-5" />
            </span>
            <h2 className="text-base font-bold text-slate-800">Suggested Friends</h2>
          </div>

          <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-violet-50 px-2 text-xs font-bold text-violet-600">
            {filteredFriends.length}
          </span>
        </header>

        {/* Section 2: Search */}
        <div className="relative mb-4">
          <LuSearch className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            aria-label="Search friends"
            placeholder="Search friends..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-indigo-100 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-700 outline-none transition focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100"
          />
        </div>

        {/* Section 3: List */}
        {isLoading ? (
          <p className="py-8 text-center text-sm text-slate-400">Loading...</p>
        ) : isError ? (
          <p className="py-8 text-center text-sm text-red-500">Something went wrong</p>
        ) : filteredFriends.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-400">No friends found</p>
        ) : (
          <ul className="flex max-h-\[28rem\] flex-col gap-3 overflow-y-auto pr-1">
            {filteredFriends.map((friend) => {
              const isFollowing = followedIds.includes(friend._id);
              const isSending = loadingIds.includes(friend._id);

              return (
                <li
                  key={friend._id}
                  className="rounded-2xl border border-indigo-50 bg-white p-3 transition-all duration-200 hover:border-violet-200 hover:shadow-md hover:shadow-violet-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-linear-to-br from-blue-500 to-violet-500 p-0.5">
                      <Avatar size="md" className="border-2 border-white">
                        {friend.photo && <Avatar.Image src={friend.photo} alt={friend.name} />}
                        <Avatar.Fallback>{friend.name.charAt(0).toUpperCase()}</Avatar.Fallback>
                      </Avatar>
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold text-slate-800">{friend.name}</h3>
                      {friend.username && (
                        <p className="truncate text-xs text-slate-400">@{friend.username}</p>
                      )}
                    </div>

                    <Button
                      size="sm"
                      isDisabled={isSending || isFollowing}
                      onPress={() => followFriend(friend._id)}
                      className={`rounded-full px-3.5 text-xs font-semibold ${
                        isFollowing
                          ? "bg-violet-50 text-violet-600"
                          : "bg-linear-to-r from-blue-500 to-violet-500 text-white shadow-md shadow-violet-300/50"
                      }`}
                    >
                      {isFollowing ? (
                        <LuUserCheck className="h-4 w-4" />
                      ) : (
                        <LuUserPlus className="h-4 w-4" />
                      )}
                      {isSending ? "Loading..." : isFollowing ? "Following" : "Follow"}
                    </Button>
                  </div>

                  <span className="mt-3 inline-block rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-500">
                    {friend.followersCount} followers
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
