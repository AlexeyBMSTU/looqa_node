export const FEED_SELECT = {
  id: true,
  author_id: true,
  title: true,
  description: true,
  category: true,
  tags: true,
  testing_slots: true,
  url: true,
  idea: true,
  status_signed: true,
  created_at: true,
  author: true,
  _count: { select: { likes: true, comments: true, applications: true } },
  likes: { select: { user_id: true } },
} as const;

export const getFeedSelectWithUserFilter = (userId: string) => {
  return {
    id: true,
    author_id: true,
    title: true,
    description: true,
    category: true,
    tags: true,
    testing_slots: true,
    url: true,
    idea: true,
    status_signed: true,
    created_at: true,
    author: true,
    _count: { select: { likes: true, comments: true, applications: true } },
    likes: {
      where: { user_id: userId },
      select: { user_id: true },
    },
  } as const;
};

// Для обратной совместимости с include
export const FEED_INCLUDES = {
  author: true,
  _count: { select: { likes: true, comments: true, applications: true } },
  likes: { select: { user_id: true } },
} as const;

export const getFeedIncludesWithUserFilter = (userId: string) => {
  return {
    author: true,
    _count: { select: { likes: true, comments: true, applications: true } },
    likes: {
      where: { user_id: userId },
      select: { user_id: true },
    },
  } as const;
};
