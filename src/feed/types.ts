import { Prisma } from "@prisma/client";
import { FEED_SELECT, getFeedSelectWithUserFilter } from "./constants";

export type ProjectFeedBase = Prisma.ProjectGetPayload<{
  select: typeof FEED_SELECT;
}>;

export type ProjectFeedWithUserLikes = Prisma.ProjectGetPayload<{
  select: ReturnType<typeof getFeedSelectWithUserFilter>;
}>;

export type ProjectFeed = ProjectFeedBase | ProjectFeedWithUserLikes;

export interface FormattedProjectFeed {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  testing_slots: number;
  url: string | null;
  idea: string | null;
  created_at: Date;
  author: {
    id: string;
    username: string;
    display_name: string;
    avatar_color: string;
    avatar_initials: string;
    avatar_url: string | null;
  };
  likes_count: number;
  is_liked: boolean;
  status_signed: string;
  comments_count: number;
}
