import { PostData } from "@/lib/types";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { BadgeCheck, UserRound } from "lucide-react";
import { formatRelativeDate } from "@/lib/utils";
import { Badge } from "../ui/badge";
import HoverCardCustom from "../HoverCardCustom";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

interface PostProps {
  post: PostData;
}

export default function Post({ post }: PostProps) {
  return (
    <article className="space-y-3 rounded-md bg-card p-5 shadow-sm">
      <div className="flex flex-wrap gap-3">
        <Link href={`/users/${post.user.username}`}>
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
        <div>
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
      <div className="whitespace-pre-line break-words">{post.content}</div>
    </article>
  );
}
