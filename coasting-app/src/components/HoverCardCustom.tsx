import { BadgeCheck, CalendarIcon, UserRound } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./ui/hover-card";
import Link from "next/link";
import { format, formatDate } from "date-fns";
import { UserRole } from "@prisma/client";

interface HoverCardProps {
  avatarUrl: string;
  username: string;
  displayName: string;
  role: UserRole;
  bio?: string | null;
  joinedAt: Date;
}
// https://github.com/vercel.png

const HoverCardCustom = ({
  avatarUrl,
  username,
  displayName,
  role,
  bio,
  joinedAt,
}: HoverCardProps) => {
  return (
    <HoverCard>
      <HoverCardTrigger className="align-top" asChild>
        <Link className="p- h-4" href={`/profile/${username}`}>
          <Button
            variant="link"
            className="text-md h-4 p-0 align-top text-secondary-foreground"
          >
            @{username}
          </Button>
        </Link>
      </HoverCardTrigger>
      <HoverCardContent className="">
        <div className="flex space-x-4">
          <Avatar>
            <AvatarImage src={avatarUrl} />
            <AvatarFallback className="">
              <UserRound size={24} className="text-primary" />
            </AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <div className="flex flex-row items-center gap-x-1">
              <h4 className="text-sm font-semibold">@{displayName}</h4>
              {role === "ADMIN" && (
                <BadgeCheck size={14} className="text-primary" />
              )}
            </div>
            <p className="text-sm">{bio}</p>
            <div className="flex items-center pt-2">
              <CalendarIcon className="mr-2 h-4 w-4 opacity-70" />{" "}
              <span className="text-xs text-muted-foreground">
                Joined {formatDate(joinedAt, "MMM d, yyyy")}
              </span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
};

export default HoverCardCustom;
