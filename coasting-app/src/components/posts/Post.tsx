"use client";

import { PostData } from "@/lib/types";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { BadgeCheck, UserRound } from "lucide-react";

import { Badge } from "../ui/badge";
import HoverCardCustom from "../HoverCardCustom";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { formatRelativeDate } from "@/lib/utils";
import { useSession } from "@/app/(main)/SessionProvider";
import PostMoreButton from "./PostMoreButton";

interface PostProps {
  post: PostData;
}

export default function Post({ post }: PostProps) {
  const { user } = useSession();

  return (
    <article className="group/post space-y-3 rounded-md bg-card p-5 shadow-sm">
      <div className="flex justify-between gap-3">
        <div className="flex flex-wrap gap-3">
          <Link className="p-0" href={`/users/${post.user.username}`}>
            <Avatar>
              <AvatarImage
                src={post.user.avatarUrl || ""}
                className="object-cover"
              />
              <AvatarFallback className="">
                <UserRound size={24} className="text-primary" />
              </AvatarFallback>
            </Avatar>
          </Link>
          <div className="flex flex-col gap-y-1 p-0">
            <div className="flex flex-row items-center justify-start gap-x-1">
              {/* <Link
              href={`/users/${post.user.username}`}
              className="font-medium hover:underline"
            >
              {post.user.displayName}
            </Link> */}
              <HoverCardCustom
                avatarUrl={post.user.avatarUrl ?? ""}
                username={post.user.username}
                displayName={post.user.displayName}
                joinedAt={post.createdAt}
                bio="Hey man. I'm coasting. I made this website. Hope you like it."
                role={post.user.role}
              />
              <div>
                {post.user.role === "ADMIN" && (
                  // <Badge variant="default">Admin</Badge>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <BadgeCheck size={16} className="text-primary" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Verified</p>
                    </TooltipContent>
                  </Tooltip>
                )}
              </div>
            </div>
            <Link
              href={`/posts/${post.id}`}
              className="block text-sm text-muted-foreground hover:underline"
            >
              {formatRelativeDate(post.createdAt)}
            </Link>
          </div>
        </div>
        {post.user.id === user.id && (
          <PostMoreButton
            post={post}
            className="opacity-0 transition-opacity group-hover/post:opacity-100"
          />
        )}
      </div>
      <div className="whitespace-pre-line break-words">{post.content}</div>
    </article>
  );
}
