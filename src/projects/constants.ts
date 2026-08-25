export const PROJECT_CREATE_INCLUDES = {
  author: true,
  attachments: true,
  _count: { select: { likes: true, comments: true, applications: true } },
  comments: { include: { author: true } },
  reviews: { include: { author: true } },
  likes: { select: { user_id: true } },
};