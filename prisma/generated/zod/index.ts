import { z } from 'zod';
import type { Prisma } from '@prisma/client';

/////////////////////////////////////////
// HELPER FUNCTIONS
/////////////////////////////////////////


/////////////////////////////////////////
// ENUMS
/////////////////////////////////////////

export const TransactionIsolationLevelSchema = z.enum(['ReadUncommitted','ReadCommitted','RepeatableRead','Serializable']);

export const UserScalarFieldEnumSchema = z.enum(['id','username','email','password_hash','role','display_name','bio','avatar_initials','avatar_color','avatar_url','email_verified','created_at']);

export const ProjectScalarFieldEnumSchema = z.enum(['id','author_id','title','description','category','tags','testing_slots','url','idea','is_liked','status_signed','created_at']);

export const LikeScalarFieldEnumSchema = z.enum(['user_id','project_id','created_at']);

export const CommentScalarFieldEnumSchema = z.enum(['id','project_id','author_id','text','created_at']);

export const AttachmentScalarFieldEnumSchema = z.enum(['id','project_id','name','url','type','created_at']);

export const ApplicationScalarFieldEnumSchema = z.enum(['id','project_id','applicant_id','experience','comment','status','applied_at']);

export const ReviewScalarFieldEnumSchema = z.enum(['id','project_id','author_id','rating','text','created_at']);

export const ConversationScalarFieldEnumSchema = z.enum(['id','participant_a_id','participant_b_id','created_at','last_message_at']);

export const MessageScalarFieldEnumSchema = z.enum(['id','conversation_id','sender_id','text','created_at','read_at']);

export const EmailTokenScalarFieldEnumSchema = z.enum(['id','user_id','token','type','new_email','expires_at','used_at']);

export const SortOrderSchema = z.enum(['asc','desc']);

export const QueryModeSchema = z.enum(['default','insensitive']);

export const NullsOrderSchema = z.enum(['first','last']);

export const RoleSchema = z.enum(['qa','owner','admin']);

export type RoleType = `${z.infer<typeof RoleSchema>}`

export const ApplicationStatusSchema = z.enum(['pending','accepted','rejected']);

export type ApplicationStatusType = `${z.infer<typeof ApplicationStatusSchema>}`

export const EmailTokenTypeSchema = z.enum(['verify_email','remove_email','reset_password']);

export type EmailTokenTypeType = `${z.infer<typeof EmailTokenTypeSchema>}`

export const ExperienceSchema = z.enum(['none','some','expert']);

export type ExperienceType = `${z.infer<typeof ExperienceSchema>}`

/////////////////////////////////////////
// MODELS
/////////////////////////////////////////

/////////////////////////////////////////
// USER SCHEMA
/////////////////////////////////////////

export const UserSchema = z.object({
  role: RoleSchema,
  id: z.string(),
  username: z.string(),
  email: z.string().nullable(),
  password_hash: z.string(),
  display_name: z.string(),
  bio: z.string(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().nullable(),
  email_verified: z.boolean(),
  created_at: z.coerce.date(),
})

export type User = z.infer<typeof UserSchema>

/////////////////////////////////////////
// PROJECT SCHEMA
/////////////////////////////////////////

export const ProjectSchema = z.object({
  id: z.string(),
  author_id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.string().array(),
  testing_slots: z.number().int(),
  url: z.string().nullable(),
  idea: z.string().nullable(),
  is_liked: z.boolean(),
  status_signed: z.string(),
  created_at: z.coerce.date(),
})

export type Project = z.infer<typeof ProjectSchema>

/////////////////////////////////////////
// LIKE SCHEMA
/////////////////////////////////////////

export const LikeSchema = z.object({
  user_id: z.string(),
  project_id: z.string(),
  created_at: z.coerce.date(),
})

export type Like = z.infer<typeof LikeSchema>

/////////////////////////////////////////
// COMMENT SCHEMA
/////////////////////////////////////////

export const CommentSchema = z.object({
  id: z.string(),
  project_id: z.string(),
  author_id: z.string(),
  text: z.string(),
  created_at: z.coerce.date(),
})

export type Comment = z.infer<typeof CommentSchema>

/////////////////////////////////////////
// ATTACHMENT SCHEMA
/////////////////////////////////////////

export const AttachmentSchema = z.object({
  id: z.string(),
  project_id: z.string(),
  name: z.string(),
  url: z.string(),
  type: z.string(),
  created_at: z.coerce.date(),
})

export type Attachment = z.infer<typeof AttachmentSchema>

/////////////////////////////////////////
// APPLICATION SCHEMA
/////////////////////////////////////////

export const ApplicationSchema = z.object({
  experience: ExperienceSchema,
  status: ApplicationStatusSchema,
  id: z.string(),
  project_id: z.string(),
  applicant_id: z.string(),
  comment: z.string(),
  applied_at: z.coerce.date(),
})

export type Application = z.infer<typeof ApplicationSchema>

/////////////////////////////////////////
// REVIEW SCHEMA
/////////////////////////////////////////

export const ReviewSchema = z.object({
  id: z.string(),
  project_id: z.string(),
  author_id: z.string(),
  rating: z.number().int(),
  text: z.string(),
  created_at: z.coerce.date(),
})

export type Review = z.infer<typeof ReviewSchema>

/////////////////////////////////////////
// CONVERSATION SCHEMA
/////////////////////////////////////////

export const ConversationSchema = z.object({
  id: z.string(),
  participant_a_id: z.string(),
  participant_b_id: z.string(),
  created_at: z.coerce.date(),
  last_message_at: z.coerce.date(),
})

export type Conversation = z.infer<typeof ConversationSchema>

/////////////////////////////////////////
// MESSAGE SCHEMA
/////////////////////////////////////////

export const MessageSchema = z.object({
  id: z.string(),
  conversation_id: z.string(),
  sender_id: z.string(),
  text: z.string(),
  created_at: z.coerce.date(),
  read_at: z.coerce.date().nullable(),
})

export type Message = z.infer<typeof MessageSchema>

/////////////////////////////////////////
// EMAIL TOKEN SCHEMA
/////////////////////////////////////////

export const EmailTokenSchema = z.object({
  type: EmailTokenTypeSchema,
  id: z.string(),
  user_id: z.string(),
  token: z.string(),
  new_email: z.string().nullable(),
  expires_at: z.coerce.date(),
  used_at: z.coerce.date().nullable(),
})

export type EmailToken = z.infer<typeof EmailTokenSchema>

/////////////////////////////////////////
// SELECT & INCLUDE
/////////////////////////////////////////

// USER
//------------------------------------------------------

export const UserIncludeSchema: z.ZodType<Prisma.UserInclude> = z.object({
  projects: z.union([z.boolean(),z.lazy(() => ProjectFindManyArgsSchema)]).optional(),
  likes: z.union([z.boolean(),z.lazy(() => LikeFindManyArgsSchema)]).optional(),
  comments: z.union([z.boolean(),z.lazy(() => CommentFindManyArgsSchema)]).optional(),
  applications: z.union([z.boolean(),z.lazy(() => ApplicationFindManyArgsSchema)]).optional(),
  reviews: z.union([z.boolean(),z.lazy(() => ReviewFindManyArgsSchema)]).optional(),
  email_tokens: z.union([z.boolean(),z.lazy(() => EmailTokenFindManyArgsSchema)]).optional(),
  conversations_as_a: z.union([z.boolean(),z.lazy(() => ConversationFindManyArgsSchema)]).optional(),
  conversations_as_b: z.union([z.boolean(),z.lazy(() => ConversationFindManyArgsSchema)]).optional(),
  messages: z.union([z.boolean(),z.lazy(() => MessageFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => UserCountOutputTypeArgsSchema)]).optional(),
}).strict();

export const UserArgsSchema: z.ZodType<Prisma.UserDefaultArgs> = z.object({
  select: z.lazy(() => UserSelectSchema).optional(),
  include: z.lazy(() => UserIncludeSchema).optional(),
}).strict();

export const UserCountOutputTypeArgsSchema: z.ZodType<Prisma.UserCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => UserCountOutputTypeSelectSchema).nullish(),
}).strict();

export const UserCountOutputTypeSelectSchema: z.ZodType<Prisma.UserCountOutputTypeSelect> = z.object({
  projects: z.boolean().optional(),
  likes: z.boolean().optional(),
  comments: z.boolean().optional(),
  applications: z.boolean().optional(),
  reviews: z.boolean().optional(),
  email_tokens: z.boolean().optional(),
  conversations_as_a: z.boolean().optional(),
  conversations_as_b: z.boolean().optional(),
  messages: z.boolean().optional(),
}).strict();

export const UserSelectSchema: z.ZodType<Prisma.UserSelect> = z.object({
  id: z.boolean().optional(),
  username: z.boolean().optional(),
  email: z.boolean().optional(),
  password_hash: z.boolean().optional(),
  role: z.boolean().optional(),
  display_name: z.boolean().optional(),
  bio: z.boolean().optional(),
  avatar_initials: z.boolean().optional(),
  avatar_color: z.boolean().optional(),
  avatar_url: z.boolean().optional(),
  email_verified: z.boolean().optional(),
  created_at: z.boolean().optional(),
  projects: z.union([z.boolean(),z.lazy(() => ProjectFindManyArgsSchema)]).optional(),
  likes: z.union([z.boolean(),z.lazy(() => LikeFindManyArgsSchema)]).optional(),
  comments: z.union([z.boolean(),z.lazy(() => CommentFindManyArgsSchema)]).optional(),
  applications: z.union([z.boolean(),z.lazy(() => ApplicationFindManyArgsSchema)]).optional(),
  reviews: z.union([z.boolean(),z.lazy(() => ReviewFindManyArgsSchema)]).optional(),
  email_tokens: z.union([z.boolean(),z.lazy(() => EmailTokenFindManyArgsSchema)]).optional(),
  conversations_as_a: z.union([z.boolean(),z.lazy(() => ConversationFindManyArgsSchema)]).optional(),
  conversations_as_b: z.union([z.boolean(),z.lazy(() => ConversationFindManyArgsSchema)]).optional(),
  messages: z.union([z.boolean(),z.lazy(() => MessageFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => UserCountOutputTypeArgsSchema)]).optional(),
}).strict()

// PROJECT
//------------------------------------------------------

export const ProjectIncludeSchema: z.ZodType<Prisma.ProjectInclude> = z.object({
  author: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  likes: z.union([z.boolean(),z.lazy(() => LikeFindManyArgsSchema)]).optional(),
  comments: z.union([z.boolean(),z.lazy(() => CommentFindManyArgsSchema)]).optional(),
  attachments: z.union([z.boolean(),z.lazy(() => AttachmentFindManyArgsSchema)]).optional(),
  applications: z.union([z.boolean(),z.lazy(() => ApplicationFindManyArgsSchema)]).optional(),
  reviews: z.union([z.boolean(),z.lazy(() => ReviewFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => ProjectCountOutputTypeArgsSchema)]).optional(),
}).strict();

export const ProjectArgsSchema: z.ZodType<Prisma.ProjectDefaultArgs> = z.object({
  select: z.lazy(() => ProjectSelectSchema).optional(),
  include: z.lazy(() => ProjectIncludeSchema).optional(),
}).strict();

export const ProjectCountOutputTypeArgsSchema: z.ZodType<Prisma.ProjectCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => ProjectCountOutputTypeSelectSchema).nullish(),
}).strict();

export const ProjectCountOutputTypeSelectSchema: z.ZodType<Prisma.ProjectCountOutputTypeSelect> = z.object({
  likes: z.boolean().optional(),
  comments: z.boolean().optional(),
  attachments: z.boolean().optional(),
  applications: z.boolean().optional(),
  reviews: z.boolean().optional(),
}).strict();

export const ProjectSelectSchema: z.ZodType<Prisma.ProjectSelect> = z.object({
  id: z.boolean().optional(),
  author_id: z.boolean().optional(),
  title: z.boolean().optional(),
  description: z.boolean().optional(),
  category: z.boolean().optional(),
  tags: z.boolean().optional(),
  testing_slots: z.boolean().optional(),
  url: z.boolean().optional(),
  idea: z.boolean().optional(),
  is_liked: z.boolean().optional(),
  status_signed: z.boolean().optional(),
  created_at: z.boolean().optional(),
  author: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  likes: z.union([z.boolean(),z.lazy(() => LikeFindManyArgsSchema)]).optional(),
  comments: z.union([z.boolean(),z.lazy(() => CommentFindManyArgsSchema)]).optional(),
  attachments: z.union([z.boolean(),z.lazy(() => AttachmentFindManyArgsSchema)]).optional(),
  applications: z.union([z.boolean(),z.lazy(() => ApplicationFindManyArgsSchema)]).optional(),
  reviews: z.union([z.boolean(),z.lazy(() => ReviewFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => ProjectCountOutputTypeArgsSchema)]).optional(),
}).strict()

// LIKE
//------------------------------------------------------

export const LikeIncludeSchema: z.ZodType<Prisma.LikeInclude> = z.object({
  user: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  project: z.union([z.boolean(),z.lazy(() => ProjectArgsSchema)]).optional(),
}).strict();

export const LikeArgsSchema: z.ZodType<Prisma.LikeDefaultArgs> = z.object({
  select: z.lazy(() => LikeSelectSchema).optional(),
  include: z.lazy(() => LikeIncludeSchema).optional(),
}).strict();

export const LikeSelectSchema: z.ZodType<Prisma.LikeSelect> = z.object({
  user_id: z.boolean().optional(),
  project_id: z.boolean().optional(),
  created_at: z.boolean().optional(),
  user: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  project: z.union([z.boolean(),z.lazy(() => ProjectArgsSchema)]).optional(),
}).strict()

// COMMENT
//------------------------------------------------------

export const CommentIncludeSchema: z.ZodType<Prisma.CommentInclude> = z.object({
  project: z.union([z.boolean(),z.lazy(() => ProjectArgsSchema)]).optional(),
  author: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict();

export const CommentArgsSchema: z.ZodType<Prisma.CommentDefaultArgs> = z.object({
  select: z.lazy(() => CommentSelectSchema).optional(),
  include: z.lazy(() => CommentIncludeSchema).optional(),
}).strict();

export const CommentSelectSchema: z.ZodType<Prisma.CommentSelect> = z.object({
  id: z.boolean().optional(),
  project_id: z.boolean().optional(),
  author_id: z.boolean().optional(),
  text: z.boolean().optional(),
  created_at: z.boolean().optional(),
  project: z.union([z.boolean(),z.lazy(() => ProjectArgsSchema)]).optional(),
  author: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict()

// ATTACHMENT
//------------------------------------------------------

export const AttachmentIncludeSchema: z.ZodType<Prisma.AttachmentInclude> = z.object({
  project: z.union([z.boolean(),z.lazy(() => ProjectArgsSchema)]).optional(),
}).strict();

export const AttachmentArgsSchema: z.ZodType<Prisma.AttachmentDefaultArgs> = z.object({
  select: z.lazy(() => AttachmentSelectSchema).optional(),
  include: z.lazy(() => AttachmentIncludeSchema).optional(),
}).strict();

export const AttachmentSelectSchema: z.ZodType<Prisma.AttachmentSelect> = z.object({
  id: z.boolean().optional(),
  project_id: z.boolean().optional(),
  name: z.boolean().optional(),
  url: z.boolean().optional(),
  type: z.boolean().optional(),
  created_at: z.boolean().optional(),
  project: z.union([z.boolean(),z.lazy(() => ProjectArgsSchema)]).optional(),
}).strict()

// APPLICATION
//------------------------------------------------------

export const ApplicationIncludeSchema: z.ZodType<Prisma.ApplicationInclude> = z.object({
  project: z.union([z.boolean(),z.lazy(() => ProjectArgsSchema)]).optional(),
  applicant: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict();

export const ApplicationArgsSchema: z.ZodType<Prisma.ApplicationDefaultArgs> = z.object({
  select: z.lazy(() => ApplicationSelectSchema).optional(),
  include: z.lazy(() => ApplicationIncludeSchema).optional(),
}).strict();

export const ApplicationSelectSchema: z.ZodType<Prisma.ApplicationSelect> = z.object({
  id: z.boolean().optional(),
  project_id: z.boolean().optional(),
  applicant_id: z.boolean().optional(),
  experience: z.boolean().optional(),
  comment: z.boolean().optional(),
  status: z.boolean().optional(),
  applied_at: z.boolean().optional(),
  project: z.union([z.boolean(),z.lazy(() => ProjectArgsSchema)]).optional(),
  applicant: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict()

// REVIEW
//------------------------------------------------------

export const ReviewIncludeSchema: z.ZodType<Prisma.ReviewInclude> = z.object({
  project: z.union([z.boolean(),z.lazy(() => ProjectArgsSchema)]).optional(),
  author: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict();

export const ReviewArgsSchema: z.ZodType<Prisma.ReviewDefaultArgs> = z.object({
  select: z.lazy(() => ReviewSelectSchema).optional(),
  include: z.lazy(() => ReviewIncludeSchema).optional(),
}).strict();

export const ReviewSelectSchema: z.ZodType<Prisma.ReviewSelect> = z.object({
  id: z.boolean().optional(),
  project_id: z.boolean().optional(),
  author_id: z.boolean().optional(),
  rating: z.boolean().optional(),
  text: z.boolean().optional(),
  created_at: z.boolean().optional(),
  project: z.union([z.boolean(),z.lazy(() => ProjectArgsSchema)]).optional(),
  author: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict()

// CONVERSATION
//------------------------------------------------------

export const ConversationIncludeSchema: z.ZodType<Prisma.ConversationInclude> = z.object({
  participant_a: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  participant_b: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  messages: z.union([z.boolean(),z.lazy(() => MessageFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => ConversationCountOutputTypeArgsSchema)]).optional(),
}).strict();

export const ConversationArgsSchema: z.ZodType<Prisma.ConversationDefaultArgs> = z.object({
  select: z.lazy(() => ConversationSelectSchema).optional(),
  include: z.lazy(() => ConversationIncludeSchema).optional(),
}).strict();

export const ConversationCountOutputTypeArgsSchema: z.ZodType<Prisma.ConversationCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => ConversationCountOutputTypeSelectSchema).nullish(),
}).strict();

export const ConversationCountOutputTypeSelectSchema: z.ZodType<Prisma.ConversationCountOutputTypeSelect> = z.object({
  messages: z.boolean().optional(),
}).strict();

export const ConversationSelectSchema: z.ZodType<Prisma.ConversationSelect> = z.object({
  id: z.boolean().optional(),
  participant_a_id: z.boolean().optional(),
  participant_b_id: z.boolean().optional(),
  created_at: z.boolean().optional(),
  last_message_at: z.boolean().optional(),
  participant_a: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  participant_b: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  messages: z.union([z.boolean(),z.lazy(() => MessageFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => ConversationCountOutputTypeArgsSchema)]).optional(),
}).strict()

// MESSAGE
//------------------------------------------------------

export const MessageIncludeSchema: z.ZodType<Prisma.MessageInclude> = z.object({
  conversation: z.union([z.boolean(),z.lazy(() => ConversationArgsSchema)]).optional(),
  sender: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict();

export const MessageArgsSchema: z.ZodType<Prisma.MessageDefaultArgs> = z.object({
  select: z.lazy(() => MessageSelectSchema).optional(),
  include: z.lazy(() => MessageIncludeSchema).optional(),
}).strict();

export const MessageSelectSchema: z.ZodType<Prisma.MessageSelect> = z.object({
  id: z.boolean().optional(),
  conversation_id: z.boolean().optional(),
  sender_id: z.boolean().optional(),
  text: z.boolean().optional(),
  created_at: z.boolean().optional(),
  read_at: z.boolean().optional(),
  conversation: z.union([z.boolean(),z.lazy(() => ConversationArgsSchema)]).optional(),
  sender: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict()

// EMAIL TOKEN
//------------------------------------------------------

export const EmailTokenIncludeSchema: z.ZodType<Prisma.EmailTokenInclude> = z.object({
  user: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict();

export const EmailTokenArgsSchema: z.ZodType<Prisma.EmailTokenDefaultArgs> = z.object({
  select: z.lazy(() => EmailTokenSelectSchema).optional(),
  include: z.lazy(() => EmailTokenIncludeSchema).optional(),
}).strict();

export const EmailTokenSelectSchema: z.ZodType<Prisma.EmailTokenSelect> = z.object({
  id: z.boolean().optional(),
  user_id: z.boolean().optional(),
  token: z.boolean().optional(),
  type: z.boolean().optional(),
  new_email: z.boolean().optional(),
  expires_at: z.boolean().optional(),
  used_at: z.boolean().optional(),
  user: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
}).strict()


/////////////////////////////////////////
// INPUT TYPES
/////////////////////////////////////////

export const UserWhereInputSchema: z.ZodType<Prisma.UserWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => UserWhereInputSchema), z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserWhereInputSchema), z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  username: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  email: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  password_hash: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  role: z.union([ z.lazy(() => EnumRoleFilterSchema), z.lazy(() => RoleSchema) ]).optional(),
  display_name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  bio: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  avatar_initials: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  avatar_color: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  avatar_url: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  email_verified: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  projects: z.lazy(() => ProjectListRelationFilterSchema).optional(),
  likes: z.lazy(() => LikeListRelationFilterSchema).optional(),
  comments: z.lazy(() => CommentListRelationFilterSchema).optional(),
  applications: z.lazy(() => ApplicationListRelationFilterSchema).optional(),
  reviews: z.lazy(() => ReviewListRelationFilterSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenListRelationFilterSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationListRelationFilterSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationListRelationFilterSchema).optional(),
  messages: z.lazy(() => MessageListRelationFilterSchema).optional(),
});

export const UserOrderByWithRelationInputSchema: z.ZodType<Prisma.UserOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  username: z.lazy(() => SortOrderSchema).optional(),
  email: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  password_hash: z.lazy(() => SortOrderSchema).optional(),
  role: z.lazy(() => SortOrderSchema).optional(),
  display_name: z.lazy(() => SortOrderSchema).optional(),
  bio: z.lazy(() => SortOrderSchema).optional(),
  avatar_initials: z.lazy(() => SortOrderSchema).optional(),
  avatar_color: z.lazy(() => SortOrderSchema).optional(),
  avatar_url: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  email_verified: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  projects: z.lazy(() => ProjectOrderByRelationAggregateInputSchema).optional(),
  likes: z.lazy(() => LikeOrderByRelationAggregateInputSchema).optional(),
  comments: z.lazy(() => CommentOrderByRelationAggregateInputSchema).optional(),
  applications: z.lazy(() => ApplicationOrderByRelationAggregateInputSchema).optional(),
  reviews: z.lazy(() => ReviewOrderByRelationAggregateInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenOrderByRelationAggregateInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationOrderByRelationAggregateInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationOrderByRelationAggregateInputSchema).optional(),
  messages: z.lazy(() => MessageOrderByRelationAggregateInputSchema).optional(),
});

export const UserWhereUniqueInputSchema: z.ZodType<Prisma.UserWhereUniqueInput> = z.union([
  z.object({
    id: z.string(),
    username: z.string(),
    email: z.string(),
  }),
  z.object({
    id: z.string(),
    username: z.string(),
  }),
  z.object({
    id: z.string(),
    email: z.string(),
  }),
  z.object({
    id: z.string(),
  }),
  z.object({
    username: z.string(),
    email: z.string(),
  }),
  z.object({
    username: z.string(),
  }),
  z.object({
    email: z.string(),
  }),
])
.and(z.strictObject({
  id: z.string().optional(),
  username: z.string().optional(),
  email: z.string().optional(),
  AND: z.union([ z.lazy(() => UserWhereInputSchema), z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserWhereInputSchema), z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  password_hash: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  role: z.union([ z.lazy(() => EnumRoleFilterSchema), z.lazy(() => RoleSchema) ]).optional(),
  display_name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  bio: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  avatar_initials: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  avatar_color: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  avatar_url: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  email_verified: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  projects: z.lazy(() => ProjectListRelationFilterSchema).optional(),
  likes: z.lazy(() => LikeListRelationFilterSchema).optional(),
  comments: z.lazy(() => CommentListRelationFilterSchema).optional(),
  applications: z.lazy(() => ApplicationListRelationFilterSchema).optional(),
  reviews: z.lazy(() => ReviewListRelationFilterSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenListRelationFilterSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationListRelationFilterSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationListRelationFilterSchema).optional(),
  messages: z.lazy(() => MessageListRelationFilterSchema).optional(),
}));

export const UserOrderByWithAggregationInputSchema: z.ZodType<Prisma.UserOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  username: z.lazy(() => SortOrderSchema).optional(),
  email: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  password_hash: z.lazy(() => SortOrderSchema).optional(),
  role: z.lazy(() => SortOrderSchema).optional(),
  display_name: z.lazy(() => SortOrderSchema).optional(),
  bio: z.lazy(() => SortOrderSchema).optional(),
  avatar_initials: z.lazy(() => SortOrderSchema).optional(),
  avatar_color: z.lazy(() => SortOrderSchema).optional(),
  avatar_url: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  email_verified: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => UserCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => UserMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => UserMinOrderByAggregateInputSchema).optional(),
});

export const UserScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.UserScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => UserScalarWhereWithAggregatesInputSchema), z.lazy(() => UserScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserScalarWhereWithAggregatesInputSchema), z.lazy(() => UserScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  username: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  email: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string() ]).optional().nullable(),
  password_hash: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  role: z.union([ z.lazy(() => EnumRoleWithAggregatesFilterSchema), z.lazy(() => RoleSchema) ]).optional(),
  display_name: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  bio: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  avatar_initials: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  avatar_color: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  avatar_url: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string() ]).optional().nullable(),
  email_verified: z.union([ z.lazy(() => BoolWithAggregatesFilterSchema), z.boolean() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const ProjectWhereInputSchema: z.ZodType<Prisma.ProjectWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ProjectWhereInputSchema), z.lazy(() => ProjectWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ProjectWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ProjectWhereInputSchema), z.lazy(() => ProjectWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  author_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  description: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  category: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  tags: z.lazy(() => StringNullableListFilterSchema).optional(),
  testing_slots: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  url: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  idea: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  is_liked: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  status_signed: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  author: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  likes: z.lazy(() => LikeListRelationFilterSchema).optional(),
  comments: z.lazy(() => CommentListRelationFilterSchema).optional(),
  attachments: z.lazy(() => AttachmentListRelationFilterSchema).optional(),
  applications: z.lazy(() => ApplicationListRelationFilterSchema).optional(),
  reviews: z.lazy(() => ReviewListRelationFilterSchema).optional(),
});

export const ProjectOrderByWithRelationInputSchema: z.ZodType<Prisma.ProjectOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  author_id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  category: z.lazy(() => SortOrderSchema).optional(),
  tags: z.lazy(() => SortOrderSchema).optional(),
  testing_slots: z.lazy(() => SortOrderSchema).optional(),
  url: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  idea: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  is_liked: z.lazy(() => SortOrderSchema).optional(),
  status_signed: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  author: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
  likes: z.lazy(() => LikeOrderByRelationAggregateInputSchema).optional(),
  comments: z.lazy(() => CommentOrderByRelationAggregateInputSchema).optional(),
  attachments: z.lazy(() => AttachmentOrderByRelationAggregateInputSchema).optional(),
  applications: z.lazy(() => ApplicationOrderByRelationAggregateInputSchema).optional(),
  reviews: z.lazy(() => ReviewOrderByRelationAggregateInputSchema).optional(),
});

export const ProjectWhereUniqueInputSchema: z.ZodType<Prisma.ProjectWhereUniqueInput> = z.object({
  id: z.string(),
})
.and(z.strictObject({
  id: z.string().optional(),
  AND: z.union([ z.lazy(() => ProjectWhereInputSchema), z.lazy(() => ProjectWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ProjectWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ProjectWhereInputSchema), z.lazy(() => ProjectWhereInputSchema).array() ]).optional(),
  author_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  description: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  category: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  tags: z.lazy(() => StringNullableListFilterSchema).optional(),
  testing_slots: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  url: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  idea: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  is_liked: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  status_signed: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  author: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  likes: z.lazy(() => LikeListRelationFilterSchema).optional(),
  comments: z.lazy(() => CommentListRelationFilterSchema).optional(),
  attachments: z.lazy(() => AttachmentListRelationFilterSchema).optional(),
  applications: z.lazy(() => ApplicationListRelationFilterSchema).optional(),
  reviews: z.lazy(() => ReviewListRelationFilterSchema).optional(),
}));

export const ProjectOrderByWithAggregationInputSchema: z.ZodType<Prisma.ProjectOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  author_id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  category: z.lazy(() => SortOrderSchema).optional(),
  tags: z.lazy(() => SortOrderSchema).optional(),
  testing_slots: z.lazy(() => SortOrderSchema).optional(),
  url: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  idea: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  is_liked: z.lazy(() => SortOrderSchema).optional(),
  status_signed: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => ProjectCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => ProjectAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => ProjectMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => ProjectMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => ProjectSumOrderByAggregateInputSchema).optional(),
});

export const ProjectScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.ProjectScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ProjectScalarWhereWithAggregatesInputSchema), z.lazy(() => ProjectScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => ProjectScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ProjectScalarWhereWithAggregatesInputSchema), z.lazy(() => ProjectScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  author_id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  title: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  description: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  category: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  tags: z.lazy(() => StringNullableListFilterSchema).optional(),
  testing_slots: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  url: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string() ]).optional().nullable(),
  idea: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string() ]).optional().nullable(),
  is_liked: z.union([ z.lazy(() => BoolWithAggregatesFilterSchema), z.boolean() ]).optional(),
  status_signed: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const LikeWhereInputSchema: z.ZodType<Prisma.LikeWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => LikeWhereInputSchema), z.lazy(() => LikeWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => LikeWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => LikeWhereInputSchema), z.lazy(() => LikeWhereInputSchema).array() ]).optional(),
  user_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  user: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  project: z.union([ z.lazy(() => ProjectRelationFilterSchema), z.lazy(() => ProjectWhereInputSchema) ]).optional(),
});

export const LikeOrderByWithRelationInputSchema: z.ZodType<Prisma.LikeOrderByWithRelationInput> = z.strictObject({
  user_id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  user: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
  project: z.lazy(() => ProjectOrderByWithRelationInputSchema).optional(),
});

export const LikeWhereUniqueInputSchema: z.ZodType<Prisma.LikeWhereUniqueInput> = z.object({
  user_id_project_id: z.lazy(() => LikeUser_idProject_idCompoundUniqueInputSchema),
})
.and(z.strictObject({
  user_id_project_id: z.lazy(() => LikeUser_idProject_idCompoundUniqueInputSchema).optional(),
  AND: z.union([ z.lazy(() => LikeWhereInputSchema), z.lazy(() => LikeWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => LikeWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => LikeWhereInputSchema), z.lazy(() => LikeWhereInputSchema).array() ]).optional(),
  user_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  user: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  project: z.union([ z.lazy(() => ProjectRelationFilterSchema), z.lazy(() => ProjectWhereInputSchema) ]).optional(),
}));

export const LikeOrderByWithAggregationInputSchema: z.ZodType<Prisma.LikeOrderByWithAggregationInput> = z.strictObject({
  user_id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => LikeCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => LikeMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => LikeMinOrderByAggregateInputSchema).optional(),
});

export const LikeScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.LikeScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => LikeScalarWhereWithAggregatesInputSchema), z.lazy(() => LikeScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => LikeScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => LikeScalarWhereWithAggregatesInputSchema), z.lazy(() => LikeScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  user_id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const CommentWhereInputSchema: z.ZodType<Prisma.CommentWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => CommentWhereInputSchema), z.lazy(() => CommentWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => CommentWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => CommentWhereInputSchema), z.lazy(() => CommentWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  author_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  text: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  project: z.union([ z.lazy(() => ProjectRelationFilterSchema), z.lazy(() => ProjectWhereInputSchema) ]).optional(),
  author: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
});

export const CommentOrderByWithRelationInputSchema: z.ZodType<Prisma.CommentOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  author_id: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  project: z.lazy(() => ProjectOrderByWithRelationInputSchema).optional(),
  author: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
});

export const CommentWhereUniqueInputSchema: z.ZodType<Prisma.CommentWhereUniqueInput> = z.object({
  id: z.string(),
})
.and(z.strictObject({
  id: z.string().optional(),
  AND: z.union([ z.lazy(() => CommentWhereInputSchema), z.lazy(() => CommentWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => CommentWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => CommentWhereInputSchema), z.lazy(() => CommentWhereInputSchema).array() ]).optional(),
  project_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  author_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  text: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  project: z.union([ z.lazy(() => ProjectRelationFilterSchema), z.lazy(() => ProjectWhereInputSchema) ]).optional(),
  author: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
}));

export const CommentOrderByWithAggregationInputSchema: z.ZodType<Prisma.CommentOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  author_id: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => CommentCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => CommentMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => CommentMinOrderByAggregateInputSchema).optional(),
});

export const CommentScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.CommentScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => CommentScalarWhereWithAggregatesInputSchema), z.lazy(() => CommentScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => CommentScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => CommentScalarWhereWithAggregatesInputSchema), z.lazy(() => CommentScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  author_id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  text: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const AttachmentWhereInputSchema: z.ZodType<Prisma.AttachmentWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => AttachmentWhereInputSchema), z.lazy(() => AttachmentWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => AttachmentWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => AttachmentWhereInputSchema), z.lazy(() => AttachmentWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  url: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  type: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  project: z.union([ z.lazy(() => ProjectRelationFilterSchema), z.lazy(() => ProjectWhereInputSchema) ]).optional(),
});

export const AttachmentOrderByWithRelationInputSchema: z.ZodType<Prisma.AttachmentOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  project: z.lazy(() => ProjectOrderByWithRelationInputSchema).optional(),
});

export const AttachmentWhereUniqueInputSchema: z.ZodType<Prisma.AttachmentWhereUniqueInput> = z.object({
  id: z.string(),
})
.and(z.strictObject({
  id: z.string().optional(),
  AND: z.union([ z.lazy(() => AttachmentWhereInputSchema), z.lazy(() => AttachmentWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => AttachmentWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => AttachmentWhereInputSchema), z.lazy(() => AttachmentWhereInputSchema).array() ]).optional(),
  project_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  url: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  type: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  project: z.union([ z.lazy(() => ProjectRelationFilterSchema), z.lazy(() => ProjectWhereInputSchema) ]).optional(),
}));

export const AttachmentOrderByWithAggregationInputSchema: z.ZodType<Prisma.AttachmentOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => AttachmentCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => AttachmentMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => AttachmentMinOrderByAggregateInputSchema).optional(),
});

export const AttachmentScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.AttachmentScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => AttachmentScalarWhereWithAggregatesInputSchema), z.lazy(() => AttachmentScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => AttachmentScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => AttachmentScalarWhereWithAggregatesInputSchema), z.lazy(() => AttachmentScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  url: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  type: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const ApplicationWhereInputSchema: z.ZodType<Prisma.ApplicationWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ApplicationWhereInputSchema), z.lazy(() => ApplicationWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ApplicationWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ApplicationWhereInputSchema), z.lazy(() => ApplicationWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  applicant_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  experience: z.union([ z.lazy(() => EnumExperienceFilterSchema), z.lazy(() => ExperienceSchema) ]).optional(),
  comment: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  status: z.union([ z.lazy(() => EnumApplicationStatusFilterSchema), z.lazy(() => ApplicationStatusSchema) ]).optional(),
  applied_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  project: z.union([ z.lazy(() => ProjectRelationFilterSchema), z.lazy(() => ProjectWhereInputSchema) ]).optional(),
  applicant: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
});

export const ApplicationOrderByWithRelationInputSchema: z.ZodType<Prisma.ApplicationOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  applicant_id: z.lazy(() => SortOrderSchema).optional(),
  experience: z.lazy(() => SortOrderSchema).optional(),
  comment: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  applied_at: z.lazy(() => SortOrderSchema).optional(),
  project: z.lazy(() => ProjectOrderByWithRelationInputSchema).optional(),
  applicant: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
});

export const ApplicationWhereUniqueInputSchema: z.ZodType<Prisma.ApplicationWhereUniqueInput> = z.union([
  z.object({
    id: z.string(),
    project_id_applicant_id: z.lazy(() => ApplicationProject_idApplicant_idCompoundUniqueInputSchema),
  }),
  z.object({
    id: z.string(),
  }),
  z.object({
    project_id_applicant_id: z.lazy(() => ApplicationProject_idApplicant_idCompoundUniqueInputSchema),
  }),
])
.and(z.strictObject({
  id: z.string().optional(),
  project_id_applicant_id: z.lazy(() => ApplicationProject_idApplicant_idCompoundUniqueInputSchema).optional(),
  AND: z.union([ z.lazy(() => ApplicationWhereInputSchema), z.lazy(() => ApplicationWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ApplicationWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ApplicationWhereInputSchema), z.lazy(() => ApplicationWhereInputSchema).array() ]).optional(),
  project_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  applicant_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  experience: z.union([ z.lazy(() => EnumExperienceFilterSchema), z.lazy(() => ExperienceSchema) ]).optional(),
  comment: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  status: z.union([ z.lazy(() => EnumApplicationStatusFilterSchema), z.lazy(() => ApplicationStatusSchema) ]).optional(),
  applied_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  project: z.union([ z.lazy(() => ProjectRelationFilterSchema), z.lazy(() => ProjectWhereInputSchema) ]).optional(),
  applicant: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
}));

export const ApplicationOrderByWithAggregationInputSchema: z.ZodType<Prisma.ApplicationOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  applicant_id: z.lazy(() => SortOrderSchema).optional(),
  experience: z.lazy(() => SortOrderSchema).optional(),
  comment: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  applied_at: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => ApplicationCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => ApplicationMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => ApplicationMinOrderByAggregateInputSchema).optional(),
});

export const ApplicationScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.ApplicationScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ApplicationScalarWhereWithAggregatesInputSchema), z.lazy(() => ApplicationScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => ApplicationScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ApplicationScalarWhereWithAggregatesInputSchema), z.lazy(() => ApplicationScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  applicant_id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  experience: z.union([ z.lazy(() => EnumExperienceWithAggregatesFilterSchema), z.lazy(() => ExperienceSchema) ]).optional(),
  comment: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  status: z.union([ z.lazy(() => EnumApplicationStatusWithAggregatesFilterSchema), z.lazy(() => ApplicationStatusSchema) ]).optional(),
  applied_at: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const ReviewWhereInputSchema: z.ZodType<Prisma.ReviewWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ReviewWhereInputSchema), z.lazy(() => ReviewWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ReviewWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ReviewWhereInputSchema), z.lazy(() => ReviewWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  author_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  rating: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  text: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  project: z.union([ z.lazy(() => ProjectRelationFilterSchema), z.lazy(() => ProjectWhereInputSchema) ]).optional(),
  author: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
});

export const ReviewOrderByWithRelationInputSchema: z.ZodType<Prisma.ReviewOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  author_id: z.lazy(() => SortOrderSchema).optional(),
  rating: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  project: z.lazy(() => ProjectOrderByWithRelationInputSchema).optional(),
  author: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
});

export const ReviewWhereUniqueInputSchema: z.ZodType<Prisma.ReviewWhereUniqueInput> = z.object({
  id: z.string(),
})
.and(z.strictObject({
  id: z.string().optional(),
  AND: z.union([ z.lazy(() => ReviewWhereInputSchema), z.lazy(() => ReviewWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ReviewWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ReviewWhereInputSchema), z.lazy(() => ReviewWhereInputSchema).array() ]).optional(),
  project_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  author_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  rating: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  text: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  project: z.union([ z.lazy(() => ProjectRelationFilterSchema), z.lazy(() => ProjectWhereInputSchema) ]).optional(),
  author: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
}));

export const ReviewOrderByWithAggregationInputSchema: z.ZodType<Prisma.ReviewOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  author_id: z.lazy(() => SortOrderSchema).optional(),
  rating: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => ReviewCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => ReviewAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => ReviewMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => ReviewMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => ReviewSumOrderByAggregateInputSchema).optional(),
});

export const ReviewScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.ReviewScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ReviewScalarWhereWithAggregatesInputSchema), z.lazy(() => ReviewScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => ReviewScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ReviewScalarWhereWithAggregatesInputSchema), z.lazy(() => ReviewScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  author_id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  rating: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  text: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const ConversationWhereInputSchema: z.ZodType<Prisma.ConversationWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ConversationWhereInputSchema), z.lazy(() => ConversationWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ConversationWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ConversationWhereInputSchema), z.lazy(() => ConversationWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  participant_a_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  participant_b_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  last_message_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  participant_a: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  participant_b: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  messages: z.lazy(() => MessageListRelationFilterSchema).optional(),
});

export const ConversationOrderByWithRelationInputSchema: z.ZodType<Prisma.ConversationOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  participant_a_id: z.lazy(() => SortOrderSchema).optional(),
  participant_b_id: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  last_message_at: z.lazy(() => SortOrderSchema).optional(),
  participant_a: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
  participant_b: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
  messages: z.lazy(() => MessageOrderByRelationAggregateInputSchema).optional(),
});

export const ConversationWhereUniqueInputSchema: z.ZodType<Prisma.ConversationWhereUniqueInput> = z.union([
  z.object({
    id: z.string(),
    participant_a_id_participant_b_id: z.lazy(() => ConversationParticipant_a_idParticipant_b_idCompoundUniqueInputSchema),
  }),
  z.object({
    id: z.string(),
  }),
  z.object({
    participant_a_id_participant_b_id: z.lazy(() => ConversationParticipant_a_idParticipant_b_idCompoundUniqueInputSchema),
  }),
])
.and(z.strictObject({
  id: z.string().optional(),
  participant_a_id_participant_b_id: z.lazy(() => ConversationParticipant_a_idParticipant_b_idCompoundUniqueInputSchema).optional(),
  AND: z.union([ z.lazy(() => ConversationWhereInputSchema), z.lazy(() => ConversationWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ConversationWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ConversationWhereInputSchema), z.lazy(() => ConversationWhereInputSchema).array() ]).optional(),
  participant_a_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  participant_b_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  last_message_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  participant_a: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  participant_b: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
  messages: z.lazy(() => MessageListRelationFilterSchema).optional(),
}));

export const ConversationOrderByWithAggregationInputSchema: z.ZodType<Prisma.ConversationOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  participant_a_id: z.lazy(() => SortOrderSchema).optional(),
  participant_b_id: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  last_message_at: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => ConversationCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => ConversationMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => ConversationMinOrderByAggregateInputSchema).optional(),
});

export const ConversationScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.ConversationScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ConversationScalarWhereWithAggregatesInputSchema), z.lazy(() => ConversationScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => ConversationScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ConversationScalarWhereWithAggregatesInputSchema), z.lazy(() => ConversationScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  participant_a_id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  participant_b_id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  last_message_at: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const MessageWhereInputSchema: z.ZodType<Prisma.MessageWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => MessageWhereInputSchema), z.lazy(() => MessageWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => MessageWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => MessageWhereInputSchema), z.lazy(() => MessageWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  conversation_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  sender_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  text: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  read_at: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  conversation: z.union([ z.lazy(() => ConversationRelationFilterSchema), z.lazy(() => ConversationWhereInputSchema) ]).optional(),
  sender: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
});

export const MessageOrderByWithRelationInputSchema: z.ZodType<Prisma.MessageOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  conversation_id: z.lazy(() => SortOrderSchema).optional(),
  sender_id: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  read_at: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  conversation: z.lazy(() => ConversationOrderByWithRelationInputSchema).optional(),
  sender: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
});

export const MessageWhereUniqueInputSchema: z.ZodType<Prisma.MessageWhereUniqueInput> = z.object({
  id: z.string(),
})
.and(z.strictObject({
  id: z.string().optional(),
  AND: z.union([ z.lazy(() => MessageWhereInputSchema), z.lazy(() => MessageWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => MessageWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => MessageWhereInputSchema), z.lazy(() => MessageWhereInputSchema).array() ]).optional(),
  conversation_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  sender_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  text: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  read_at: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  conversation: z.union([ z.lazy(() => ConversationRelationFilterSchema), z.lazy(() => ConversationWhereInputSchema) ]).optional(),
  sender: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
}));

export const MessageOrderByWithAggregationInputSchema: z.ZodType<Prisma.MessageOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  conversation_id: z.lazy(() => SortOrderSchema).optional(),
  sender_id: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  read_at: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  _count: z.lazy(() => MessageCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => MessageMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => MessageMinOrderByAggregateInputSchema).optional(),
});

export const MessageScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.MessageScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => MessageScalarWhereWithAggregatesInputSchema), z.lazy(() => MessageScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => MessageScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => MessageScalarWhereWithAggregatesInputSchema), z.lazy(() => MessageScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  conversation_id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  sender_id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  text: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  read_at: z.union([ z.lazy(() => DateTimeNullableWithAggregatesFilterSchema), z.coerce.date() ]).optional().nullable(),
});

export const EmailTokenWhereInputSchema: z.ZodType<Prisma.EmailTokenWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => EmailTokenWhereInputSchema), z.lazy(() => EmailTokenWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => EmailTokenWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => EmailTokenWhereInputSchema), z.lazy(() => EmailTokenWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  user_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  token: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  type: z.union([ z.lazy(() => EnumEmailTokenTypeFilterSchema), z.lazy(() => EmailTokenTypeSchema) ]).optional(),
  new_email: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  expires_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  used_at: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  user: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
});

export const EmailTokenOrderByWithRelationInputSchema: z.ZodType<Prisma.EmailTokenOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  user_id: z.lazy(() => SortOrderSchema).optional(),
  token: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  new_email: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  expires_at: z.lazy(() => SortOrderSchema).optional(),
  used_at: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  user: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
});

export const EmailTokenWhereUniqueInputSchema: z.ZodType<Prisma.EmailTokenWhereUniqueInput> = z.union([
  z.object({
    id: z.string(),
    token: z.string(),
  }),
  z.object({
    id: z.string(),
  }),
  z.object({
    token: z.string(),
  }),
])
.and(z.strictObject({
  id: z.string().optional(),
  token: z.string().optional(),
  AND: z.union([ z.lazy(() => EmailTokenWhereInputSchema), z.lazy(() => EmailTokenWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => EmailTokenWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => EmailTokenWhereInputSchema), z.lazy(() => EmailTokenWhereInputSchema).array() ]).optional(),
  user_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  type: z.union([ z.lazy(() => EnumEmailTokenTypeFilterSchema), z.lazy(() => EmailTokenTypeSchema) ]).optional(),
  new_email: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  expires_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  used_at: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  user: z.union([ z.lazy(() => UserRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional(),
}));

export const EmailTokenOrderByWithAggregationInputSchema: z.ZodType<Prisma.EmailTokenOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  user_id: z.lazy(() => SortOrderSchema).optional(),
  token: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  new_email: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  expires_at: z.lazy(() => SortOrderSchema).optional(),
  used_at: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  _count: z.lazy(() => EmailTokenCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => EmailTokenMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => EmailTokenMinOrderByAggregateInputSchema).optional(),
});

export const EmailTokenScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.EmailTokenScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => EmailTokenScalarWhereWithAggregatesInputSchema), z.lazy(() => EmailTokenScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => EmailTokenScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => EmailTokenScalarWhereWithAggregatesInputSchema), z.lazy(() => EmailTokenScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  user_id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  token: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  type: z.union([ z.lazy(() => EnumEmailTokenTypeWithAggregatesFilterSchema), z.lazy(() => EmailTokenTypeSchema) ]).optional(),
  new_email: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string() ]).optional().nullable(),
  expires_at: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  used_at: z.union([ z.lazy(() => DateTimeNullableWithAggregatesFilterSchema), z.coerce.date() ]).optional().nullable(),
});

export const UserCreateInputSchema: z.ZodType<Prisma.UserCreateInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserUncheckedCreateInputSchema: z.ZodType<Prisma.UserUncheckedCreateInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserUpdateInputSchema: z.ZodType<Prisma.UserUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const UserUncheckedUpdateInputSchema: z.ZodType<Prisma.UserUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const UserCreateManyInputSchema: z.ZodType<Prisma.UserCreateManyInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
});

export const UserUpdateManyMutationInputSchema: z.ZodType<Prisma.UserUpdateManyMutationInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const UserUncheckedUpdateManyInputSchema: z.ZodType<Prisma.UserUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ProjectCreateInputSchema: z.ZodType<Prisma.ProjectCreateInput> = z.strictObject({
  id: z.string().optional(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
  author: z.lazy(() => UserCreateNestedOneWithoutProjectsInputSchema),
  likes: z.lazy(() => LikeCreateNestedManyWithoutProjectInputSchema).optional(),
  comments: z.lazy(() => CommentCreateNestedManyWithoutProjectInputSchema).optional(),
  attachments: z.lazy(() => AttachmentCreateNestedManyWithoutProjectInputSchema).optional(),
  applications: z.lazy(() => ApplicationCreateNestedManyWithoutProjectInputSchema).optional(),
  reviews: z.lazy(() => ReviewCreateNestedManyWithoutProjectInputSchema).optional(),
});

export const ProjectUncheckedCreateInputSchema: z.ZodType<Prisma.ProjectUncheckedCreateInput> = z.strictObject({
  id: z.string().optional(),
  author_id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
  likes: z.lazy(() => LikeUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
});

export const ProjectUpdateInputSchema: z.ZodType<Prisma.ProjectUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  author: z.lazy(() => UserUpdateOneRequiredWithoutProjectsNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUpdateManyWithoutProjectNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUpdateManyWithoutProjectNestedInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUpdateManyWithoutProjectNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUpdateManyWithoutProjectNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUpdateManyWithoutProjectNestedInputSchema).optional(),
});

export const ProjectUncheckedUpdateInputSchema: z.ZodType<Prisma.ProjectUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  author_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  likes: z.lazy(() => LikeUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
});

export const ProjectCreateManyInputSchema: z.ZodType<Prisma.ProjectCreateManyInput> = z.strictObject({
  id: z.string().optional(),
  author_id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
});

export const ProjectUpdateManyMutationInputSchema: z.ZodType<Prisma.ProjectUpdateManyMutationInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ProjectUncheckedUpdateManyInputSchema: z.ZodType<Prisma.ProjectUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  author_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const LikeCreateInputSchema: z.ZodType<Prisma.LikeCreateInput> = z.strictObject({
  created_at: z.coerce.date().optional(),
  user: z.lazy(() => UserCreateNestedOneWithoutLikesInputSchema),
  project: z.lazy(() => ProjectCreateNestedOneWithoutLikesInputSchema),
});

export const LikeUncheckedCreateInputSchema: z.ZodType<Prisma.LikeUncheckedCreateInput> = z.strictObject({
  user_id: z.string(),
  project_id: z.string(),
  created_at: z.coerce.date().optional(),
});

export const LikeUpdateInputSchema: z.ZodType<Prisma.LikeUpdateInput> = z.strictObject({
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutLikesNestedInputSchema).optional(),
  project: z.lazy(() => ProjectUpdateOneRequiredWithoutLikesNestedInputSchema).optional(),
});

export const LikeUncheckedUpdateInputSchema: z.ZodType<Prisma.LikeUncheckedUpdateInput> = z.strictObject({
  user_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const LikeCreateManyInputSchema: z.ZodType<Prisma.LikeCreateManyInput> = z.strictObject({
  user_id: z.string(),
  project_id: z.string(),
  created_at: z.coerce.date().optional(),
});

export const LikeUpdateManyMutationInputSchema: z.ZodType<Prisma.LikeUpdateManyMutationInput> = z.strictObject({
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const LikeUncheckedUpdateManyInputSchema: z.ZodType<Prisma.LikeUncheckedUpdateManyInput> = z.strictObject({
  user_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const CommentCreateInputSchema: z.ZodType<Prisma.CommentCreateInput> = z.strictObject({
  id: z.string().optional(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
  project: z.lazy(() => ProjectCreateNestedOneWithoutCommentsInputSchema),
  author: z.lazy(() => UserCreateNestedOneWithoutCommentsInputSchema),
});

export const CommentUncheckedCreateInputSchema: z.ZodType<Prisma.CommentUncheckedCreateInput> = z.strictObject({
  id: z.string().optional(),
  project_id: z.string(),
  author_id: z.string(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
});

export const CommentUpdateInputSchema: z.ZodType<Prisma.CommentUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  project: z.lazy(() => ProjectUpdateOneRequiredWithoutCommentsNestedInputSchema).optional(),
  author: z.lazy(() => UserUpdateOneRequiredWithoutCommentsNestedInputSchema).optional(),
});

export const CommentUncheckedUpdateInputSchema: z.ZodType<Prisma.CommentUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  author_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const CommentCreateManyInputSchema: z.ZodType<Prisma.CommentCreateManyInput> = z.strictObject({
  id: z.string().optional(),
  project_id: z.string(),
  author_id: z.string(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
});

export const CommentUpdateManyMutationInputSchema: z.ZodType<Prisma.CommentUpdateManyMutationInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const CommentUncheckedUpdateManyInputSchema: z.ZodType<Prisma.CommentUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  author_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const AttachmentCreateInputSchema: z.ZodType<Prisma.AttachmentCreateInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  url: z.string(),
  type: z.string(),
  created_at: z.coerce.date().optional(),
  project: z.lazy(() => ProjectCreateNestedOneWithoutAttachmentsInputSchema),
});

export const AttachmentUncheckedCreateInputSchema: z.ZodType<Prisma.AttachmentUncheckedCreateInput> = z.strictObject({
  id: z.string().optional(),
  project_id: z.string(),
  name: z.string(),
  url: z.string(),
  type: z.string(),
  created_at: z.coerce.date().optional(),
});

export const AttachmentUpdateInputSchema: z.ZodType<Prisma.AttachmentUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  project: z.lazy(() => ProjectUpdateOneRequiredWithoutAttachmentsNestedInputSchema).optional(),
});

export const AttachmentUncheckedUpdateInputSchema: z.ZodType<Prisma.AttachmentUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const AttachmentCreateManyInputSchema: z.ZodType<Prisma.AttachmentCreateManyInput> = z.strictObject({
  id: z.string().optional(),
  project_id: z.string(),
  name: z.string(),
  url: z.string(),
  type: z.string(),
  created_at: z.coerce.date().optional(),
});

export const AttachmentUpdateManyMutationInputSchema: z.ZodType<Prisma.AttachmentUpdateManyMutationInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const AttachmentUncheckedUpdateManyInputSchema: z.ZodType<Prisma.AttachmentUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ApplicationCreateInputSchema: z.ZodType<Prisma.ApplicationCreateInput> = z.strictObject({
  id: z.string().optional(),
  experience: z.lazy(() => ExperienceSchema),
  comment: z.string(),
  status: z.lazy(() => ApplicationStatusSchema).optional(),
  applied_at: z.coerce.date().optional(),
  project: z.lazy(() => ProjectCreateNestedOneWithoutApplicationsInputSchema),
  applicant: z.lazy(() => UserCreateNestedOneWithoutApplicationsInputSchema),
});

export const ApplicationUncheckedCreateInputSchema: z.ZodType<Prisma.ApplicationUncheckedCreateInput> = z.strictObject({
  id: z.string().optional(),
  project_id: z.string(),
  applicant_id: z.string(),
  experience: z.lazy(() => ExperienceSchema),
  comment: z.string(),
  status: z.lazy(() => ApplicationStatusSchema).optional(),
  applied_at: z.coerce.date().optional(),
});

export const ApplicationUpdateInputSchema: z.ZodType<Prisma.ApplicationUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  experience: z.union([ z.lazy(() => ExperienceSchema), z.lazy(() => EnumExperienceFieldUpdateOperationsInputSchema) ]).optional(),
  comment: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => ApplicationStatusSchema), z.lazy(() => EnumApplicationStatusFieldUpdateOperationsInputSchema) ]).optional(),
  applied_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  project: z.lazy(() => ProjectUpdateOneRequiredWithoutApplicationsNestedInputSchema).optional(),
  applicant: z.lazy(() => UserUpdateOneRequiredWithoutApplicationsNestedInputSchema).optional(),
});

export const ApplicationUncheckedUpdateInputSchema: z.ZodType<Prisma.ApplicationUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  applicant_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  experience: z.union([ z.lazy(() => ExperienceSchema), z.lazy(() => EnumExperienceFieldUpdateOperationsInputSchema) ]).optional(),
  comment: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => ApplicationStatusSchema), z.lazy(() => EnumApplicationStatusFieldUpdateOperationsInputSchema) ]).optional(),
  applied_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ApplicationCreateManyInputSchema: z.ZodType<Prisma.ApplicationCreateManyInput> = z.strictObject({
  id: z.string().optional(),
  project_id: z.string(),
  applicant_id: z.string(),
  experience: z.lazy(() => ExperienceSchema),
  comment: z.string(),
  status: z.lazy(() => ApplicationStatusSchema).optional(),
  applied_at: z.coerce.date().optional(),
});

export const ApplicationUpdateManyMutationInputSchema: z.ZodType<Prisma.ApplicationUpdateManyMutationInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  experience: z.union([ z.lazy(() => ExperienceSchema), z.lazy(() => EnumExperienceFieldUpdateOperationsInputSchema) ]).optional(),
  comment: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => ApplicationStatusSchema), z.lazy(() => EnumApplicationStatusFieldUpdateOperationsInputSchema) ]).optional(),
  applied_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ApplicationUncheckedUpdateManyInputSchema: z.ZodType<Prisma.ApplicationUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  applicant_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  experience: z.union([ z.lazy(() => ExperienceSchema), z.lazy(() => EnumExperienceFieldUpdateOperationsInputSchema) ]).optional(),
  comment: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => ApplicationStatusSchema), z.lazy(() => EnumApplicationStatusFieldUpdateOperationsInputSchema) ]).optional(),
  applied_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ReviewCreateInputSchema: z.ZodType<Prisma.ReviewCreateInput> = z.strictObject({
  id: z.string().optional(),
  rating: z.number().int(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
  project: z.lazy(() => ProjectCreateNestedOneWithoutReviewsInputSchema),
  author: z.lazy(() => UserCreateNestedOneWithoutReviewsInputSchema),
});

export const ReviewUncheckedCreateInputSchema: z.ZodType<Prisma.ReviewUncheckedCreateInput> = z.strictObject({
  id: z.string().optional(),
  project_id: z.string(),
  author_id: z.string(),
  rating: z.number().int(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
});

export const ReviewUpdateInputSchema: z.ZodType<Prisma.ReviewUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  rating: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  project: z.lazy(() => ProjectUpdateOneRequiredWithoutReviewsNestedInputSchema).optional(),
  author: z.lazy(() => UserUpdateOneRequiredWithoutReviewsNestedInputSchema).optional(),
});

export const ReviewUncheckedUpdateInputSchema: z.ZodType<Prisma.ReviewUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  author_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  rating: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ReviewCreateManyInputSchema: z.ZodType<Prisma.ReviewCreateManyInput> = z.strictObject({
  id: z.string().optional(),
  project_id: z.string(),
  author_id: z.string(),
  rating: z.number().int(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
});

export const ReviewUpdateManyMutationInputSchema: z.ZodType<Prisma.ReviewUpdateManyMutationInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  rating: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ReviewUncheckedUpdateManyInputSchema: z.ZodType<Prisma.ReviewUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  author_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  rating: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ConversationCreateInputSchema: z.ZodType<Prisma.ConversationCreateInput> = z.strictObject({
  id: z.string().optional(),
  created_at: z.coerce.date().optional(),
  last_message_at: z.coerce.date().optional(),
  participant_a: z.lazy(() => UserCreateNestedOneWithoutConversations_as_aInputSchema),
  participant_b: z.lazy(() => UserCreateNestedOneWithoutConversations_as_bInputSchema),
  messages: z.lazy(() => MessageCreateNestedManyWithoutConversationInputSchema).optional(),
});

export const ConversationUncheckedCreateInputSchema: z.ZodType<Prisma.ConversationUncheckedCreateInput> = z.strictObject({
  id: z.string().optional(),
  participant_a_id: z.string(),
  participant_b_id: z.string(),
  created_at: z.coerce.date().optional(),
  last_message_at: z.coerce.date().optional(),
  messages: z.lazy(() => MessageUncheckedCreateNestedManyWithoutConversationInputSchema).optional(),
});

export const ConversationUpdateInputSchema: z.ZodType<Prisma.ConversationUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  last_message_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  participant_a: z.lazy(() => UserUpdateOneRequiredWithoutConversations_as_aNestedInputSchema).optional(),
  participant_b: z.lazy(() => UserUpdateOneRequiredWithoutConversations_as_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUpdateManyWithoutConversationNestedInputSchema).optional(),
});

export const ConversationUncheckedUpdateInputSchema: z.ZodType<Prisma.ConversationUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  participant_a_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  participant_b_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  last_message_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  messages: z.lazy(() => MessageUncheckedUpdateManyWithoutConversationNestedInputSchema).optional(),
});

export const ConversationCreateManyInputSchema: z.ZodType<Prisma.ConversationCreateManyInput> = z.strictObject({
  id: z.string().optional(),
  participant_a_id: z.string(),
  participant_b_id: z.string(),
  created_at: z.coerce.date().optional(),
  last_message_at: z.coerce.date().optional(),
});

export const ConversationUpdateManyMutationInputSchema: z.ZodType<Prisma.ConversationUpdateManyMutationInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  last_message_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ConversationUncheckedUpdateManyInputSchema: z.ZodType<Prisma.ConversationUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  participant_a_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  participant_b_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  last_message_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const MessageCreateInputSchema: z.ZodType<Prisma.MessageCreateInput> = z.strictObject({
  id: z.string().optional(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
  read_at: z.coerce.date().optional().nullable(),
  conversation: z.lazy(() => ConversationCreateNestedOneWithoutMessagesInputSchema),
  sender: z.lazy(() => UserCreateNestedOneWithoutMessagesInputSchema),
});

export const MessageUncheckedCreateInputSchema: z.ZodType<Prisma.MessageUncheckedCreateInput> = z.strictObject({
  id: z.string().optional(),
  conversation_id: z.string(),
  sender_id: z.string(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
  read_at: z.coerce.date().optional().nullable(),
});

export const MessageUpdateInputSchema: z.ZodType<Prisma.MessageUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  read_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  conversation: z.lazy(() => ConversationUpdateOneRequiredWithoutMessagesNestedInputSchema).optional(),
  sender: z.lazy(() => UserUpdateOneRequiredWithoutMessagesNestedInputSchema).optional(),
});

export const MessageUncheckedUpdateInputSchema: z.ZodType<Prisma.MessageUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  conversation_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  sender_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  read_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const MessageCreateManyInputSchema: z.ZodType<Prisma.MessageCreateManyInput> = z.strictObject({
  id: z.string().optional(),
  conversation_id: z.string(),
  sender_id: z.string(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
  read_at: z.coerce.date().optional().nullable(),
});

export const MessageUpdateManyMutationInputSchema: z.ZodType<Prisma.MessageUpdateManyMutationInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  read_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const MessageUncheckedUpdateManyInputSchema: z.ZodType<Prisma.MessageUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  conversation_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  sender_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  read_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const EmailTokenCreateInputSchema: z.ZodType<Prisma.EmailTokenCreateInput> = z.strictObject({
  id: z.string().optional(),
  token: z.string(),
  type: z.lazy(() => EmailTokenTypeSchema),
  new_email: z.string().optional().nullable(),
  expires_at: z.coerce.date(),
  used_at: z.coerce.date().optional().nullable(),
  user: z.lazy(() => UserCreateNestedOneWithoutEmail_tokensInputSchema),
});

export const EmailTokenUncheckedCreateInputSchema: z.ZodType<Prisma.EmailTokenUncheckedCreateInput> = z.strictObject({
  id: z.string().optional(),
  user_id: z.string(),
  token: z.string(),
  type: z.lazy(() => EmailTokenTypeSchema),
  new_email: z.string().optional().nullable(),
  expires_at: z.coerce.date(),
  used_at: z.coerce.date().optional().nullable(),
});

export const EmailTokenUpdateInputSchema: z.ZodType<Prisma.EmailTokenUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  token: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.lazy(() => EmailTokenTypeSchema), z.lazy(() => EnumEmailTokenTypeFieldUpdateOperationsInputSchema) ]).optional(),
  new_email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  expires_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  used_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutEmail_tokensNestedInputSchema).optional(),
});

export const EmailTokenUncheckedUpdateInputSchema: z.ZodType<Prisma.EmailTokenUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  user_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  token: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.lazy(() => EmailTokenTypeSchema), z.lazy(() => EnumEmailTokenTypeFieldUpdateOperationsInputSchema) ]).optional(),
  new_email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  expires_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  used_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const EmailTokenCreateManyInputSchema: z.ZodType<Prisma.EmailTokenCreateManyInput> = z.strictObject({
  id: z.string().optional(),
  user_id: z.string(),
  token: z.string(),
  type: z.lazy(() => EmailTokenTypeSchema),
  new_email: z.string().optional().nullable(),
  expires_at: z.coerce.date(),
  used_at: z.coerce.date().optional().nullable(),
});

export const EmailTokenUpdateManyMutationInputSchema: z.ZodType<Prisma.EmailTokenUpdateManyMutationInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  token: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.lazy(() => EmailTokenTypeSchema), z.lazy(() => EnumEmailTokenTypeFieldUpdateOperationsInputSchema) ]).optional(),
  new_email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  expires_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  used_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const EmailTokenUncheckedUpdateManyInputSchema: z.ZodType<Prisma.EmailTokenUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  user_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  token: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.lazy(() => EmailTokenTypeSchema), z.lazy(() => EnumEmailTokenTypeFieldUpdateOperationsInputSchema) ]).optional(),
  new_email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  expires_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  used_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const StringFilterSchema: z.ZodType<Prisma.StringFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringFilterSchema) ]).optional(),
});

export const StringNullableFilterSchema: z.ZodType<Prisma.StringNullableFilter> = z.strictObject({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringNullableFilterSchema) ]).optional().nullable(),
});

export const EnumRoleFilterSchema: z.ZodType<Prisma.EnumRoleFilter> = z.strictObject({
  equals: z.lazy(() => RoleSchema).optional(),
  in: z.lazy(() => RoleSchema).array().optional(),
  notIn: z.lazy(() => RoleSchema).array().optional(),
  not: z.union([ z.lazy(() => RoleSchema), z.lazy(() => NestedEnumRoleFilterSchema) ]).optional(),
});

export const BoolFilterSchema: z.ZodType<Prisma.BoolFilter> = z.strictObject({
  equals: z.boolean().optional(),
  not: z.union([ z.boolean(),z.lazy(() => NestedBoolFilterSchema) ]).optional(),
});

export const DateTimeFilterSchema: z.ZodType<Prisma.DateTimeFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeFilterSchema) ]).optional(),
});

export const ProjectListRelationFilterSchema: z.ZodType<Prisma.ProjectListRelationFilter> = z.strictObject({
  every: z.lazy(() => ProjectWhereInputSchema).optional(),
  some: z.lazy(() => ProjectWhereInputSchema).optional(),
  none: z.lazy(() => ProjectWhereInputSchema).optional(),
});

export const LikeListRelationFilterSchema: z.ZodType<Prisma.LikeListRelationFilter> = z.strictObject({
  every: z.lazy(() => LikeWhereInputSchema).optional(),
  some: z.lazy(() => LikeWhereInputSchema).optional(),
  none: z.lazy(() => LikeWhereInputSchema).optional(),
});

export const CommentListRelationFilterSchema: z.ZodType<Prisma.CommentListRelationFilter> = z.strictObject({
  every: z.lazy(() => CommentWhereInputSchema).optional(),
  some: z.lazy(() => CommentWhereInputSchema).optional(),
  none: z.lazy(() => CommentWhereInputSchema).optional(),
});

export const ApplicationListRelationFilterSchema: z.ZodType<Prisma.ApplicationListRelationFilter> = z.strictObject({
  every: z.lazy(() => ApplicationWhereInputSchema).optional(),
  some: z.lazy(() => ApplicationWhereInputSchema).optional(),
  none: z.lazy(() => ApplicationWhereInputSchema).optional(),
});

export const ReviewListRelationFilterSchema: z.ZodType<Prisma.ReviewListRelationFilter> = z.strictObject({
  every: z.lazy(() => ReviewWhereInputSchema).optional(),
  some: z.lazy(() => ReviewWhereInputSchema).optional(),
  none: z.lazy(() => ReviewWhereInputSchema).optional(),
});

export const EmailTokenListRelationFilterSchema: z.ZodType<Prisma.EmailTokenListRelationFilter> = z.strictObject({
  every: z.lazy(() => EmailTokenWhereInputSchema).optional(),
  some: z.lazy(() => EmailTokenWhereInputSchema).optional(),
  none: z.lazy(() => EmailTokenWhereInputSchema).optional(),
});

export const ConversationListRelationFilterSchema: z.ZodType<Prisma.ConversationListRelationFilter> = z.strictObject({
  every: z.lazy(() => ConversationWhereInputSchema).optional(),
  some: z.lazy(() => ConversationWhereInputSchema).optional(),
  none: z.lazy(() => ConversationWhereInputSchema).optional(),
});

export const MessageListRelationFilterSchema: z.ZodType<Prisma.MessageListRelationFilter> = z.strictObject({
  every: z.lazy(() => MessageWhereInputSchema).optional(),
  some: z.lazy(() => MessageWhereInputSchema).optional(),
  none: z.lazy(() => MessageWhereInputSchema).optional(),
});

export const SortOrderInputSchema: z.ZodType<Prisma.SortOrderInput> = z.strictObject({
  sort: z.lazy(() => SortOrderSchema),
  nulls: z.lazy(() => NullsOrderSchema).optional(),
});

export const ProjectOrderByRelationAggregateInputSchema: z.ZodType<Prisma.ProjectOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const LikeOrderByRelationAggregateInputSchema: z.ZodType<Prisma.LikeOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const CommentOrderByRelationAggregateInputSchema: z.ZodType<Prisma.CommentOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const ApplicationOrderByRelationAggregateInputSchema: z.ZodType<Prisma.ApplicationOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const ReviewOrderByRelationAggregateInputSchema: z.ZodType<Prisma.ReviewOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const EmailTokenOrderByRelationAggregateInputSchema: z.ZodType<Prisma.EmailTokenOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const ConversationOrderByRelationAggregateInputSchema: z.ZodType<Prisma.ConversationOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const MessageOrderByRelationAggregateInputSchema: z.ZodType<Prisma.MessageOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const UserCountOrderByAggregateInputSchema: z.ZodType<Prisma.UserCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  username: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  password_hash: z.lazy(() => SortOrderSchema).optional(),
  role: z.lazy(() => SortOrderSchema).optional(),
  display_name: z.lazy(() => SortOrderSchema).optional(),
  bio: z.lazy(() => SortOrderSchema).optional(),
  avatar_initials: z.lazy(() => SortOrderSchema).optional(),
  avatar_color: z.lazy(() => SortOrderSchema).optional(),
  avatar_url: z.lazy(() => SortOrderSchema).optional(),
  email_verified: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const UserMaxOrderByAggregateInputSchema: z.ZodType<Prisma.UserMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  username: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  password_hash: z.lazy(() => SortOrderSchema).optional(),
  role: z.lazy(() => SortOrderSchema).optional(),
  display_name: z.lazy(() => SortOrderSchema).optional(),
  bio: z.lazy(() => SortOrderSchema).optional(),
  avatar_initials: z.lazy(() => SortOrderSchema).optional(),
  avatar_color: z.lazy(() => SortOrderSchema).optional(),
  avatar_url: z.lazy(() => SortOrderSchema).optional(),
  email_verified: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const UserMinOrderByAggregateInputSchema: z.ZodType<Prisma.UserMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  username: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  password_hash: z.lazy(() => SortOrderSchema).optional(),
  role: z.lazy(() => SortOrderSchema).optional(),
  display_name: z.lazy(() => SortOrderSchema).optional(),
  bio: z.lazy(() => SortOrderSchema).optional(),
  avatar_initials: z.lazy(() => SortOrderSchema).optional(),
  avatar_color: z.lazy(() => SortOrderSchema).optional(),
  avatar_url: z.lazy(() => SortOrderSchema).optional(),
  email_verified: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const StringWithAggregatesFilterSchema: z.ZodType<Prisma.StringWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedStringFilterSchema).optional(),
  _max: z.lazy(() => NestedStringFilterSchema).optional(),
});

export const StringNullableWithAggregatesFilterSchema: z.ZodType<Prisma.StringNullableWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringNullableWithAggregatesFilterSchema) ]).optional().nullable(),
  _count: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _min: z.lazy(() => NestedStringNullableFilterSchema).optional(),
  _max: z.lazy(() => NestedStringNullableFilterSchema).optional(),
});

export const EnumRoleWithAggregatesFilterSchema: z.ZodType<Prisma.EnumRoleWithAggregatesFilter> = z.strictObject({
  equals: z.lazy(() => RoleSchema).optional(),
  in: z.lazy(() => RoleSchema).array().optional(),
  notIn: z.lazy(() => RoleSchema).array().optional(),
  not: z.union([ z.lazy(() => RoleSchema), z.lazy(() => NestedEnumRoleWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedEnumRoleFilterSchema).optional(),
  _max: z.lazy(() => NestedEnumRoleFilterSchema).optional(),
});

export const BoolWithAggregatesFilterSchema: z.ZodType<Prisma.BoolWithAggregatesFilter> = z.strictObject({
  equals: z.boolean().optional(),
  not: z.union([ z.boolean(),z.lazy(() => NestedBoolWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedBoolFilterSchema).optional(),
  _max: z.lazy(() => NestedBoolFilterSchema).optional(),
});

export const DateTimeWithAggregatesFilterSchema: z.ZodType<Prisma.DateTimeWithAggregatesFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeFilterSchema).optional(),
});

export const StringNullableListFilterSchema: z.ZodType<Prisma.StringNullableListFilter> = z.strictObject({
  equals: z.string().array().optional().nullable(),
  has: z.string().optional().nullable(),
  hasEvery: z.string().array().optional(),
  hasSome: z.string().array().optional(),
  isEmpty: z.boolean().optional(),
});

export const IntFilterSchema: z.ZodType<Prisma.IntFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntFilterSchema) ]).optional(),
});

export const UserRelationFilterSchema: z.ZodType<Prisma.UserRelationFilter> = z.strictObject({
  is: z.lazy(() => UserWhereInputSchema).optional(),
  isNot: z.lazy(() => UserWhereInputSchema).optional(),
});

export const AttachmentListRelationFilterSchema: z.ZodType<Prisma.AttachmentListRelationFilter> = z.strictObject({
  every: z.lazy(() => AttachmentWhereInputSchema).optional(),
  some: z.lazy(() => AttachmentWhereInputSchema).optional(),
  none: z.lazy(() => AttachmentWhereInputSchema).optional(),
});

export const AttachmentOrderByRelationAggregateInputSchema: z.ZodType<Prisma.AttachmentOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const ProjectCountOrderByAggregateInputSchema: z.ZodType<Prisma.ProjectCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  author_id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  category: z.lazy(() => SortOrderSchema).optional(),
  tags: z.lazy(() => SortOrderSchema).optional(),
  testing_slots: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  idea: z.lazy(() => SortOrderSchema).optional(),
  is_liked: z.lazy(() => SortOrderSchema).optional(),
  status_signed: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const ProjectAvgOrderByAggregateInputSchema: z.ZodType<Prisma.ProjectAvgOrderByAggregateInput> = z.strictObject({
  testing_slots: z.lazy(() => SortOrderSchema).optional(),
});

export const ProjectMaxOrderByAggregateInputSchema: z.ZodType<Prisma.ProjectMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  author_id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  category: z.lazy(() => SortOrderSchema).optional(),
  testing_slots: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  idea: z.lazy(() => SortOrderSchema).optional(),
  is_liked: z.lazy(() => SortOrderSchema).optional(),
  status_signed: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const ProjectMinOrderByAggregateInputSchema: z.ZodType<Prisma.ProjectMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  author_id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  category: z.lazy(() => SortOrderSchema).optional(),
  testing_slots: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  idea: z.lazy(() => SortOrderSchema).optional(),
  is_liked: z.lazy(() => SortOrderSchema).optional(),
  status_signed: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const ProjectSumOrderByAggregateInputSchema: z.ZodType<Prisma.ProjectSumOrderByAggregateInput> = z.strictObject({
  testing_slots: z.lazy(() => SortOrderSchema).optional(),
});

export const IntWithAggregatesFilterSchema: z.ZodType<Prisma.IntWithAggregatesFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _avg: z.lazy(() => NestedFloatFilterSchema).optional(),
  _sum: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedIntFilterSchema).optional(),
  _max: z.lazy(() => NestedIntFilterSchema).optional(),
});

export const ProjectRelationFilterSchema: z.ZodType<Prisma.ProjectRelationFilter> = z.strictObject({
  is: z.lazy(() => ProjectWhereInputSchema).optional(),
  isNot: z.lazy(() => ProjectWhereInputSchema).optional(),
});

export const LikeUser_idProject_idCompoundUniqueInputSchema: z.ZodType<Prisma.LikeUser_idProject_idCompoundUniqueInput> = z.strictObject({
  user_id: z.string(),
  project_id: z.string(),
});

export const LikeCountOrderByAggregateInputSchema: z.ZodType<Prisma.LikeCountOrderByAggregateInput> = z.strictObject({
  user_id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const LikeMaxOrderByAggregateInputSchema: z.ZodType<Prisma.LikeMaxOrderByAggregateInput> = z.strictObject({
  user_id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const LikeMinOrderByAggregateInputSchema: z.ZodType<Prisma.LikeMinOrderByAggregateInput> = z.strictObject({
  user_id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const CommentCountOrderByAggregateInputSchema: z.ZodType<Prisma.CommentCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  author_id: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const CommentMaxOrderByAggregateInputSchema: z.ZodType<Prisma.CommentMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  author_id: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const CommentMinOrderByAggregateInputSchema: z.ZodType<Prisma.CommentMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  author_id: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const AttachmentCountOrderByAggregateInputSchema: z.ZodType<Prisma.AttachmentCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const AttachmentMaxOrderByAggregateInputSchema: z.ZodType<Prisma.AttachmentMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const AttachmentMinOrderByAggregateInputSchema: z.ZodType<Prisma.AttachmentMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  url: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const EnumExperienceFilterSchema: z.ZodType<Prisma.EnumExperienceFilter> = z.strictObject({
  equals: z.lazy(() => ExperienceSchema).optional(),
  in: z.lazy(() => ExperienceSchema).array().optional(),
  notIn: z.lazy(() => ExperienceSchema).array().optional(),
  not: z.union([ z.lazy(() => ExperienceSchema), z.lazy(() => NestedEnumExperienceFilterSchema) ]).optional(),
});

export const EnumApplicationStatusFilterSchema: z.ZodType<Prisma.EnumApplicationStatusFilter> = z.strictObject({
  equals: z.lazy(() => ApplicationStatusSchema).optional(),
  in: z.lazy(() => ApplicationStatusSchema).array().optional(),
  notIn: z.lazy(() => ApplicationStatusSchema).array().optional(),
  not: z.union([ z.lazy(() => ApplicationStatusSchema), z.lazy(() => NestedEnumApplicationStatusFilterSchema) ]).optional(),
});

export const ApplicationProject_idApplicant_idCompoundUniqueInputSchema: z.ZodType<Prisma.ApplicationProject_idApplicant_idCompoundUniqueInput> = z.strictObject({
  project_id: z.string(),
  applicant_id: z.string(),
});

export const ApplicationCountOrderByAggregateInputSchema: z.ZodType<Prisma.ApplicationCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  applicant_id: z.lazy(() => SortOrderSchema).optional(),
  experience: z.lazy(() => SortOrderSchema).optional(),
  comment: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  applied_at: z.lazy(() => SortOrderSchema).optional(),
});

export const ApplicationMaxOrderByAggregateInputSchema: z.ZodType<Prisma.ApplicationMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  applicant_id: z.lazy(() => SortOrderSchema).optional(),
  experience: z.lazy(() => SortOrderSchema).optional(),
  comment: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  applied_at: z.lazy(() => SortOrderSchema).optional(),
});

export const ApplicationMinOrderByAggregateInputSchema: z.ZodType<Prisma.ApplicationMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  applicant_id: z.lazy(() => SortOrderSchema).optional(),
  experience: z.lazy(() => SortOrderSchema).optional(),
  comment: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  applied_at: z.lazy(() => SortOrderSchema).optional(),
});

export const EnumExperienceWithAggregatesFilterSchema: z.ZodType<Prisma.EnumExperienceWithAggregatesFilter> = z.strictObject({
  equals: z.lazy(() => ExperienceSchema).optional(),
  in: z.lazy(() => ExperienceSchema).array().optional(),
  notIn: z.lazy(() => ExperienceSchema).array().optional(),
  not: z.union([ z.lazy(() => ExperienceSchema), z.lazy(() => NestedEnumExperienceWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedEnumExperienceFilterSchema).optional(),
  _max: z.lazy(() => NestedEnumExperienceFilterSchema).optional(),
});

export const EnumApplicationStatusWithAggregatesFilterSchema: z.ZodType<Prisma.EnumApplicationStatusWithAggregatesFilter> = z.strictObject({
  equals: z.lazy(() => ApplicationStatusSchema).optional(),
  in: z.lazy(() => ApplicationStatusSchema).array().optional(),
  notIn: z.lazy(() => ApplicationStatusSchema).array().optional(),
  not: z.union([ z.lazy(() => ApplicationStatusSchema), z.lazy(() => NestedEnumApplicationStatusWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedEnumApplicationStatusFilterSchema).optional(),
  _max: z.lazy(() => NestedEnumApplicationStatusFilterSchema).optional(),
});

export const ReviewCountOrderByAggregateInputSchema: z.ZodType<Prisma.ReviewCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  author_id: z.lazy(() => SortOrderSchema).optional(),
  rating: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const ReviewAvgOrderByAggregateInputSchema: z.ZodType<Prisma.ReviewAvgOrderByAggregateInput> = z.strictObject({
  rating: z.lazy(() => SortOrderSchema).optional(),
});

export const ReviewMaxOrderByAggregateInputSchema: z.ZodType<Prisma.ReviewMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  author_id: z.lazy(() => SortOrderSchema).optional(),
  rating: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const ReviewMinOrderByAggregateInputSchema: z.ZodType<Prisma.ReviewMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  project_id: z.lazy(() => SortOrderSchema).optional(),
  author_id: z.lazy(() => SortOrderSchema).optional(),
  rating: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
});

export const ReviewSumOrderByAggregateInputSchema: z.ZodType<Prisma.ReviewSumOrderByAggregateInput> = z.strictObject({
  rating: z.lazy(() => SortOrderSchema).optional(),
});

export const ConversationParticipant_a_idParticipant_b_idCompoundUniqueInputSchema: z.ZodType<Prisma.ConversationParticipant_a_idParticipant_b_idCompoundUniqueInput> = z.strictObject({
  participant_a_id: z.string(),
  participant_b_id: z.string(),
});

export const ConversationCountOrderByAggregateInputSchema: z.ZodType<Prisma.ConversationCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  participant_a_id: z.lazy(() => SortOrderSchema).optional(),
  participant_b_id: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  last_message_at: z.lazy(() => SortOrderSchema).optional(),
});

export const ConversationMaxOrderByAggregateInputSchema: z.ZodType<Prisma.ConversationMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  participant_a_id: z.lazy(() => SortOrderSchema).optional(),
  participant_b_id: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  last_message_at: z.lazy(() => SortOrderSchema).optional(),
});

export const ConversationMinOrderByAggregateInputSchema: z.ZodType<Prisma.ConversationMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  participant_a_id: z.lazy(() => SortOrderSchema).optional(),
  participant_b_id: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  last_message_at: z.lazy(() => SortOrderSchema).optional(),
});

export const DateTimeNullableFilterSchema: z.ZodType<Prisma.DateTimeNullableFilter> = z.strictObject({
  equals: z.coerce.date().optional().nullable(),
  in: z.coerce.date().array().optional().nullable(),
  notIn: z.coerce.date().array().optional().nullable(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeNullableFilterSchema) ]).optional().nullable(),
});

export const ConversationRelationFilterSchema: z.ZodType<Prisma.ConversationRelationFilter> = z.strictObject({
  is: z.lazy(() => ConversationWhereInputSchema).optional(),
  isNot: z.lazy(() => ConversationWhereInputSchema).optional(),
});

export const MessageCountOrderByAggregateInputSchema: z.ZodType<Prisma.MessageCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  conversation_id: z.lazy(() => SortOrderSchema).optional(),
  sender_id: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  read_at: z.lazy(() => SortOrderSchema).optional(),
});

export const MessageMaxOrderByAggregateInputSchema: z.ZodType<Prisma.MessageMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  conversation_id: z.lazy(() => SortOrderSchema).optional(),
  sender_id: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  read_at: z.lazy(() => SortOrderSchema).optional(),
});

export const MessageMinOrderByAggregateInputSchema: z.ZodType<Prisma.MessageMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  conversation_id: z.lazy(() => SortOrderSchema).optional(),
  sender_id: z.lazy(() => SortOrderSchema).optional(),
  text: z.lazy(() => SortOrderSchema).optional(),
  created_at: z.lazy(() => SortOrderSchema).optional(),
  read_at: z.lazy(() => SortOrderSchema).optional(),
});

export const DateTimeNullableWithAggregatesFilterSchema: z.ZodType<Prisma.DateTimeNullableWithAggregatesFilter> = z.strictObject({
  equals: z.coerce.date().optional().nullable(),
  in: z.coerce.date().array().optional().nullable(),
  notIn: z.coerce.date().array().optional().nullable(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeNullableWithAggregatesFilterSchema) ]).optional().nullable(),
  _count: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeNullableFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeNullableFilterSchema).optional(),
});

export const EnumEmailTokenTypeFilterSchema: z.ZodType<Prisma.EnumEmailTokenTypeFilter> = z.strictObject({
  equals: z.lazy(() => EmailTokenTypeSchema).optional(),
  in: z.lazy(() => EmailTokenTypeSchema).array().optional(),
  notIn: z.lazy(() => EmailTokenTypeSchema).array().optional(),
  not: z.union([ z.lazy(() => EmailTokenTypeSchema), z.lazy(() => NestedEnumEmailTokenTypeFilterSchema) ]).optional(),
});

export const EmailTokenCountOrderByAggregateInputSchema: z.ZodType<Prisma.EmailTokenCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  user_id: z.lazy(() => SortOrderSchema).optional(),
  token: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  new_email: z.lazy(() => SortOrderSchema).optional(),
  expires_at: z.lazy(() => SortOrderSchema).optional(),
  used_at: z.lazy(() => SortOrderSchema).optional(),
});

export const EmailTokenMaxOrderByAggregateInputSchema: z.ZodType<Prisma.EmailTokenMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  user_id: z.lazy(() => SortOrderSchema).optional(),
  token: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  new_email: z.lazy(() => SortOrderSchema).optional(),
  expires_at: z.lazy(() => SortOrderSchema).optional(),
  used_at: z.lazy(() => SortOrderSchema).optional(),
});

export const EmailTokenMinOrderByAggregateInputSchema: z.ZodType<Prisma.EmailTokenMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  user_id: z.lazy(() => SortOrderSchema).optional(),
  token: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  new_email: z.lazy(() => SortOrderSchema).optional(),
  expires_at: z.lazy(() => SortOrderSchema).optional(),
  used_at: z.lazy(() => SortOrderSchema).optional(),
});

export const EnumEmailTokenTypeWithAggregatesFilterSchema: z.ZodType<Prisma.EnumEmailTokenTypeWithAggregatesFilter> = z.strictObject({
  equals: z.lazy(() => EmailTokenTypeSchema).optional(),
  in: z.lazy(() => EmailTokenTypeSchema).array().optional(),
  notIn: z.lazy(() => EmailTokenTypeSchema).array().optional(),
  not: z.union([ z.lazy(() => EmailTokenTypeSchema), z.lazy(() => NestedEnumEmailTokenTypeWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedEnumEmailTokenTypeFilterSchema).optional(),
  _max: z.lazy(() => NestedEnumEmailTokenTypeFilterSchema).optional(),
});

export const ProjectCreateNestedManyWithoutAuthorInputSchema: z.ZodType<Prisma.ProjectCreateNestedManyWithoutAuthorInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProjectCreateWithoutAuthorInputSchema), z.lazy(() => ProjectCreateWithoutAuthorInputSchema).array(), z.lazy(() => ProjectUncheckedCreateWithoutAuthorInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutAuthorInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProjectCreateOrConnectWithoutAuthorInputSchema), z.lazy(() => ProjectCreateOrConnectWithoutAuthorInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ProjectCreateManyAuthorInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ProjectWhereUniqueInputSchema), z.lazy(() => ProjectWhereUniqueInputSchema).array() ]).optional(),
});

export const LikeCreateNestedManyWithoutUserInputSchema: z.ZodType<Prisma.LikeCreateNestedManyWithoutUserInput> = z.strictObject({
  create: z.union([ z.lazy(() => LikeCreateWithoutUserInputSchema), z.lazy(() => LikeCreateWithoutUserInputSchema).array(), z.lazy(() => LikeUncheckedCreateWithoutUserInputSchema), z.lazy(() => LikeUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => LikeCreateOrConnectWithoutUserInputSchema), z.lazy(() => LikeCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => LikeCreateManyUserInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
});

export const CommentCreateNestedManyWithoutAuthorInputSchema: z.ZodType<Prisma.CommentCreateNestedManyWithoutAuthorInput> = z.strictObject({
  create: z.union([ z.lazy(() => CommentCreateWithoutAuthorInputSchema), z.lazy(() => CommentCreateWithoutAuthorInputSchema).array(), z.lazy(() => CommentUncheckedCreateWithoutAuthorInputSchema), z.lazy(() => CommentUncheckedCreateWithoutAuthorInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => CommentCreateOrConnectWithoutAuthorInputSchema), z.lazy(() => CommentCreateOrConnectWithoutAuthorInputSchema).array() ]).optional(),
  createMany: z.lazy(() => CommentCreateManyAuthorInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
});

export const ApplicationCreateNestedManyWithoutApplicantInputSchema: z.ZodType<Prisma.ApplicationCreateNestedManyWithoutApplicantInput> = z.strictObject({
  create: z.union([ z.lazy(() => ApplicationCreateWithoutApplicantInputSchema), z.lazy(() => ApplicationCreateWithoutApplicantInputSchema).array(), z.lazy(() => ApplicationUncheckedCreateWithoutApplicantInputSchema), z.lazy(() => ApplicationUncheckedCreateWithoutApplicantInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ApplicationCreateOrConnectWithoutApplicantInputSchema), z.lazy(() => ApplicationCreateOrConnectWithoutApplicantInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ApplicationCreateManyApplicantInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
});

export const ReviewCreateNestedManyWithoutAuthorInputSchema: z.ZodType<Prisma.ReviewCreateNestedManyWithoutAuthorInput> = z.strictObject({
  create: z.union([ z.lazy(() => ReviewCreateWithoutAuthorInputSchema), z.lazy(() => ReviewCreateWithoutAuthorInputSchema).array(), z.lazy(() => ReviewUncheckedCreateWithoutAuthorInputSchema), z.lazy(() => ReviewUncheckedCreateWithoutAuthorInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ReviewCreateOrConnectWithoutAuthorInputSchema), z.lazy(() => ReviewCreateOrConnectWithoutAuthorInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ReviewCreateManyAuthorInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
});

export const EmailTokenCreateNestedManyWithoutUserInputSchema: z.ZodType<Prisma.EmailTokenCreateNestedManyWithoutUserInput> = z.strictObject({
  create: z.union([ z.lazy(() => EmailTokenCreateWithoutUserInputSchema), z.lazy(() => EmailTokenCreateWithoutUserInputSchema).array(), z.lazy(() => EmailTokenUncheckedCreateWithoutUserInputSchema), z.lazy(() => EmailTokenUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => EmailTokenCreateOrConnectWithoutUserInputSchema), z.lazy(() => EmailTokenCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => EmailTokenCreateManyUserInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => EmailTokenWhereUniqueInputSchema), z.lazy(() => EmailTokenWhereUniqueInputSchema).array() ]).optional(),
});

export const ConversationCreateNestedManyWithoutParticipant_aInputSchema: z.ZodType<Prisma.ConversationCreateNestedManyWithoutParticipant_aInput> = z.strictObject({
  create: z.union([ z.lazy(() => ConversationCreateWithoutParticipant_aInputSchema), z.lazy(() => ConversationCreateWithoutParticipant_aInputSchema).array(), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_aInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_aInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ConversationCreateOrConnectWithoutParticipant_aInputSchema), z.lazy(() => ConversationCreateOrConnectWithoutParticipant_aInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ConversationCreateManyParticipant_aInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
});

export const ConversationCreateNestedManyWithoutParticipant_bInputSchema: z.ZodType<Prisma.ConversationCreateNestedManyWithoutParticipant_bInput> = z.strictObject({
  create: z.union([ z.lazy(() => ConversationCreateWithoutParticipant_bInputSchema), z.lazy(() => ConversationCreateWithoutParticipant_bInputSchema).array(), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_bInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_bInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ConversationCreateOrConnectWithoutParticipant_bInputSchema), z.lazy(() => ConversationCreateOrConnectWithoutParticipant_bInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ConversationCreateManyParticipant_bInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
});

export const MessageCreateNestedManyWithoutSenderInputSchema: z.ZodType<Prisma.MessageCreateNestedManyWithoutSenderInput> = z.strictObject({
  create: z.union([ z.lazy(() => MessageCreateWithoutSenderInputSchema), z.lazy(() => MessageCreateWithoutSenderInputSchema).array(), z.lazy(() => MessageUncheckedCreateWithoutSenderInputSchema), z.lazy(() => MessageUncheckedCreateWithoutSenderInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => MessageCreateOrConnectWithoutSenderInputSchema), z.lazy(() => MessageCreateOrConnectWithoutSenderInputSchema).array() ]).optional(),
  createMany: z.lazy(() => MessageCreateManySenderInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
});

export const ProjectUncheckedCreateNestedManyWithoutAuthorInputSchema: z.ZodType<Prisma.ProjectUncheckedCreateNestedManyWithoutAuthorInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProjectCreateWithoutAuthorInputSchema), z.lazy(() => ProjectCreateWithoutAuthorInputSchema).array(), z.lazy(() => ProjectUncheckedCreateWithoutAuthorInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutAuthorInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProjectCreateOrConnectWithoutAuthorInputSchema), z.lazy(() => ProjectCreateOrConnectWithoutAuthorInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ProjectCreateManyAuthorInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ProjectWhereUniqueInputSchema), z.lazy(() => ProjectWhereUniqueInputSchema).array() ]).optional(),
});

export const LikeUncheckedCreateNestedManyWithoutUserInputSchema: z.ZodType<Prisma.LikeUncheckedCreateNestedManyWithoutUserInput> = z.strictObject({
  create: z.union([ z.lazy(() => LikeCreateWithoutUserInputSchema), z.lazy(() => LikeCreateWithoutUserInputSchema).array(), z.lazy(() => LikeUncheckedCreateWithoutUserInputSchema), z.lazy(() => LikeUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => LikeCreateOrConnectWithoutUserInputSchema), z.lazy(() => LikeCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => LikeCreateManyUserInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
});

export const CommentUncheckedCreateNestedManyWithoutAuthorInputSchema: z.ZodType<Prisma.CommentUncheckedCreateNestedManyWithoutAuthorInput> = z.strictObject({
  create: z.union([ z.lazy(() => CommentCreateWithoutAuthorInputSchema), z.lazy(() => CommentCreateWithoutAuthorInputSchema).array(), z.lazy(() => CommentUncheckedCreateWithoutAuthorInputSchema), z.lazy(() => CommentUncheckedCreateWithoutAuthorInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => CommentCreateOrConnectWithoutAuthorInputSchema), z.lazy(() => CommentCreateOrConnectWithoutAuthorInputSchema).array() ]).optional(),
  createMany: z.lazy(() => CommentCreateManyAuthorInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
});

export const ApplicationUncheckedCreateNestedManyWithoutApplicantInputSchema: z.ZodType<Prisma.ApplicationUncheckedCreateNestedManyWithoutApplicantInput> = z.strictObject({
  create: z.union([ z.lazy(() => ApplicationCreateWithoutApplicantInputSchema), z.lazy(() => ApplicationCreateWithoutApplicantInputSchema).array(), z.lazy(() => ApplicationUncheckedCreateWithoutApplicantInputSchema), z.lazy(() => ApplicationUncheckedCreateWithoutApplicantInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ApplicationCreateOrConnectWithoutApplicantInputSchema), z.lazy(() => ApplicationCreateOrConnectWithoutApplicantInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ApplicationCreateManyApplicantInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
});

export const ReviewUncheckedCreateNestedManyWithoutAuthorInputSchema: z.ZodType<Prisma.ReviewUncheckedCreateNestedManyWithoutAuthorInput> = z.strictObject({
  create: z.union([ z.lazy(() => ReviewCreateWithoutAuthorInputSchema), z.lazy(() => ReviewCreateWithoutAuthorInputSchema).array(), z.lazy(() => ReviewUncheckedCreateWithoutAuthorInputSchema), z.lazy(() => ReviewUncheckedCreateWithoutAuthorInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ReviewCreateOrConnectWithoutAuthorInputSchema), z.lazy(() => ReviewCreateOrConnectWithoutAuthorInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ReviewCreateManyAuthorInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
});

export const EmailTokenUncheckedCreateNestedManyWithoutUserInputSchema: z.ZodType<Prisma.EmailTokenUncheckedCreateNestedManyWithoutUserInput> = z.strictObject({
  create: z.union([ z.lazy(() => EmailTokenCreateWithoutUserInputSchema), z.lazy(() => EmailTokenCreateWithoutUserInputSchema).array(), z.lazy(() => EmailTokenUncheckedCreateWithoutUserInputSchema), z.lazy(() => EmailTokenUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => EmailTokenCreateOrConnectWithoutUserInputSchema), z.lazy(() => EmailTokenCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => EmailTokenCreateManyUserInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => EmailTokenWhereUniqueInputSchema), z.lazy(() => EmailTokenWhereUniqueInputSchema).array() ]).optional(),
});

export const ConversationUncheckedCreateNestedManyWithoutParticipant_aInputSchema: z.ZodType<Prisma.ConversationUncheckedCreateNestedManyWithoutParticipant_aInput> = z.strictObject({
  create: z.union([ z.lazy(() => ConversationCreateWithoutParticipant_aInputSchema), z.lazy(() => ConversationCreateWithoutParticipant_aInputSchema).array(), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_aInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_aInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ConversationCreateOrConnectWithoutParticipant_aInputSchema), z.lazy(() => ConversationCreateOrConnectWithoutParticipant_aInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ConversationCreateManyParticipant_aInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
});

export const ConversationUncheckedCreateNestedManyWithoutParticipant_bInputSchema: z.ZodType<Prisma.ConversationUncheckedCreateNestedManyWithoutParticipant_bInput> = z.strictObject({
  create: z.union([ z.lazy(() => ConversationCreateWithoutParticipant_bInputSchema), z.lazy(() => ConversationCreateWithoutParticipant_bInputSchema).array(), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_bInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_bInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ConversationCreateOrConnectWithoutParticipant_bInputSchema), z.lazy(() => ConversationCreateOrConnectWithoutParticipant_bInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ConversationCreateManyParticipant_bInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
});

export const MessageUncheckedCreateNestedManyWithoutSenderInputSchema: z.ZodType<Prisma.MessageUncheckedCreateNestedManyWithoutSenderInput> = z.strictObject({
  create: z.union([ z.lazy(() => MessageCreateWithoutSenderInputSchema), z.lazy(() => MessageCreateWithoutSenderInputSchema).array(), z.lazy(() => MessageUncheckedCreateWithoutSenderInputSchema), z.lazy(() => MessageUncheckedCreateWithoutSenderInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => MessageCreateOrConnectWithoutSenderInputSchema), z.lazy(() => MessageCreateOrConnectWithoutSenderInputSchema).array() ]).optional(),
  createMany: z.lazy(() => MessageCreateManySenderInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
});

export const StringFieldUpdateOperationsInputSchema: z.ZodType<Prisma.StringFieldUpdateOperationsInput> = z.strictObject({
  set: z.string().optional(),
});

export const NullableStringFieldUpdateOperationsInputSchema: z.ZodType<Prisma.NullableStringFieldUpdateOperationsInput> = z.strictObject({
  set: z.string().optional().nullable(),
});

export const EnumRoleFieldUpdateOperationsInputSchema: z.ZodType<Prisma.EnumRoleFieldUpdateOperationsInput> = z.strictObject({
  set: z.lazy(() => RoleSchema).optional(),
});

export const BoolFieldUpdateOperationsInputSchema: z.ZodType<Prisma.BoolFieldUpdateOperationsInput> = z.strictObject({
  set: z.boolean().optional(),
});

export const DateTimeFieldUpdateOperationsInputSchema: z.ZodType<Prisma.DateTimeFieldUpdateOperationsInput> = z.strictObject({
  set: z.coerce.date().optional(),
});

export const ProjectUpdateManyWithoutAuthorNestedInputSchema: z.ZodType<Prisma.ProjectUpdateManyWithoutAuthorNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProjectCreateWithoutAuthorInputSchema), z.lazy(() => ProjectCreateWithoutAuthorInputSchema).array(), z.lazy(() => ProjectUncheckedCreateWithoutAuthorInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutAuthorInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProjectCreateOrConnectWithoutAuthorInputSchema), z.lazy(() => ProjectCreateOrConnectWithoutAuthorInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ProjectUpsertWithWhereUniqueWithoutAuthorInputSchema), z.lazy(() => ProjectUpsertWithWhereUniqueWithoutAuthorInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ProjectCreateManyAuthorInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ProjectWhereUniqueInputSchema), z.lazy(() => ProjectWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ProjectWhereUniqueInputSchema), z.lazy(() => ProjectWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ProjectWhereUniqueInputSchema), z.lazy(() => ProjectWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ProjectWhereUniqueInputSchema), z.lazy(() => ProjectWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ProjectUpdateWithWhereUniqueWithoutAuthorInputSchema), z.lazy(() => ProjectUpdateWithWhereUniqueWithoutAuthorInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ProjectUpdateManyWithWhereWithoutAuthorInputSchema), z.lazy(() => ProjectUpdateManyWithWhereWithoutAuthorInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ProjectScalarWhereInputSchema), z.lazy(() => ProjectScalarWhereInputSchema).array() ]).optional(),
});

export const LikeUpdateManyWithoutUserNestedInputSchema: z.ZodType<Prisma.LikeUpdateManyWithoutUserNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => LikeCreateWithoutUserInputSchema), z.lazy(() => LikeCreateWithoutUserInputSchema).array(), z.lazy(() => LikeUncheckedCreateWithoutUserInputSchema), z.lazy(() => LikeUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => LikeCreateOrConnectWithoutUserInputSchema), z.lazy(() => LikeCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => LikeUpsertWithWhereUniqueWithoutUserInputSchema), z.lazy(() => LikeUpsertWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => LikeCreateManyUserInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => LikeUpdateWithWhereUniqueWithoutUserInputSchema), z.lazy(() => LikeUpdateWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => LikeUpdateManyWithWhereWithoutUserInputSchema), z.lazy(() => LikeUpdateManyWithWhereWithoutUserInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => LikeScalarWhereInputSchema), z.lazy(() => LikeScalarWhereInputSchema).array() ]).optional(),
});

export const CommentUpdateManyWithoutAuthorNestedInputSchema: z.ZodType<Prisma.CommentUpdateManyWithoutAuthorNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => CommentCreateWithoutAuthorInputSchema), z.lazy(() => CommentCreateWithoutAuthorInputSchema).array(), z.lazy(() => CommentUncheckedCreateWithoutAuthorInputSchema), z.lazy(() => CommentUncheckedCreateWithoutAuthorInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => CommentCreateOrConnectWithoutAuthorInputSchema), z.lazy(() => CommentCreateOrConnectWithoutAuthorInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => CommentUpsertWithWhereUniqueWithoutAuthorInputSchema), z.lazy(() => CommentUpsertWithWhereUniqueWithoutAuthorInputSchema).array() ]).optional(),
  createMany: z.lazy(() => CommentCreateManyAuthorInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => CommentUpdateWithWhereUniqueWithoutAuthorInputSchema), z.lazy(() => CommentUpdateWithWhereUniqueWithoutAuthorInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => CommentUpdateManyWithWhereWithoutAuthorInputSchema), z.lazy(() => CommentUpdateManyWithWhereWithoutAuthorInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => CommentScalarWhereInputSchema), z.lazy(() => CommentScalarWhereInputSchema).array() ]).optional(),
});

export const ApplicationUpdateManyWithoutApplicantNestedInputSchema: z.ZodType<Prisma.ApplicationUpdateManyWithoutApplicantNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ApplicationCreateWithoutApplicantInputSchema), z.lazy(() => ApplicationCreateWithoutApplicantInputSchema).array(), z.lazy(() => ApplicationUncheckedCreateWithoutApplicantInputSchema), z.lazy(() => ApplicationUncheckedCreateWithoutApplicantInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ApplicationCreateOrConnectWithoutApplicantInputSchema), z.lazy(() => ApplicationCreateOrConnectWithoutApplicantInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ApplicationUpsertWithWhereUniqueWithoutApplicantInputSchema), z.lazy(() => ApplicationUpsertWithWhereUniqueWithoutApplicantInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ApplicationCreateManyApplicantInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ApplicationUpdateWithWhereUniqueWithoutApplicantInputSchema), z.lazy(() => ApplicationUpdateWithWhereUniqueWithoutApplicantInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ApplicationUpdateManyWithWhereWithoutApplicantInputSchema), z.lazy(() => ApplicationUpdateManyWithWhereWithoutApplicantInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ApplicationScalarWhereInputSchema), z.lazy(() => ApplicationScalarWhereInputSchema).array() ]).optional(),
});

export const ReviewUpdateManyWithoutAuthorNestedInputSchema: z.ZodType<Prisma.ReviewUpdateManyWithoutAuthorNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ReviewCreateWithoutAuthorInputSchema), z.lazy(() => ReviewCreateWithoutAuthorInputSchema).array(), z.lazy(() => ReviewUncheckedCreateWithoutAuthorInputSchema), z.lazy(() => ReviewUncheckedCreateWithoutAuthorInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ReviewCreateOrConnectWithoutAuthorInputSchema), z.lazy(() => ReviewCreateOrConnectWithoutAuthorInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ReviewUpsertWithWhereUniqueWithoutAuthorInputSchema), z.lazy(() => ReviewUpsertWithWhereUniqueWithoutAuthorInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ReviewCreateManyAuthorInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ReviewUpdateWithWhereUniqueWithoutAuthorInputSchema), z.lazy(() => ReviewUpdateWithWhereUniqueWithoutAuthorInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ReviewUpdateManyWithWhereWithoutAuthorInputSchema), z.lazy(() => ReviewUpdateManyWithWhereWithoutAuthorInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ReviewScalarWhereInputSchema), z.lazy(() => ReviewScalarWhereInputSchema).array() ]).optional(),
});

export const EmailTokenUpdateManyWithoutUserNestedInputSchema: z.ZodType<Prisma.EmailTokenUpdateManyWithoutUserNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => EmailTokenCreateWithoutUserInputSchema), z.lazy(() => EmailTokenCreateWithoutUserInputSchema).array(), z.lazy(() => EmailTokenUncheckedCreateWithoutUserInputSchema), z.lazy(() => EmailTokenUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => EmailTokenCreateOrConnectWithoutUserInputSchema), z.lazy(() => EmailTokenCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => EmailTokenUpsertWithWhereUniqueWithoutUserInputSchema), z.lazy(() => EmailTokenUpsertWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => EmailTokenCreateManyUserInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => EmailTokenWhereUniqueInputSchema), z.lazy(() => EmailTokenWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => EmailTokenWhereUniqueInputSchema), z.lazy(() => EmailTokenWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => EmailTokenWhereUniqueInputSchema), z.lazy(() => EmailTokenWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => EmailTokenWhereUniqueInputSchema), z.lazy(() => EmailTokenWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => EmailTokenUpdateWithWhereUniqueWithoutUserInputSchema), z.lazy(() => EmailTokenUpdateWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => EmailTokenUpdateManyWithWhereWithoutUserInputSchema), z.lazy(() => EmailTokenUpdateManyWithWhereWithoutUserInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => EmailTokenScalarWhereInputSchema), z.lazy(() => EmailTokenScalarWhereInputSchema).array() ]).optional(),
});

export const ConversationUpdateManyWithoutParticipant_aNestedInputSchema: z.ZodType<Prisma.ConversationUpdateManyWithoutParticipant_aNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ConversationCreateWithoutParticipant_aInputSchema), z.lazy(() => ConversationCreateWithoutParticipant_aInputSchema).array(), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_aInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_aInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ConversationCreateOrConnectWithoutParticipant_aInputSchema), z.lazy(() => ConversationCreateOrConnectWithoutParticipant_aInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ConversationUpsertWithWhereUniqueWithoutParticipant_aInputSchema), z.lazy(() => ConversationUpsertWithWhereUniqueWithoutParticipant_aInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ConversationCreateManyParticipant_aInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ConversationUpdateWithWhereUniqueWithoutParticipant_aInputSchema), z.lazy(() => ConversationUpdateWithWhereUniqueWithoutParticipant_aInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ConversationUpdateManyWithWhereWithoutParticipant_aInputSchema), z.lazy(() => ConversationUpdateManyWithWhereWithoutParticipant_aInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ConversationScalarWhereInputSchema), z.lazy(() => ConversationScalarWhereInputSchema).array() ]).optional(),
});

export const ConversationUpdateManyWithoutParticipant_bNestedInputSchema: z.ZodType<Prisma.ConversationUpdateManyWithoutParticipant_bNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ConversationCreateWithoutParticipant_bInputSchema), z.lazy(() => ConversationCreateWithoutParticipant_bInputSchema).array(), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_bInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_bInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ConversationCreateOrConnectWithoutParticipant_bInputSchema), z.lazy(() => ConversationCreateOrConnectWithoutParticipant_bInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ConversationUpsertWithWhereUniqueWithoutParticipant_bInputSchema), z.lazy(() => ConversationUpsertWithWhereUniqueWithoutParticipant_bInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ConversationCreateManyParticipant_bInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ConversationUpdateWithWhereUniqueWithoutParticipant_bInputSchema), z.lazy(() => ConversationUpdateWithWhereUniqueWithoutParticipant_bInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ConversationUpdateManyWithWhereWithoutParticipant_bInputSchema), z.lazy(() => ConversationUpdateManyWithWhereWithoutParticipant_bInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ConversationScalarWhereInputSchema), z.lazy(() => ConversationScalarWhereInputSchema).array() ]).optional(),
});

export const MessageUpdateManyWithoutSenderNestedInputSchema: z.ZodType<Prisma.MessageUpdateManyWithoutSenderNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => MessageCreateWithoutSenderInputSchema), z.lazy(() => MessageCreateWithoutSenderInputSchema).array(), z.lazy(() => MessageUncheckedCreateWithoutSenderInputSchema), z.lazy(() => MessageUncheckedCreateWithoutSenderInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => MessageCreateOrConnectWithoutSenderInputSchema), z.lazy(() => MessageCreateOrConnectWithoutSenderInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => MessageUpsertWithWhereUniqueWithoutSenderInputSchema), z.lazy(() => MessageUpsertWithWhereUniqueWithoutSenderInputSchema).array() ]).optional(),
  createMany: z.lazy(() => MessageCreateManySenderInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => MessageUpdateWithWhereUniqueWithoutSenderInputSchema), z.lazy(() => MessageUpdateWithWhereUniqueWithoutSenderInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => MessageUpdateManyWithWhereWithoutSenderInputSchema), z.lazy(() => MessageUpdateManyWithWhereWithoutSenderInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => MessageScalarWhereInputSchema), z.lazy(() => MessageScalarWhereInputSchema).array() ]).optional(),
});

export const ProjectUncheckedUpdateManyWithoutAuthorNestedInputSchema: z.ZodType<Prisma.ProjectUncheckedUpdateManyWithoutAuthorNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProjectCreateWithoutAuthorInputSchema), z.lazy(() => ProjectCreateWithoutAuthorInputSchema).array(), z.lazy(() => ProjectUncheckedCreateWithoutAuthorInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutAuthorInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ProjectCreateOrConnectWithoutAuthorInputSchema), z.lazy(() => ProjectCreateOrConnectWithoutAuthorInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ProjectUpsertWithWhereUniqueWithoutAuthorInputSchema), z.lazy(() => ProjectUpsertWithWhereUniqueWithoutAuthorInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ProjectCreateManyAuthorInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ProjectWhereUniqueInputSchema), z.lazy(() => ProjectWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ProjectWhereUniqueInputSchema), z.lazy(() => ProjectWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ProjectWhereUniqueInputSchema), z.lazy(() => ProjectWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ProjectWhereUniqueInputSchema), z.lazy(() => ProjectWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ProjectUpdateWithWhereUniqueWithoutAuthorInputSchema), z.lazy(() => ProjectUpdateWithWhereUniqueWithoutAuthorInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ProjectUpdateManyWithWhereWithoutAuthorInputSchema), z.lazy(() => ProjectUpdateManyWithWhereWithoutAuthorInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ProjectScalarWhereInputSchema), z.lazy(() => ProjectScalarWhereInputSchema).array() ]).optional(),
});

export const LikeUncheckedUpdateManyWithoutUserNestedInputSchema: z.ZodType<Prisma.LikeUncheckedUpdateManyWithoutUserNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => LikeCreateWithoutUserInputSchema), z.lazy(() => LikeCreateWithoutUserInputSchema).array(), z.lazy(() => LikeUncheckedCreateWithoutUserInputSchema), z.lazy(() => LikeUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => LikeCreateOrConnectWithoutUserInputSchema), z.lazy(() => LikeCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => LikeUpsertWithWhereUniqueWithoutUserInputSchema), z.lazy(() => LikeUpsertWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => LikeCreateManyUserInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => LikeUpdateWithWhereUniqueWithoutUserInputSchema), z.lazy(() => LikeUpdateWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => LikeUpdateManyWithWhereWithoutUserInputSchema), z.lazy(() => LikeUpdateManyWithWhereWithoutUserInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => LikeScalarWhereInputSchema), z.lazy(() => LikeScalarWhereInputSchema).array() ]).optional(),
});

export const CommentUncheckedUpdateManyWithoutAuthorNestedInputSchema: z.ZodType<Prisma.CommentUncheckedUpdateManyWithoutAuthorNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => CommentCreateWithoutAuthorInputSchema), z.lazy(() => CommentCreateWithoutAuthorInputSchema).array(), z.lazy(() => CommentUncheckedCreateWithoutAuthorInputSchema), z.lazy(() => CommentUncheckedCreateWithoutAuthorInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => CommentCreateOrConnectWithoutAuthorInputSchema), z.lazy(() => CommentCreateOrConnectWithoutAuthorInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => CommentUpsertWithWhereUniqueWithoutAuthorInputSchema), z.lazy(() => CommentUpsertWithWhereUniqueWithoutAuthorInputSchema).array() ]).optional(),
  createMany: z.lazy(() => CommentCreateManyAuthorInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => CommentUpdateWithWhereUniqueWithoutAuthorInputSchema), z.lazy(() => CommentUpdateWithWhereUniqueWithoutAuthorInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => CommentUpdateManyWithWhereWithoutAuthorInputSchema), z.lazy(() => CommentUpdateManyWithWhereWithoutAuthorInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => CommentScalarWhereInputSchema), z.lazy(() => CommentScalarWhereInputSchema).array() ]).optional(),
});

export const ApplicationUncheckedUpdateManyWithoutApplicantNestedInputSchema: z.ZodType<Prisma.ApplicationUncheckedUpdateManyWithoutApplicantNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ApplicationCreateWithoutApplicantInputSchema), z.lazy(() => ApplicationCreateWithoutApplicantInputSchema).array(), z.lazy(() => ApplicationUncheckedCreateWithoutApplicantInputSchema), z.lazy(() => ApplicationUncheckedCreateWithoutApplicantInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ApplicationCreateOrConnectWithoutApplicantInputSchema), z.lazy(() => ApplicationCreateOrConnectWithoutApplicantInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ApplicationUpsertWithWhereUniqueWithoutApplicantInputSchema), z.lazy(() => ApplicationUpsertWithWhereUniqueWithoutApplicantInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ApplicationCreateManyApplicantInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ApplicationUpdateWithWhereUniqueWithoutApplicantInputSchema), z.lazy(() => ApplicationUpdateWithWhereUniqueWithoutApplicantInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ApplicationUpdateManyWithWhereWithoutApplicantInputSchema), z.lazy(() => ApplicationUpdateManyWithWhereWithoutApplicantInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ApplicationScalarWhereInputSchema), z.lazy(() => ApplicationScalarWhereInputSchema).array() ]).optional(),
});

export const ReviewUncheckedUpdateManyWithoutAuthorNestedInputSchema: z.ZodType<Prisma.ReviewUncheckedUpdateManyWithoutAuthorNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ReviewCreateWithoutAuthorInputSchema), z.lazy(() => ReviewCreateWithoutAuthorInputSchema).array(), z.lazy(() => ReviewUncheckedCreateWithoutAuthorInputSchema), z.lazy(() => ReviewUncheckedCreateWithoutAuthorInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ReviewCreateOrConnectWithoutAuthorInputSchema), z.lazy(() => ReviewCreateOrConnectWithoutAuthorInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ReviewUpsertWithWhereUniqueWithoutAuthorInputSchema), z.lazy(() => ReviewUpsertWithWhereUniqueWithoutAuthorInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ReviewCreateManyAuthorInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ReviewUpdateWithWhereUniqueWithoutAuthorInputSchema), z.lazy(() => ReviewUpdateWithWhereUniqueWithoutAuthorInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ReviewUpdateManyWithWhereWithoutAuthorInputSchema), z.lazy(() => ReviewUpdateManyWithWhereWithoutAuthorInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ReviewScalarWhereInputSchema), z.lazy(() => ReviewScalarWhereInputSchema).array() ]).optional(),
});

export const EmailTokenUncheckedUpdateManyWithoutUserNestedInputSchema: z.ZodType<Prisma.EmailTokenUncheckedUpdateManyWithoutUserNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => EmailTokenCreateWithoutUserInputSchema), z.lazy(() => EmailTokenCreateWithoutUserInputSchema).array(), z.lazy(() => EmailTokenUncheckedCreateWithoutUserInputSchema), z.lazy(() => EmailTokenUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => EmailTokenCreateOrConnectWithoutUserInputSchema), z.lazy(() => EmailTokenCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => EmailTokenUpsertWithWhereUniqueWithoutUserInputSchema), z.lazy(() => EmailTokenUpsertWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => EmailTokenCreateManyUserInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => EmailTokenWhereUniqueInputSchema), z.lazy(() => EmailTokenWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => EmailTokenWhereUniqueInputSchema), z.lazy(() => EmailTokenWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => EmailTokenWhereUniqueInputSchema), z.lazy(() => EmailTokenWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => EmailTokenWhereUniqueInputSchema), z.lazy(() => EmailTokenWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => EmailTokenUpdateWithWhereUniqueWithoutUserInputSchema), z.lazy(() => EmailTokenUpdateWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => EmailTokenUpdateManyWithWhereWithoutUserInputSchema), z.lazy(() => EmailTokenUpdateManyWithWhereWithoutUserInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => EmailTokenScalarWhereInputSchema), z.lazy(() => EmailTokenScalarWhereInputSchema).array() ]).optional(),
});

export const ConversationUncheckedUpdateManyWithoutParticipant_aNestedInputSchema: z.ZodType<Prisma.ConversationUncheckedUpdateManyWithoutParticipant_aNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ConversationCreateWithoutParticipant_aInputSchema), z.lazy(() => ConversationCreateWithoutParticipant_aInputSchema).array(), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_aInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_aInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ConversationCreateOrConnectWithoutParticipant_aInputSchema), z.lazy(() => ConversationCreateOrConnectWithoutParticipant_aInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ConversationUpsertWithWhereUniqueWithoutParticipant_aInputSchema), z.lazy(() => ConversationUpsertWithWhereUniqueWithoutParticipant_aInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ConversationCreateManyParticipant_aInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ConversationUpdateWithWhereUniqueWithoutParticipant_aInputSchema), z.lazy(() => ConversationUpdateWithWhereUniqueWithoutParticipant_aInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ConversationUpdateManyWithWhereWithoutParticipant_aInputSchema), z.lazy(() => ConversationUpdateManyWithWhereWithoutParticipant_aInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ConversationScalarWhereInputSchema), z.lazy(() => ConversationScalarWhereInputSchema).array() ]).optional(),
});

export const ConversationUncheckedUpdateManyWithoutParticipant_bNestedInputSchema: z.ZodType<Prisma.ConversationUncheckedUpdateManyWithoutParticipant_bNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ConversationCreateWithoutParticipant_bInputSchema), z.lazy(() => ConversationCreateWithoutParticipant_bInputSchema).array(), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_bInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_bInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ConversationCreateOrConnectWithoutParticipant_bInputSchema), z.lazy(() => ConversationCreateOrConnectWithoutParticipant_bInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ConversationUpsertWithWhereUniqueWithoutParticipant_bInputSchema), z.lazy(() => ConversationUpsertWithWhereUniqueWithoutParticipant_bInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ConversationCreateManyParticipant_bInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ConversationWhereUniqueInputSchema), z.lazy(() => ConversationWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ConversationUpdateWithWhereUniqueWithoutParticipant_bInputSchema), z.lazy(() => ConversationUpdateWithWhereUniqueWithoutParticipant_bInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ConversationUpdateManyWithWhereWithoutParticipant_bInputSchema), z.lazy(() => ConversationUpdateManyWithWhereWithoutParticipant_bInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ConversationScalarWhereInputSchema), z.lazy(() => ConversationScalarWhereInputSchema).array() ]).optional(),
});

export const MessageUncheckedUpdateManyWithoutSenderNestedInputSchema: z.ZodType<Prisma.MessageUncheckedUpdateManyWithoutSenderNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => MessageCreateWithoutSenderInputSchema), z.lazy(() => MessageCreateWithoutSenderInputSchema).array(), z.lazy(() => MessageUncheckedCreateWithoutSenderInputSchema), z.lazy(() => MessageUncheckedCreateWithoutSenderInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => MessageCreateOrConnectWithoutSenderInputSchema), z.lazy(() => MessageCreateOrConnectWithoutSenderInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => MessageUpsertWithWhereUniqueWithoutSenderInputSchema), z.lazy(() => MessageUpsertWithWhereUniqueWithoutSenderInputSchema).array() ]).optional(),
  createMany: z.lazy(() => MessageCreateManySenderInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => MessageUpdateWithWhereUniqueWithoutSenderInputSchema), z.lazy(() => MessageUpdateWithWhereUniqueWithoutSenderInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => MessageUpdateManyWithWhereWithoutSenderInputSchema), z.lazy(() => MessageUpdateManyWithWhereWithoutSenderInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => MessageScalarWhereInputSchema), z.lazy(() => MessageScalarWhereInputSchema).array() ]).optional(),
});

export const ProjectCreatetagsInputSchema: z.ZodType<Prisma.ProjectCreatetagsInput> = z.strictObject({
  set: z.string().array(),
});

export const UserCreateNestedOneWithoutProjectsInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutProjectsInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutProjectsInputSchema), z.lazy(() => UserUncheckedCreateWithoutProjectsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutProjectsInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export const LikeCreateNestedManyWithoutProjectInputSchema: z.ZodType<Prisma.LikeCreateNestedManyWithoutProjectInput> = z.strictObject({
  create: z.union([ z.lazy(() => LikeCreateWithoutProjectInputSchema), z.lazy(() => LikeCreateWithoutProjectInputSchema).array(), z.lazy(() => LikeUncheckedCreateWithoutProjectInputSchema), z.lazy(() => LikeUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => LikeCreateOrConnectWithoutProjectInputSchema), z.lazy(() => LikeCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => LikeCreateManyProjectInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
});

export const CommentCreateNestedManyWithoutProjectInputSchema: z.ZodType<Prisma.CommentCreateNestedManyWithoutProjectInput> = z.strictObject({
  create: z.union([ z.lazy(() => CommentCreateWithoutProjectInputSchema), z.lazy(() => CommentCreateWithoutProjectInputSchema).array(), z.lazy(() => CommentUncheckedCreateWithoutProjectInputSchema), z.lazy(() => CommentUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => CommentCreateOrConnectWithoutProjectInputSchema), z.lazy(() => CommentCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => CommentCreateManyProjectInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
});

export const AttachmentCreateNestedManyWithoutProjectInputSchema: z.ZodType<Prisma.AttachmentCreateNestedManyWithoutProjectInput> = z.strictObject({
  create: z.union([ z.lazy(() => AttachmentCreateWithoutProjectInputSchema), z.lazy(() => AttachmentCreateWithoutProjectInputSchema).array(), z.lazy(() => AttachmentUncheckedCreateWithoutProjectInputSchema), z.lazy(() => AttachmentUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => AttachmentCreateOrConnectWithoutProjectInputSchema), z.lazy(() => AttachmentCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => AttachmentCreateManyProjectInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => AttachmentWhereUniqueInputSchema), z.lazy(() => AttachmentWhereUniqueInputSchema).array() ]).optional(),
});

export const ApplicationCreateNestedManyWithoutProjectInputSchema: z.ZodType<Prisma.ApplicationCreateNestedManyWithoutProjectInput> = z.strictObject({
  create: z.union([ z.lazy(() => ApplicationCreateWithoutProjectInputSchema), z.lazy(() => ApplicationCreateWithoutProjectInputSchema).array(), z.lazy(() => ApplicationUncheckedCreateWithoutProjectInputSchema), z.lazy(() => ApplicationUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ApplicationCreateOrConnectWithoutProjectInputSchema), z.lazy(() => ApplicationCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ApplicationCreateManyProjectInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
});

export const ReviewCreateNestedManyWithoutProjectInputSchema: z.ZodType<Prisma.ReviewCreateNestedManyWithoutProjectInput> = z.strictObject({
  create: z.union([ z.lazy(() => ReviewCreateWithoutProjectInputSchema), z.lazy(() => ReviewCreateWithoutProjectInputSchema).array(), z.lazy(() => ReviewUncheckedCreateWithoutProjectInputSchema), z.lazy(() => ReviewUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ReviewCreateOrConnectWithoutProjectInputSchema), z.lazy(() => ReviewCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ReviewCreateManyProjectInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
});

export const LikeUncheckedCreateNestedManyWithoutProjectInputSchema: z.ZodType<Prisma.LikeUncheckedCreateNestedManyWithoutProjectInput> = z.strictObject({
  create: z.union([ z.lazy(() => LikeCreateWithoutProjectInputSchema), z.lazy(() => LikeCreateWithoutProjectInputSchema).array(), z.lazy(() => LikeUncheckedCreateWithoutProjectInputSchema), z.lazy(() => LikeUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => LikeCreateOrConnectWithoutProjectInputSchema), z.lazy(() => LikeCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => LikeCreateManyProjectInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
});

export const CommentUncheckedCreateNestedManyWithoutProjectInputSchema: z.ZodType<Prisma.CommentUncheckedCreateNestedManyWithoutProjectInput> = z.strictObject({
  create: z.union([ z.lazy(() => CommentCreateWithoutProjectInputSchema), z.lazy(() => CommentCreateWithoutProjectInputSchema).array(), z.lazy(() => CommentUncheckedCreateWithoutProjectInputSchema), z.lazy(() => CommentUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => CommentCreateOrConnectWithoutProjectInputSchema), z.lazy(() => CommentCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => CommentCreateManyProjectInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
});

export const AttachmentUncheckedCreateNestedManyWithoutProjectInputSchema: z.ZodType<Prisma.AttachmentUncheckedCreateNestedManyWithoutProjectInput> = z.strictObject({
  create: z.union([ z.lazy(() => AttachmentCreateWithoutProjectInputSchema), z.lazy(() => AttachmentCreateWithoutProjectInputSchema).array(), z.lazy(() => AttachmentUncheckedCreateWithoutProjectInputSchema), z.lazy(() => AttachmentUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => AttachmentCreateOrConnectWithoutProjectInputSchema), z.lazy(() => AttachmentCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => AttachmentCreateManyProjectInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => AttachmentWhereUniqueInputSchema), z.lazy(() => AttachmentWhereUniqueInputSchema).array() ]).optional(),
});

export const ApplicationUncheckedCreateNestedManyWithoutProjectInputSchema: z.ZodType<Prisma.ApplicationUncheckedCreateNestedManyWithoutProjectInput> = z.strictObject({
  create: z.union([ z.lazy(() => ApplicationCreateWithoutProjectInputSchema), z.lazy(() => ApplicationCreateWithoutProjectInputSchema).array(), z.lazy(() => ApplicationUncheckedCreateWithoutProjectInputSchema), z.lazy(() => ApplicationUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ApplicationCreateOrConnectWithoutProjectInputSchema), z.lazy(() => ApplicationCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ApplicationCreateManyProjectInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
});

export const ReviewUncheckedCreateNestedManyWithoutProjectInputSchema: z.ZodType<Prisma.ReviewUncheckedCreateNestedManyWithoutProjectInput> = z.strictObject({
  create: z.union([ z.lazy(() => ReviewCreateWithoutProjectInputSchema), z.lazy(() => ReviewCreateWithoutProjectInputSchema).array(), z.lazy(() => ReviewUncheckedCreateWithoutProjectInputSchema), z.lazy(() => ReviewUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ReviewCreateOrConnectWithoutProjectInputSchema), z.lazy(() => ReviewCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ReviewCreateManyProjectInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
});

export const ProjectUpdatetagsInputSchema: z.ZodType<Prisma.ProjectUpdatetagsInput> = z.strictObject({
  set: z.string().array().optional(),
  push: z.union([ z.string(),z.string().array() ]).optional(),
});

export const IntFieldUpdateOperationsInputSchema: z.ZodType<Prisma.IntFieldUpdateOperationsInput> = z.strictObject({
  set: z.number().optional(),
  increment: z.number().optional(),
  decrement: z.number().optional(),
  multiply: z.number().optional(),
  divide: z.number().optional(),
});

export const UserUpdateOneRequiredWithoutProjectsNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutProjectsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutProjectsInputSchema), z.lazy(() => UserUncheckedCreateWithoutProjectsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutProjectsInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutProjectsInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutProjectsInputSchema), z.lazy(() => UserUpdateWithoutProjectsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutProjectsInputSchema) ]).optional(),
});

export const LikeUpdateManyWithoutProjectNestedInputSchema: z.ZodType<Prisma.LikeUpdateManyWithoutProjectNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => LikeCreateWithoutProjectInputSchema), z.lazy(() => LikeCreateWithoutProjectInputSchema).array(), z.lazy(() => LikeUncheckedCreateWithoutProjectInputSchema), z.lazy(() => LikeUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => LikeCreateOrConnectWithoutProjectInputSchema), z.lazy(() => LikeCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => LikeUpsertWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => LikeUpsertWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => LikeCreateManyProjectInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => LikeUpdateWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => LikeUpdateWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => LikeUpdateManyWithWhereWithoutProjectInputSchema), z.lazy(() => LikeUpdateManyWithWhereWithoutProjectInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => LikeScalarWhereInputSchema), z.lazy(() => LikeScalarWhereInputSchema).array() ]).optional(),
});

export const CommentUpdateManyWithoutProjectNestedInputSchema: z.ZodType<Prisma.CommentUpdateManyWithoutProjectNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => CommentCreateWithoutProjectInputSchema), z.lazy(() => CommentCreateWithoutProjectInputSchema).array(), z.lazy(() => CommentUncheckedCreateWithoutProjectInputSchema), z.lazy(() => CommentUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => CommentCreateOrConnectWithoutProjectInputSchema), z.lazy(() => CommentCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => CommentUpsertWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => CommentUpsertWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => CommentCreateManyProjectInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => CommentUpdateWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => CommentUpdateWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => CommentUpdateManyWithWhereWithoutProjectInputSchema), z.lazy(() => CommentUpdateManyWithWhereWithoutProjectInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => CommentScalarWhereInputSchema), z.lazy(() => CommentScalarWhereInputSchema).array() ]).optional(),
});

export const AttachmentUpdateManyWithoutProjectNestedInputSchema: z.ZodType<Prisma.AttachmentUpdateManyWithoutProjectNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => AttachmentCreateWithoutProjectInputSchema), z.lazy(() => AttachmentCreateWithoutProjectInputSchema).array(), z.lazy(() => AttachmentUncheckedCreateWithoutProjectInputSchema), z.lazy(() => AttachmentUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => AttachmentCreateOrConnectWithoutProjectInputSchema), z.lazy(() => AttachmentCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => AttachmentUpsertWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => AttachmentUpsertWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => AttachmentCreateManyProjectInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => AttachmentWhereUniqueInputSchema), z.lazy(() => AttachmentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => AttachmentWhereUniqueInputSchema), z.lazy(() => AttachmentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => AttachmentWhereUniqueInputSchema), z.lazy(() => AttachmentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => AttachmentWhereUniqueInputSchema), z.lazy(() => AttachmentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => AttachmentUpdateWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => AttachmentUpdateWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => AttachmentUpdateManyWithWhereWithoutProjectInputSchema), z.lazy(() => AttachmentUpdateManyWithWhereWithoutProjectInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => AttachmentScalarWhereInputSchema), z.lazy(() => AttachmentScalarWhereInputSchema).array() ]).optional(),
});

export const ApplicationUpdateManyWithoutProjectNestedInputSchema: z.ZodType<Prisma.ApplicationUpdateManyWithoutProjectNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ApplicationCreateWithoutProjectInputSchema), z.lazy(() => ApplicationCreateWithoutProjectInputSchema).array(), z.lazy(() => ApplicationUncheckedCreateWithoutProjectInputSchema), z.lazy(() => ApplicationUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ApplicationCreateOrConnectWithoutProjectInputSchema), z.lazy(() => ApplicationCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ApplicationUpsertWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => ApplicationUpsertWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ApplicationCreateManyProjectInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ApplicationUpdateWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => ApplicationUpdateWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ApplicationUpdateManyWithWhereWithoutProjectInputSchema), z.lazy(() => ApplicationUpdateManyWithWhereWithoutProjectInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ApplicationScalarWhereInputSchema), z.lazy(() => ApplicationScalarWhereInputSchema).array() ]).optional(),
});

export const ReviewUpdateManyWithoutProjectNestedInputSchema: z.ZodType<Prisma.ReviewUpdateManyWithoutProjectNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ReviewCreateWithoutProjectInputSchema), z.lazy(() => ReviewCreateWithoutProjectInputSchema).array(), z.lazy(() => ReviewUncheckedCreateWithoutProjectInputSchema), z.lazy(() => ReviewUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ReviewCreateOrConnectWithoutProjectInputSchema), z.lazy(() => ReviewCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ReviewUpsertWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => ReviewUpsertWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ReviewCreateManyProjectInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ReviewUpdateWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => ReviewUpdateWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ReviewUpdateManyWithWhereWithoutProjectInputSchema), z.lazy(() => ReviewUpdateManyWithWhereWithoutProjectInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ReviewScalarWhereInputSchema), z.lazy(() => ReviewScalarWhereInputSchema).array() ]).optional(),
});

export const LikeUncheckedUpdateManyWithoutProjectNestedInputSchema: z.ZodType<Prisma.LikeUncheckedUpdateManyWithoutProjectNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => LikeCreateWithoutProjectInputSchema), z.lazy(() => LikeCreateWithoutProjectInputSchema).array(), z.lazy(() => LikeUncheckedCreateWithoutProjectInputSchema), z.lazy(() => LikeUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => LikeCreateOrConnectWithoutProjectInputSchema), z.lazy(() => LikeCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => LikeUpsertWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => LikeUpsertWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => LikeCreateManyProjectInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => LikeWhereUniqueInputSchema), z.lazy(() => LikeWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => LikeUpdateWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => LikeUpdateWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => LikeUpdateManyWithWhereWithoutProjectInputSchema), z.lazy(() => LikeUpdateManyWithWhereWithoutProjectInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => LikeScalarWhereInputSchema), z.lazy(() => LikeScalarWhereInputSchema).array() ]).optional(),
});

export const CommentUncheckedUpdateManyWithoutProjectNestedInputSchema: z.ZodType<Prisma.CommentUncheckedUpdateManyWithoutProjectNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => CommentCreateWithoutProjectInputSchema), z.lazy(() => CommentCreateWithoutProjectInputSchema).array(), z.lazy(() => CommentUncheckedCreateWithoutProjectInputSchema), z.lazy(() => CommentUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => CommentCreateOrConnectWithoutProjectInputSchema), z.lazy(() => CommentCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => CommentUpsertWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => CommentUpsertWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => CommentCreateManyProjectInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => CommentWhereUniqueInputSchema), z.lazy(() => CommentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => CommentUpdateWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => CommentUpdateWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => CommentUpdateManyWithWhereWithoutProjectInputSchema), z.lazy(() => CommentUpdateManyWithWhereWithoutProjectInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => CommentScalarWhereInputSchema), z.lazy(() => CommentScalarWhereInputSchema).array() ]).optional(),
});

export const AttachmentUncheckedUpdateManyWithoutProjectNestedInputSchema: z.ZodType<Prisma.AttachmentUncheckedUpdateManyWithoutProjectNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => AttachmentCreateWithoutProjectInputSchema), z.lazy(() => AttachmentCreateWithoutProjectInputSchema).array(), z.lazy(() => AttachmentUncheckedCreateWithoutProjectInputSchema), z.lazy(() => AttachmentUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => AttachmentCreateOrConnectWithoutProjectInputSchema), z.lazy(() => AttachmentCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => AttachmentUpsertWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => AttachmentUpsertWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => AttachmentCreateManyProjectInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => AttachmentWhereUniqueInputSchema), z.lazy(() => AttachmentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => AttachmentWhereUniqueInputSchema), z.lazy(() => AttachmentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => AttachmentWhereUniqueInputSchema), z.lazy(() => AttachmentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => AttachmentWhereUniqueInputSchema), z.lazy(() => AttachmentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => AttachmentUpdateWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => AttachmentUpdateWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => AttachmentUpdateManyWithWhereWithoutProjectInputSchema), z.lazy(() => AttachmentUpdateManyWithWhereWithoutProjectInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => AttachmentScalarWhereInputSchema), z.lazy(() => AttachmentScalarWhereInputSchema).array() ]).optional(),
});

export const ApplicationUncheckedUpdateManyWithoutProjectNestedInputSchema: z.ZodType<Prisma.ApplicationUncheckedUpdateManyWithoutProjectNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ApplicationCreateWithoutProjectInputSchema), z.lazy(() => ApplicationCreateWithoutProjectInputSchema).array(), z.lazy(() => ApplicationUncheckedCreateWithoutProjectInputSchema), z.lazy(() => ApplicationUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ApplicationCreateOrConnectWithoutProjectInputSchema), z.lazy(() => ApplicationCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ApplicationUpsertWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => ApplicationUpsertWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ApplicationCreateManyProjectInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ApplicationWhereUniqueInputSchema), z.lazy(() => ApplicationWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ApplicationUpdateWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => ApplicationUpdateWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ApplicationUpdateManyWithWhereWithoutProjectInputSchema), z.lazy(() => ApplicationUpdateManyWithWhereWithoutProjectInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ApplicationScalarWhereInputSchema), z.lazy(() => ApplicationScalarWhereInputSchema).array() ]).optional(),
});

export const ReviewUncheckedUpdateManyWithoutProjectNestedInputSchema: z.ZodType<Prisma.ReviewUncheckedUpdateManyWithoutProjectNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ReviewCreateWithoutProjectInputSchema), z.lazy(() => ReviewCreateWithoutProjectInputSchema).array(), z.lazy(() => ReviewUncheckedCreateWithoutProjectInputSchema), z.lazy(() => ReviewUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ReviewCreateOrConnectWithoutProjectInputSchema), z.lazy(() => ReviewCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ReviewUpsertWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => ReviewUpsertWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ReviewCreateManyProjectInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ReviewWhereUniqueInputSchema), z.lazy(() => ReviewWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ReviewUpdateWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => ReviewUpdateWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ReviewUpdateManyWithWhereWithoutProjectInputSchema), z.lazy(() => ReviewUpdateManyWithWhereWithoutProjectInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ReviewScalarWhereInputSchema), z.lazy(() => ReviewScalarWhereInputSchema).array() ]).optional(),
});

export const UserCreateNestedOneWithoutLikesInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutLikesInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutLikesInputSchema), z.lazy(() => UserUncheckedCreateWithoutLikesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutLikesInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export const ProjectCreateNestedOneWithoutLikesInputSchema: z.ZodType<Prisma.ProjectCreateNestedOneWithoutLikesInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProjectCreateWithoutLikesInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutLikesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ProjectCreateOrConnectWithoutLikesInputSchema).optional(),
  connect: z.lazy(() => ProjectWhereUniqueInputSchema).optional(),
});

export const UserUpdateOneRequiredWithoutLikesNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutLikesNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutLikesInputSchema), z.lazy(() => UserUncheckedCreateWithoutLikesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutLikesInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutLikesInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutLikesInputSchema), z.lazy(() => UserUpdateWithoutLikesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutLikesInputSchema) ]).optional(),
});

export const ProjectUpdateOneRequiredWithoutLikesNestedInputSchema: z.ZodType<Prisma.ProjectUpdateOneRequiredWithoutLikesNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProjectCreateWithoutLikesInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutLikesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ProjectCreateOrConnectWithoutLikesInputSchema).optional(),
  upsert: z.lazy(() => ProjectUpsertWithoutLikesInputSchema).optional(),
  connect: z.lazy(() => ProjectWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => ProjectUpdateToOneWithWhereWithoutLikesInputSchema), z.lazy(() => ProjectUpdateWithoutLikesInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutLikesInputSchema) ]).optional(),
});

export const ProjectCreateNestedOneWithoutCommentsInputSchema: z.ZodType<Prisma.ProjectCreateNestedOneWithoutCommentsInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProjectCreateWithoutCommentsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutCommentsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ProjectCreateOrConnectWithoutCommentsInputSchema).optional(),
  connect: z.lazy(() => ProjectWhereUniqueInputSchema).optional(),
});

export const UserCreateNestedOneWithoutCommentsInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutCommentsInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutCommentsInputSchema), z.lazy(() => UserUncheckedCreateWithoutCommentsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutCommentsInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export const ProjectUpdateOneRequiredWithoutCommentsNestedInputSchema: z.ZodType<Prisma.ProjectUpdateOneRequiredWithoutCommentsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProjectCreateWithoutCommentsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutCommentsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ProjectCreateOrConnectWithoutCommentsInputSchema).optional(),
  upsert: z.lazy(() => ProjectUpsertWithoutCommentsInputSchema).optional(),
  connect: z.lazy(() => ProjectWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => ProjectUpdateToOneWithWhereWithoutCommentsInputSchema), z.lazy(() => ProjectUpdateWithoutCommentsInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutCommentsInputSchema) ]).optional(),
});

export const UserUpdateOneRequiredWithoutCommentsNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutCommentsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutCommentsInputSchema), z.lazy(() => UserUncheckedCreateWithoutCommentsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutCommentsInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutCommentsInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutCommentsInputSchema), z.lazy(() => UserUpdateWithoutCommentsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutCommentsInputSchema) ]).optional(),
});

export const ProjectCreateNestedOneWithoutAttachmentsInputSchema: z.ZodType<Prisma.ProjectCreateNestedOneWithoutAttachmentsInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProjectCreateWithoutAttachmentsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutAttachmentsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ProjectCreateOrConnectWithoutAttachmentsInputSchema).optional(),
  connect: z.lazy(() => ProjectWhereUniqueInputSchema).optional(),
});

export const ProjectUpdateOneRequiredWithoutAttachmentsNestedInputSchema: z.ZodType<Prisma.ProjectUpdateOneRequiredWithoutAttachmentsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProjectCreateWithoutAttachmentsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutAttachmentsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ProjectCreateOrConnectWithoutAttachmentsInputSchema).optional(),
  upsert: z.lazy(() => ProjectUpsertWithoutAttachmentsInputSchema).optional(),
  connect: z.lazy(() => ProjectWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => ProjectUpdateToOneWithWhereWithoutAttachmentsInputSchema), z.lazy(() => ProjectUpdateWithoutAttachmentsInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutAttachmentsInputSchema) ]).optional(),
});

export const ProjectCreateNestedOneWithoutApplicationsInputSchema: z.ZodType<Prisma.ProjectCreateNestedOneWithoutApplicationsInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProjectCreateWithoutApplicationsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutApplicationsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ProjectCreateOrConnectWithoutApplicationsInputSchema).optional(),
  connect: z.lazy(() => ProjectWhereUniqueInputSchema).optional(),
});

export const UserCreateNestedOneWithoutApplicationsInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutApplicationsInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutApplicationsInputSchema), z.lazy(() => UserUncheckedCreateWithoutApplicationsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutApplicationsInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export const EnumExperienceFieldUpdateOperationsInputSchema: z.ZodType<Prisma.EnumExperienceFieldUpdateOperationsInput> = z.strictObject({
  set: z.lazy(() => ExperienceSchema).optional(),
});

export const EnumApplicationStatusFieldUpdateOperationsInputSchema: z.ZodType<Prisma.EnumApplicationStatusFieldUpdateOperationsInput> = z.strictObject({
  set: z.lazy(() => ApplicationStatusSchema).optional(),
});

export const ProjectUpdateOneRequiredWithoutApplicationsNestedInputSchema: z.ZodType<Prisma.ProjectUpdateOneRequiredWithoutApplicationsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProjectCreateWithoutApplicationsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutApplicationsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ProjectCreateOrConnectWithoutApplicationsInputSchema).optional(),
  upsert: z.lazy(() => ProjectUpsertWithoutApplicationsInputSchema).optional(),
  connect: z.lazy(() => ProjectWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => ProjectUpdateToOneWithWhereWithoutApplicationsInputSchema), z.lazy(() => ProjectUpdateWithoutApplicationsInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutApplicationsInputSchema) ]).optional(),
});

export const UserUpdateOneRequiredWithoutApplicationsNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutApplicationsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutApplicationsInputSchema), z.lazy(() => UserUncheckedCreateWithoutApplicationsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutApplicationsInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutApplicationsInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutApplicationsInputSchema), z.lazy(() => UserUpdateWithoutApplicationsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutApplicationsInputSchema) ]).optional(),
});

export const ProjectCreateNestedOneWithoutReviewsInputSchema: z.ZodType<Prisma.ProjectCreateNestedOneWithoutReviewsInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProjectCreateWithoutReviewsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutReviewsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ProjectCreateOrConnectWithoutReviewsInputSchema).optional(),
  connect: z.lazy(() => ProjectWhereUniqueInputSchema).optional(),
});

export const UserCreateNestedOneWithoutReviewsInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutReviewsInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutReviewsInputSchema), z.lazy(() => UserUncheckedCreateWithoutReviewsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutReviewsInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export const ProjectUpdateOneRequiredWithoutReviewsNestedInputSchema: z.ZodType<Prisma.ProjectUpdateOneRequiredWithoutReviewsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ProjectCreateWithoutReviewsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutReviewsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ProjectCreateOrConnectWithoutReviewsInputSchema).optional(),
  upsert: z.lazy(() => ProjectUpsertWithoutReviewsInputSchema).optional(),
  connect: z.lazy(() => ProjectWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => ProjectUpdateToOneWithWhereWithoutReviewsInputSchema), z.lazy(() => ProjectUpdateWithoutReviewsInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutReviewsInputSchema) ]).optional(),
});

export const UserUpdateOneRequiredWithoutReviewsNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutReviewsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutReviewsInputSchema), z.lazy(() => UserUncheckedCreateWithoutReviewsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutReviewsInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutReviewsInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutReviewsInputSchema), z.lazy(() => UserUpdateWithoutReviewsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutReviewsInputSchema) ]).optional(),
});

export const UserCreateNestedOneWithoutConversations_as_aInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutConversations_as_aInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutConversations_as_aInputSchema), z.lazy(() => UserUncheckedCreateWithoutConversations_as_aInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutConversations_as_aInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export const UserCreateNestedOneWithoutConversations_as_bInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutConversations_as_bInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutConversations_as_bInputSchema), z.lazy(() => UserUncheckedCreateWithoutConversations_as_bInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutConversations_as_bInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export const MessageCreateNestedManyWithoutConversationInputSchema: z.ZodType<Prisma.MessageCreateNestedManyWithoutConversationInput> = z.strictObject({
  create: z.union([ z.lazy(() => MessageCreateWithoutConversationInputSchema), z.lazy(() => MessageCreateWithoutConversationInputSchema).array(), z.lazy(() => MessageUncheckedCreateWithoutConversationInputSchema), z.lazy(() => MessageUncheckedCreateWithoutConversationInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => MessageCreateOrConnectWithoutConversationInputSchema), z.lazy(() => MessageCreateOrConnectWithoutConversationInputSchema).array() ]).optional(),
  createMany: z.lazy(() => MessageCreateManyConversationInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
});

export const MessageUncheckedCreateNestedManyWithoutConversationInputSchema: z.ZodType<Prisma.MessageUncheckedCreateNestedManyWithoutConversationInput> = z.strictObject({
  create: z.union([ z.lazy(() => MessageCreateWithoutConversationInputSchema), z.lazy(() => MessageCreateWithoutConversationInputSchema).array(), z.lazy(() => MessageUncheckedCreateWithoutConversationInputSchema), z.lazy(() => MessageUncheckedCreateWithoutConversationInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => MessageCreateOrConnectWithoutConversationInputSchema), z.lazy(() => MessageCreateOrConnectWithoutConversationInputSchema).array() ]).optional(),
  createMany: z.lazy(() => MessageCreateManyConversationInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
});

export const UserUpdateOneRequiredWithoutConversations_as_aNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutConversations_as_aNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutConversations_as_aInputSchema), z.lazy(() => UserUncheckedCreateWithoutConversations_as_aInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutConversations_as_aInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutConversations_as_aInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutConversations_as_aInputSchema), z.lazy(() => UserUpdateWithoutConversations_as_aInputSchema), z.lazy(() => UserUncheckedUpdateWithoutConversations_as_aInputSchema) ]).optional(),
});

export const UserUpdateOneRequiredWithoutConversations_as_bNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutConversations_as_bNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutConversations_as_bInputSchema), z.lazy(() => UserUncheckedCreateWithoutConversations_as_bInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutConversations_as_bInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutConversations_as_bInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutConversations_as_bInputSchema), z.lazy(() => UserUpdateWithoutConversations_as_bInputSchema), z.lazy(() => UserUncheckedUpdateWithoutConversations_as_bInputSchema) ]).optional(),
});

export const MessageUpdateManyWithoutConversationNestedInputSchema: z.ZodType<Prisma.MessageUpdateManyWithoutConversationNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => MessageCreateWithoutConversationInputSchema), z.lazy(() => MessageCreateWithoutConversationInputSchema).array(), z.lazy(() => MessageUncheckedCreateWithoutConversationInputSchema), z.lazy(() => MessageUncheckedCreateWithoutConversationInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => MessageCreateOrConnectWithoutConversationInputSchema), z.lazy(() => MessageCreateOrConnectWithoutConversationInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => MessageUpsertWithWhereUniqueWithoutConversationInputSchema), z.lazy(() => MessageUpsertWithWhereUniqueWithoutConversationInputSchema).array() ]).optional(),
  createMany: z.lazy(() => MessageCreateManyConversationInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => MessageUpdateWithWhereUniqueWithoutConversationInputSchema), z.lazy(() => MessageUpdateWithWhereUniqueWithoutConversationInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => MessageUpdateManyWithWhereWithoutConversationInputSchema), z.lazy(() => MessageUpdateManyWithWhereWithoutConversationInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => MessageScalarWhereInputSchema), z.lazy(() => MessageScalarWhereInputSchema).array() ]).optional(),
});

export const MessageUncheckedUpdateManyWithoutConversationNestedInputSchema: z.ZodType<Prisma.MessageUncheckedUpdateManyWithoutConversationNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => MessageCreateWithoutConversationInputSchema), z.lazy(() => MessageCreateWithoutConversationInputSchema).array(), z.lazy(() => MessageUncheckedCreateWithoutConversationInputSchema), z.lazy(() => MessageUncheckedCreateWithoutConversationInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => MessageCreateOrConnectWithoutConversationInputSchema), z.lazy(() => MessageCreateOrConnectWithoutConversationInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => MessageUpsertWithWhereUniqueWithoutConversationInputSchema), z.lazy(() => MessageUpsertWithWhereUniqueWithoutConversationInputSchema).array() ]).optional(),
  createMany: z.lazy(() => MessageCreateManyConversationInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => MessageWhereUniqueInputSchema), z.lazy(() => MessageWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => MessageUpdateWithWhereUniqueWithoutConversationInputSchema), z.lazy(() => MessageUpdateWithWhereUniqueWithoutConversationInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => MessageUpdateManyWithWhereWithoutConversationInputSchema), z.lazy(() => MessageUpdateManyWithWhereWithoutConversationInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => MessageScalarWhereInputSchema), z.lazy(() => MessageScalarWhereInputSchema).array() ]).optional(),
});

export const ConversationCreateNestedOneWithoutMessagesInputSchema: z.ZodType<Prisma.ConversationCreateNestedOneWithoutMessagesInput> = z.strictObject({
  create: z.union([ z.lazy(() => ConversationCreateWithoutMessagesInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutMessagesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ConversationCreateOrConnectWithoutMessagesInputSchema).optional(),
  connect: z.lazy(() => ConversationWhereUniqueInputSchema).optional(),
});

export const UserCreateNestedOneWithoutMessagesInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutMessagesInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutMessagesInputSchema), z.lazy(() => UserUncheckedCreateWithoutMessagesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutMessagesInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export const NullableDateTimeFieldUpdateOperationsInputSchema: z.ZodType<Prisma.NullableDateTimeFieldUpdateOperationsInput> = z.strictObject({
  set: z.coerce.date().optional().nullable(),
});

export const ConversationUpdateOneRequiredWithoutMessagesNestedInputSchema: z.ZodType<Prisma.ConversationUpdateOneRequiredWithoutMessagesNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ConversationCreateWithoutMessagesInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutMessagesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ConversationCreateOrConnectWithoutMessagesInputSchema).optional(),
  upsert: z.lazy(() => ConversationUpsertWithoutMessagesInputSchema).optional(),
  connect: z.lazy(() => ConversationWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => ConversationUpdateToOneWithWhereWithoutMessagesInputSchema), z.lazy(() => ConversationUpdateWithoutMessagesInputSchema), z.lazy(() => ConversationUncheckedUpdateWithoutMessagesInputSchema) ]).optional(),
});

export const UserUpdateOneRequiredWithoutMessagesNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutMessagesNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutMessagesInputSchema), z.lazy(() => UserUncheckedCreateWithoutMessagesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutMessagesInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutMessagesInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutMessagesInputSchema), z.lazy(() => UserUpdateWithoutMessagesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutMessagesInputSchema) ]).optional(),
});

export const UserCreateNestedOneWithoutEmail_tokensInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutEmail_tokensInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutEmail_tokensInputSchema), z.lazy(() => UserUncheckedCreateWithoutEmail_tokensInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutEmail_tokensInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
});

export const EnumEmailTokenTypeFieldUpdateOperationsInputSchema: z.ZodType<Prisma.EnumEmailTokenTypeFieldUpdateOperationsInput> = z.strictObject({
  set: z.lazy(() => EmailTokenTypeSchema).optional(),
});

export const UserUpdateOneRequiredWithoutEmail_tokensNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutEmail_tokensNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => UserCreateWithoutEmail_tokensInputSchema), z.lazy(() => UserUncheckedCreateWithoutEmail_tokensInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutEmail_tokensInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutEmail_tokensInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutEmail_tokensInputSchema), z.lazy(() => UserUpdateWithoutEmail_tokensInputSchema), z.lazy(() => UserUncheckedUpdateWithoutEmail_tokensInputSchema) ]).optional(),
});

export const NestedStringFilterSchema: z.ZodType<Prisma.NestedStringFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringFilterSchema) ]).optional(),
});

export const NestedStringNullableFilterSchema: z.ZodType<Prisma.NestedStringNullableFilter> = z.strictObject({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringNullableFilterSchema) ]).optional().nullable(),
});

export const NestedEnumRoleFilterSchema: z.ZodType<Prisma.NestedEnumRoleFilter> = z.strictObject({
  equals: z.lazy(() => RoleSchema).optional(),
  in: z.lazy(() => RoleSchema).array().optional(),
  notIn: z.lazy(() => RoleSchema).array().optional(),
  not: z.union([ z.lazy(() => RoleSchema), z.lazy(() => NestedEnumRoleFilterSchema) ]).optional(),
});

export const NestedBoolFilterSchema: z.ZodType<Prisma.NestedBoolFilter> = z.strictObject({
  equals: z.boolean().optional(),
  not: z.union([ z.boolean(),z.lazy(() => NestedBoolFilterSchema) ]).optional(),
});

export const NestedDateTimeFilterSchema: z.ZodType<Prisma.NestedDateTimeFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeFilterSchema) ]).optional(),
});

export const NestedStringWithAggregatesFilterSchema: z.ZodType<Prisma.NestedStringWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedStringFilterSchema).optional(),
  _max: z.lazy(() => NestedStringFilterSchema).optional(),
});

export const NestedIntFilterSchema: z.ZodType<Prisma.NestedIntFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntFilterSchema) ]).optional(),
});

export const NestedStringNullableWithAggregatesFilterSchema: z.ZodType<Prisma.NestedStringNullableWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringNullableWithAggregatesFilterSchema) ]).optional().nullable(),
  _count: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _min: z.lazy(() => NestedStringNullableFilterSchema).optional(),
  _max: z.lazy(() => NestedStringNullableFilterSchema).optional(),
});

export const NestedIntNullableFilterSchema: z.ZodType<Prisma.NestedIntNullableFilter> = z.strictObject({
  equals: z.number().optional().nullable(),
  in: z.number().array().optional().nullable(),
  notIn: z.number().array().optional().nullable(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntNullableFilterSchema) ]).optional().nullable(),
});

export const NestedEnumRoleWithAggregatesFilterSchema: z.ZodType<Prisma.NestedEnumRoleWithAggregatesFilter> = z.strictObject({
  equals: z.lazy(() => RoleSchema).optional(),
  in: z.lazy(() => RoleSchema).array().optional(),
  notIn: z.lazy(() => RoleSchema).array().optional(),
  not: z.union([ z.lazy(() => RoleSchema), z.lazy(() => NestedEnumRoleWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedEnumRoleFilterSchema).optional(),
  _max: z.lazy(() => NestedEnumRoleFilterSchema).optional(),
});

export const NestedBoolWithAggregatesFilterSchema: z.ZodType<Prisma.NestedBoolWithAggregatesFilter> = z.strictObject({
  equals: z.boolean().optional(),
  not: z.union([ z.boolean(),z.lazy(() => NestedBoolWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedBoolFilterSchema).optional(),
  _max: z.lazy(() => NestedBoolFilterSchema).optional(),
});

export const NestedDateTimeWithAggregatesFilterSchema: z.ZodType<Prisma.NestedDateTimeWithAggregatesFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeFilterSchema).optional(),
});

export const NestedIntWithAggregatesFilterSchema: z.ZodType<Prisma.NestedIntWithAggregatesFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _avg: z.lazy(() => NestedFloatFilterSchema).optional(),
  _sum: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedIntFilterSchema).optional(),
  _max: z.lazy(() => NestedIntFilterSchema).optional(),
});

export const NestedFloatFilterSchema: z.ZodType<Prisma.NestedFloatFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedFloatFilterSchema) ]).optional(),
});

export const NestedEnumExperienceFilterSchema: z.ZodType<Prisma.NestedEnumExperienceFilter> = z.strictObject({
  equals: z.lazy(() => ExperienceSchema).optional(),
  in: z.lazy(() => ExperienceSchema).array().optional(),
  notIn: z.lazy(() => ExperienceSchema).array().optional(),
  not: z.union([ z.lazy(() => ExperienceSchema), z.lazy(() => NestedEnumExperienceFilterSchema) ]).optional(),
});

export const NestedEnumApplicationStatusFilterSchema: z.ZodType<Prisma.NestedEnumApplicationStatusFilter> = z.strictObject({
  equals: z.lazy(() => ApplicationStatusSchema).optional(),
  in: z.lazy(() => ApplicationStatusSchema).array().optional(),
  notIn: z.lazy(() => ApplicationStatusSchema).array().optional(),
  not: z.union([ z.lazy(() => ApplicationStatusSchema), z.lazy(() => NestedEnumApplicationStatusFilterSchema) ]).optional(),
});

export const NestedEnumExperienceWithAggregatesFilterSchema: z.ZodType<Prisma.NestedEnumExperienceWithAggregatesFilter> = z.strictObject({
  equals: z.lazy(() => ExperienceSchema).optional(),
  in: z.lazy(() => ExperienceSchema).array().optional(),
  notIn: z.lazy(() => ExperienceSchema).array().optional(),
  not: z.union([ z.lazy(() => ExperienceSchema), z.lazy(() => NestedEnumExperienceWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedEnumExperienceFilterSchema).optional(),
  _max: z.lazy(() => NestedEnumExperienceFilterSchema).optional(),
});

export const NestedEnumApplicationStatusWithAggregatesFilterSchema: z.ZodType<Prisma.NestedEnumApplicationStatusWithAggregatesFilter> = z.strictObject({
  equals: z.lazy(() => ApplicationStatusSchema).optional(),
  in: z.lazy(() => ApplicationStatusSchema).array().optional(),
  notIn: z.lazy(() => ApplicationStatusSchema).array().optional(),
  not: z.union([ z.lazy(() => ApplicationStatusSchema), z.lazy(() => NestedEnumApplicationStatusWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedEnumApplicationStatusFilterSchema).optional(),
  _max: z.lazy(() => NestedEnumApplicationStatusFilterSchema).optional(),
});

export const NestedDateTimeNullableFilterSchema: z.ZodType<Prisma.NestedDateTimeNullableFilter> = z.strictObject({
  equals: z.coerce.date().optional().nullable(),
  in: z.coerce.date().array().optional().nullable(),
  notIn: z.coerce.date().array().optional().nullable(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeNullableFilterSchema) ]).optional().nullable(),
});

export const NestedDateTimeNullableWithAggregatesFilterSchema: z.ZodType<Prisma.NestedDateTimeNullableWithAggregatesFilter> = z.strictObject({
  equals: z.coerce.date().optional().nullable(),
  in: z.coerce.date().array().optional().nullable(),
  notIn: z.coerce.date().array().optional().nullable(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeNullableWithAggregatesFilterSchema) ]).optional().nullable(),
  _count: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeNullableFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeNullableFilterSchema).optional(),
});

export const NestedEnumEmailTokenTypeFilterSchema: z.ZodType<Prisma.NestedEnumEmailTokenTypeFilter> = z.strictObject({
  equals: z.lazy(() => EmailTokenTypeSchema).optional(),
  in: z.lazy(() => EmailTokenTypeSchema).array().optional(),
  notIn: z.lazy(() => EmailTokenTypeSchema).array().optional(),
  not: z.union([ z.lazy(() => EmailTokenTypeSchema), z.lazy(() => NestedEnumEmailTokenTypeFilterSchema) ]).optional(),
});

export const NestedEnumEmailTokenTypeWithAggregatesFilterSchema: z.ZodType<Prisma.NestedEnumEmailTokenTypeWithAggregatesFilter> = z.strictObject({
  equals: z.lazy(() => EmailTokenTypeSchema).optional(),
  in: z.lazy(() => EmailTokenTypeSchema).array().optional(),
  notIn: z.lazy(() => EmailTokenTypeSchema).array().optional(),
  not: z.union([ z.lazy(() => EmailTokenTypeSchema), z.lazy(() => NestedEnumEmailTokenTypeWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedEnumEmailTokenTypeFilterSchema).optional(),
  _max: z.lazy(() => NestedEnumEmailTokenTypeFilterSchema).optional(),
});

export const ProjectCreateWithoutAuthorInputSchema: z.ZodType<Prisma.ProjectCreateWithoutAuthorInput> = z.strictObject({
  id: z.string().optional(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
  likes: z.lazy(() => LikeCreateNestedManyWithoutProjectInputSchema).optional(),
  comments: z.lazy(() => CommentCreateNestedManyWithoutProjectInputSchema).optional(),
  attachments: z.lazy(() => AttachmentCreateNestedManyWithoutProjectInputSchema).optional(),
  applications: z.lazy(() => ApplicationCreateNestedManyWithoutProjectInputSchema).optional(),
  reviews: z.lazy(() => ReviewCreateNestedManyWithoutProjectInputSchema).optional(),
});

export const ProjectUncheckedCreateWithoutAuthorInputSchema: z.ZodType<Prisma.ProjectUncheckedCreateWithoutAuthorInput> = z.strictObject({
  id: z.string().optional(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
  likes: z.lazy(() => LikeUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
});

export const ProjectCreateOrConnectWithoutAuthorInputSchema: z.ZodType<Prisma.ProjectCreateOrConnectWithoutAuthorInput> = z.strictObject({
  where: z.lazy(() => ProjectWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ProjectCreateWithoutAuthorInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutAuthorInputSchema) ]),
});

export const ProjectCreateManyAuthorInputEnvelopeSchema: z.ZodType<Prisma.ProjectCreateManyAuthorInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => ProjectCreateManyAuthorInputSchema), z.lazy(() => ProjectCreateManyAuthorInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const LikeCreateWithoutUserInputSchema: z.ZodType<Prisma.LikeCreateWithoutUserInput> = z.strictObject({
  created_at: z.coerce.date().optional(),
  project: z.lazy(() => ProjectCreateNestedOneWithoutLikesInputSchema),
});

export const LikeUncheckedCreateWithoutUserInputSchema: z.ZodType<Prisma.LikeUncheckedCreateWithoutUserInput> = z.strictObject({
  project_id: z.string(),
  created_at: z.coerce.date().optional(),
});

export const LikeCreateOrConnectWithoutUserInputSchema: z.ZodType<Prisma.LikeCreateOrConnectWithoutUserInput> = z.strictObject({
  where: z.lazy(() => LikeWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => LikeCreateWithoutUserInputSchema), z.lazy(() => LikeUncheckedCreateWithoutUserInputSchema) ]),
});

export const LikeCreateManyUserInputEnvelopeSchema: z.ZodType<Prisma.LikeCreateManyUserInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => LikeCreateManyUserInputSchema), z.lazy(() => LikeCreateManyUserInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const CommentCreateWithoutAuthorInputSchema: z.ZodType<Prisma.CommentCreateWithoutAuthorInput> = z.strictObject({
  id: z.string().optional(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
  project: z.lazy(() => ProjectCreateNestedOneWithoutCommentsInputSchema),
});

export const CommentUncheckedCreateWithoutAuthorInputSchema: z.ZodType<Prisma.CommentUncheckedCreateWithoutAuthorInput> = z.strictObject({
  id: z.string().optional(),
  project_id: z.string(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
});

export const CommentCreateOrConnectWithoutAuthorInputSchema: z.ZodType<Prisma.CommentCreateOrConnectWithoutAuthorInput> = z.strictObject({
  where: z.lazy(() => CommentWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => CommentCreateWithoutAuthorInputSchema), z.lazy(() => CommentUncheckedCreateWithoutAuthorInputSchema) ]),
});

export const CommentCreateManyAuthorInputEnvelopeSchema: z.ZodType<Prisma.CommentCreateManyAuthorInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => CommentCreateManyAuthorInputSchema), z.lazy(() => CommentCreateManyAuthorInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const ApplicationCreateWithoutApplicantInputSchema: z.ZodType<Prisma.ApplicationCreateWithoutApplicantInput> = z.strictObject({
  id: z.string().optional(),
  experience: z.lazy(() => ExperienceSchema),
  comment: z.string(),
  status: z.lazy(() => ApplicationStatusSchema).optional(),
  applied_at: z.coerce.date().optional(),
  project: z.lazy(() => ProjectCreateNestedOneWithoutApplicationsInputSchema),
});

export const ApplicationUncheckedCreateWithoutApplicantInputSchema: z.ZodType<Prisma.ApplicationUncheckedCreateWithoutApplicantInput> = z.strictObject({
  id: z.string().optional(),
  project_id: z.string(),
  experience: z.lazy(() => ExperienceSchema),
  comment: z.string(),
  status: z.lazy(() => ApplicationStatusSchema).optional(),
  applied_at: z.coerce.date().optional(),
});

export const ApplicationCreateOrConnectWithoutApplicantInputSchema: z.ZodType<Prisma.ApplicationCreateOrConnectWithoutApplicantInput> = z.strictObject({
  where: z.lazy(() => ApplicationWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ApplicationCreateWithoutApplicantInputSchema), z.lazy(() => ApplicationUncheckedCreateWithoutApplicantInputSchema) ]),
});

export const ApplicationCreateManyApplicantInputEnvelopeSchema: z.ZodType<Prisma.ApplicationCreateManyApplicantInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => ApplicationCreateManyApplicantInputSchema), z.lazy(() => ApplicationCreateManyApplicantInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const ReviewCreateWithoutAuthorInputSchema: z.ZodType<Prisma.ReviewCreateWithoutAuthorInput> = z.strictObject({
  id: z.string().optional(),
  rating: z.number().int(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
  project: z.lazy(() => ProjectCreateNestedOneWithoutReviewsInputSchema),
});

export const ReviewUncheckedCreateWithoutAuthorInputSchema: z.ZodType<Prisma.ReviewUncheckedCreateWithoutAuthorInput> = z.strictObject({
  id: z.string().optional(),
  project_id: z.string(),
  rating: z.number().int(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
});

export const ReviewCreateOrConnectWithoutAuthorInputSchema: z.ZodType<Prisma.ReviewCreateOrConnectWithoutAuthorInput> = z.strictObject({
  where: z.lazy(() => ReviewWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ReviewCreateWithoutAuthorInputSchema), z.lazy(() => ReviewUncheckedCreateWithoutAuthorInputSchema) ]),
});

export const ReviewCreateManyAuthorInputEnvelopeSchema: z.ZodType<Prisma.ReviewCreateManyAuthorInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => ReviewCreateManyAuthorInputSchema), z.lazy(() => ReviewCreateManyAuthorInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const EmailTokenCreateWithoutUserInputSchema: z.ZodType<Prisma.EmailTokenCreateWithoutUserInput> = z.strictObject({
  id: z.string().optional(),
  token: z.string(),
  type: z.lazy(() => EmailTokenTypeSchema),
  new_email: z.string().optional().nullable(),
  expires_at: z.coerce.date(),
  used_at: z.coerce.date().optional().nullable(),
});

export const EmailTokenUncheckedCreateWithoutUserInputSchema: z.ZodType<Prisma.EmailTokenUncheckedCreateWithoutUserInput> = z.strictObject({
  id: z.string().optional(),
  token: z.string(),
  type: z.lazy(() => EmailTokenTypeSchema),
  new_email: z.string().optional().nullable(),
  expires_at: z.coerce.date(),
  used_at: z.coerce.date().optional().nullable(),
});

export const EmailTokenCreateOrConnectWithoutUserInputSchema: z.ZodType<Prisma.EmailTokenCreateOrConnectWithoutUserInput> = z.strictObject({
  where: z.lazy(() => EmailTokenWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => EmailTokenCreateWithoutUserInputSchema), z.lazy(() => EmailTokenUncheckedCreateWithoutUserInputSchema) ]),
});

export const EmailTokenCreateManyUserInputEnvelopeSchema: z.ZodType<Prisma.EmailTokenCreateManyUserInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => EmailTokenCreateManyUserInputSchema), z.lazy(() => EmailTokenCreateManyUserInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const ConversationCreateWithoutParticipant_aInputSchema: z.ZodType<Prisma.ConversationCreateWithoutParticipant_aInput> = z.strictObject({
  id: z.string().optional(),
  created_at: z.coerce.date().optional(),
  last_message_at: z.coerce.date().optional(),
  participant_b: z.lazy(() => UserCreateNestedOneWithoutConversations_as_bInputSchema),
  messages: z.lazy(() => MessageCreateNestedManyWithoutConversationInputSchema).optional(),
});

export const ConversationUncheckedCreateWithoutParticipant_aInputSchema: z.ZodType<Prisma.ConversationUncheckedCreateWithoutParticipant_aInput> = z.strictObject({
  id: z.string().optional(),
  participant_b_id: z.string(),
  created_at: z.coerce.date().optional(),
  last_message_at: z.coerce.date().optional(),
  messages: z.lazy(() => MessageUncheckedCreateNestedManyWithoutConversationInputSchema).optional(),
});

export const ConversationCreateOrConnectWithoutParticipant_aInputSchema: z.ZodType<Prisma.ConversationCreateOrConnectWithoutParticipant_aInput> = z.strictObject({
  where: z.lazy(() => ConversationWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ConversationCreateWithoutParticipant_aInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_aInputSchema) ]),
});

export const ConversationCreateManyParticipant_aInputEnvelopeSchema: z.ZodType<Prisma.ConversationCreateManyParticipant_aInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => ConversationCreateManyParticipant_aInputSchema), z.lazy(() => ConversationCreateManyParticipant_aInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const ConversationCreateWithoutParticipant_bInputSchema: z.ZodType<Prisma.ConversationCreateWithoutParticipant_bInput> = z.strictObject({
  id: z.string().optional(),
  created_at: z.coerce.date().optional(),
  last_message_at: z.coerce.date().optional(),
  participant_a: z.lazy(() => UserCreateNestedOneWithoutConversations_as_aInputSchema),
  messages: z.lazy(() => MessageCreateNestedManyWithoutConversationInputSchema).optional(),
});

export const ConversationUncheckedCreateWithoutParticipant_bInputSchema: z.ZodType<Prisma.ConversationUncheckedCreateWithoutParticipant_bInput> = z.strictObject({
  id: z.string().optional(),
  participant_a_id: z.string(),
  created_at: z.coerce.date().optional(),
  last_message_at: z.coerce.date().optional(),
  messages: z.lazy(() => MessageUncheckedCreateNestedManyWithoutConversationInputSchema).optional(),
});

export const ConversationCreateOrConnectWithoutParticipant_bInputSchema: z.ZodType<Prisma.ConversationCreateOrConnectWithoutParticipant_bInput> = z.strictObject({
  where: z.lazy(() => ConversationWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ConversationCreateWithoutParticipant_bInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_bInputSchema) ]),
});

export const ConversationCreateManyParticipant_bInputEnvelopeSchema: z.ZodType<Prisma.ConversationCreateManyParticipant_bInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => ConversationCreateManyParticipant_bInputSchema), z.lazy(() => ConversationCreateManyParticipant_bInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const MessageCreateWithoutSenderInputSchema: z.ZodType<Prisma.MessageCreateWithoutSenderInput> = z.strictObject({
  id: z.string().optional(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
  read_at: z.coerce.date().optional().nullable(),
  conversation: z.lazy(() => ConversationCreateNestedOneWithoutMessagesInputSchema),
});

export const MessageUncheckedCreateWithoutSenderInputSchema: z.ZodType<Prisma.MessageUncheckedCreateWithoutSenderInput> = z.strictObject({
  id: z.string().optional(),
  conversation_id: z.string(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
  read_at: z.coerce.date().optional().nullable(),
});

export const MessageCreateOrConnectWithoutSenderInputSchema: z.ZodType<Prisma.MessageCreateOrConnectWithoutSenderInput> = z.strictObject({
  where: z.lazy(() => MessageWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => MessageCreateWithoutSenderInputSchema), z.lazy(() => MessageUncheckedCreateWithoutSenderInputSchema) ]),
});

export const MessageCreateManySenderInputEnvelopeSchema: z.ZodType<Prisma.MessageCreateManySenderInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => MessageCreateManySenderInputSchema), z.lazy(() => MessageCreateManySenderInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const ProjectUpsertWithWhereUniqueWithoutAuthorInputSchema: z.ZodType<Prisma.ProjectUpsertWithWhereUniqueWithoutAuthorInput> = z.strictObject({
  where: z.lazy(() => ProjectWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => ProjectUpdateWithoutAuthorInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutAuthorInputSchema) ]),
  create: z.union([ z.lazy(() => ProjectCreateWithoutAuthorInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutAuthorInputSchema) ]),
});

export const ProjectUpdateWithWhereUniqueWithoutAuthorInputSchema: z.ZodType<Prisma.ProjectUpdateWithWhereUniqueWithoutAuthorInput> = z.strictObject({
  where: z.lazy(() => ProjectWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ProjectUpdateWithoutAuthorInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutAuthorInputSchema) ]),
});

export const ProjectUpdateManyWithWhereWithoutAuthorInputSchema: z.ZodType<Prisma.ProjectUpdateManyWithWhereWithoutAuthorInput> = z.strictObject({
  where: z.lazy(() => ProjectScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ProjectUpdateManyMutationInputSchema), z.lazy(() => ProjectUncheckedUpdateManyWithoutAuthorInputSchema) ]),
});

export const ProjectScalarWhereInputSchema: z.ZodType<Prisma.ProjectScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ProjectScalarWhereInputSchema), z.lazy(() => ProjectScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ProjectScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ProjectScalarWhereInputSchema), z.lazy(() => ProjectScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  author_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  description: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  category: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  tags: z.lazy(() => StringNullableListFilterSchema).optional(),
  testing_slots: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  url: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  idea: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  is_liked: z.union([ z.lazy(() => BoolFilterSchema), z.boolean() ]).optional(),
  status_signed: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const LikeUpsertWithWhereUniqueWithoutUserInputSchema: z.ZodType<Prisma.LikeUpsertWithWhereUniqueWithoutUserInput> = z.strictObject({
  where: z.lazy(() => LikeWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => LikeUpdateWithoutUserInputSchema), z.lazy(() => LikeUncheckedUpdateWithoutUserInputSchema) ]),
  create: z.union([ z.lazy(() => LikeCreateWithoutUserInputSchema), z.lazy(() => LikeUncheckedCreateWithoutUserInputSchema) ]),
});

export const LikeUpdateWithWhereUniqueWithoutUserInputSchema: z.ZodType<Prisma.LikeUpdateWithWhereUniqueWithoutUserInput> = z.strictObject({
  where: z.lazy(() => LikeWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => LikeUpdateWithoutUserInputSchema), z.lazy(() => LikeUncheckedUpdateWithoutUserInputSchema) ]),
});

export const LikeUpdateManyWithWhereWithoutUserInputSchema: z.ZodType<Prisma.LikeUpdateManyWithWhereWithoutUserInput> = z.strictObject({
  where: z.lazy(() => LikeScalarWhereInputSchema),
  data: z.union([ z.lazy(() => LikeUpdateManyMutationInputSchema), z.lazy(() => LikeUncheckedUpdateManyWithoutUserInputSchema) ]),
});

export const LikeScalarWhereInputSchema: z.ZodType<Prisma.LikeScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => LikeScalarWhereInputSchema), z.lazy(() => LikeScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => LikeScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => LikeScalarWhereInputSchema), z.lazy(() => LikeScalarWhereInputSchema).array() ]).optional(),
  user_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const CommentUpsertWithWhereUniqueWithoutAuthorInputSchema: z.ZodType<Prisma.CommentUpsertWithWhereUniqueWithoutAuthorInput> = z.strictObject({
  where: z.lazy(() => CommentWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => CommentUpdateWithoutAuthorInputSchema), z.lazy(() => CommentUncheckedUpdateWithoutAuthorInputSchema) ]),
  create: z.union([ z.lazy(() => CommentCreateWithoutAuthorInputSchema), z.lazy(() => CommentUncheckedCreateWithoutAuthorInputSchema) ]),
});

export const CommentUpdateWithWhereUniqueWithoutAuthorInputSchema: z.ZodType<Prisma.CommentUpdateWithWhereUniqueWithoutAuthorInput> = z.strictObject({
  where: z.lazy(() => CommentWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => CommentUpdateWithoutAuthorInputSchema), z.lazy(() => CommentUncheckedUpdateWithoutAuthorInputSchema) ]),
});

export const CommentUpdateManyWithWhereWithoutAuthorInputSchema: z.ZodType<Prisma.CommentUpdateManyWithWhereWithoutAuthorInput> = z.strictObject({
  where: z.lazy(() => CommentScalarWhereInputSchema),
  data: z.union([ z.lazy(() => CommentUpdateManyMutationInputSchema), z.lazy(() => CommentUncheckedUpdateManyWithoutAuthorInputSchema) ]),
});

export const CommentScalarWhereInputSchema: z.ZodType<Prisma.CommentScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => CommentScalarWhereInputSchema), z.lazy(() => CommentScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => CommentScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => CommentScalarWhereInputSchema), z.lazy(() => CommentScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  author_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  text: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const ApplicationUpsertWithWhereUniqueWithoutApplicantInputSchema: z.ZodType<Prisma.ApplicationUpsertWithWhereUniqueWithoutApplicantInput> = z.strictObject({
  where: z.lazy(() => ApplicationWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => ApplicationUpdateWithoutApplicantInputSchema), z.lazy(() => ApplicationUncheckedUpdateWithoutApplicantInputSchema) ]),
  create: z.union([ z.lazy(() => ApplicationCreateWithoutApplicantInputSchema), z.lazy(() => ApplicationUncheckedCreateWithoutApplicantInputSchema) ]),
});

export const ApplicationUpdateWithWhereUniqueWithoutApplicantInputSchema: z.ZodType<Prisma.ApplicationUpdateWithWhereUniqueWithoutApplicantInput> = z.strictObject({
  where: z.lazy(() => ApplicationWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ApplicationUpdateWithoutApplicantInputSchema), z.lazy(() => ApplicationUncheckedUpdateWithoutApplicantInputSchema) ]),
});

export const ApplicationUpdateManyWithWhereWithoutApplicantInputSchema: z.ZodType<Prisma.ApplicationUpdateManyWithWhereWithoutApplicantInput> = z.strictObject({
  where: z.lazy(() => ApplicationScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ApplicationUpdateManyMutationInputSchema), z.lazy(() => ApplicationUncheckedUpdateManyWithoutApplicantInputSchema) ]),
});

export const ApplicationScalarWhereInputSchema: z.ZodType<Prisma.ApplicationScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ApplicationScalarWhereInputSchema), z.lazy(() => ApplicationScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ApplicationScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ApplicationScalarWhereInputSchema), z.lazy(() => ApplicationScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  applicant_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  experience: z.union([ z.lazy(() => EnumExperienceFilterSchema), z.lazy(() => ExperienceSchema) ]).optional(),
  comment: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  status: z.union([ z.lazy(() => EnumApplicationStatusFilterSchema), z.lazy(() => ApplicationStatusSchema) ]).optional(),
  applied_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const ReviewUpsertWithWhereUniqueWithoutAuthorInputSchema: z.ZodType<Prisma.ReviewUpsertWithWhereUniqueWithoutAuthorInput> = z.strictObject({
  where: z.lazy(() => ReviewWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => ReviewUpdateWithoutAuthorInputSchema), z.lazy(() => ReviewUncheckedUpdateWithoutAuthorInputSchema) ]),
  create: z.union([ z.lazy(() => ReviewCreateWithoutAuthorInputSchema), z.lazy(() => ReviewUncheckedCreateWithoutAuthorInputSchema) ]),
});

export const ReviewUpdateWithWhereUniqueWithoutAuthorInputSchema: z.ZodType<Prisma.ReviewUpdateWithWhereUniqueWithoutAuthorInput> = z.strictObject({
  where: z.lazy(() => ReviewWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ReviewUpdateWithoutAuthorInputSchema), z.lazy(() => ReviewUncheckedUpdateWithoutAuthorInputSchema) ]),
});

export const ReviewUpdateManyWithWhereWithoutAuthorInputSchema: z.ZodType<Prisma.ReviewUpdateManyWithWhereWithoutAuthorInput> = z.strictObject({
  where: z.lazy(() => ReviewScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ReviewUpdateManyMutationInputSchema), z.lazy(() => ReviewUncheckedUpdateManyWithoutAuthorInputSchema) ]),
});

export const ReviewScalarWhereInputSchema: z.ZodType<Prisma.ReviewScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ReviewScalarWhereInputSchema), z.lazy(() => ReviewScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ReviewScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ReviewScalarWhereInputSchema), z.lazy(() => ReviewScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  author_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  rating: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  text: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const EmailTokenUpsertWithWhereUniqueWithoutUserInputSchema: z.ZodType<Prisma.EmailTokenUpsertWithWhereUniqueWithoutUserInput> = z.strictObject({
  where: z.lazy(() => EmailTokenWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => EmailTokenUpdateWithoutUserInputSchema), z.lazy(() => EmailTokenUncheckedUpdateWithoutUserInputSchema) ]),
  create: z.union([ z.lazy(() => EmailTokenCreateWithoutUserInputSchema), z.lazy(() => EmailTokenUncheckedCreateWithoutUserInputSchema) ]),
});

export const EmailTokenUpdateWithWhereUniqueWithoutUserInputSchema: z.ZodType<Prisma.EmailTokenUpdateWithWhereUniqueWithoutUserInput> = z.strictObject({
  where: z.lazy(() => EmailTokenWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => EmailTokenUpdateWithoutUserInputSchema), z.lazy(() => EmailTokenUncheckedUpdateWithoutUserInputSchema) ]),
});

export const EmailTokenUpdateManyWithWhereWithoutUserInputSchema: z.ZodType<Prisma.EmailTokenUpdateManyWithWhereWithoutUserInput> = z.strictObject({
  where: z.lazy(() => EmailTokenScalarWhereInputSchema),
  data: z.union([ z.lazy(() => EmailTokenUpdateManyMutationInputSchema), z.lazy(() => EmailTokenUncheckedUpdateManyWithoutUserInputSchema) ]),
});

export const EmailTokenScalarWhereInputSchema: z.ZodType<Prisma.EmailTokenScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => EmailTokenScalarWhereInputSchema), z.lazy(() => EmailTokenScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => EmailTokenScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => EmailTokenScalarWhereInputSchema), z.lazy(() => EmailTokenScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  user_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  token: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  type: z.union([ z.lazy(() => EnumEmailTokenTypeFilterSchema), z.lazy(() => EmailTokenTypeSchema) ]).optional(),
  new_email: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  expires_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  used_at: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
});

export const ConversationUpsertWithWhereUniqueWithoutParticipant_aInputSchema: z.ZodType<Prisma.ConversationUpsertWithWhereUniqueWithoutParticipant_aInput> = z.strictObject({
  where: z.lazy(() => ConversationWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => ConversationUpdateWithoutParticipant_aInputSchema), z.lazy(() => ConversationUncheckedUpdateWithoutParticipant_aInputSchema) ]),
  create: z.union([ z.lazy(() => ConversationCreateWithoutParticipant_aInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_aInputSchema) ]),
});

export const ConversationUpdateWithWhereUniqueWithoutParticipant_aInputSchema: z.ZodType<Prisma.ConversationUpdateWithWhereUniqueWithoutParticipant_aInput> = z.strictObject({
  where: z.lazy(() => ConversationWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ConversationUpdateWithoutParticipant_aInputSchema), z.lazy(() => ConversationUncheckedUpdateWithoutParticipant_aInputSchema) ]),
});

export const ConversationUpdateManyWithWhereWithoutParticipant_aInputSchema: z.ZodType<Prisma.ConversationUpdateManyWithWhereWithoutParticipant_aInput> = z.strictObject({
  where: z.lazy(() => ConversationScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ConversationUpdateManyMutationInputSchema), z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_aInputSchema) ]),
});

export const ConversationScalarWhereInputSchema: z.ZodType<Prisma.ConversationScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ConversationScalarWhereInputSchema), z.lazy(() => ConversationScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ConversationScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ConversationScalarWhereInputSchema), z.lazy(() => ConversationScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  participant_a_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  participant_b_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  last_message_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const ConversationUpsertWithWhereUniqueWithoutParticipant_bInputSchema: z.ZodType<Prisma.ConversationUpsertWithWhereUniqueWithoutParticipant_bInput> = z.strictObject({
  where: z.lazy(() => ConversationWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => ConversationUpdateWithoutParticipant_bInputSchema), z.lazy(() => ConversationUncheckedUpdateWithoutParticipant_bInputSchema) ]),
  create: z.union([ z.lazy(() => ConversationCreateWithoutParticipant_bInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutParticipant_bInputSchema) ]),
});

export const ConversationUpdateWithWhereUniqueWithoutParticipant_bInputSchema: z.ZodType<Prisma.ConversationUpdateWithWhereUniqueWithoutParticipant_bInput> = z.strictObject({
  where: z.lazy(() => ConversationWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ConversationUpdateWithoutParticipant_bInputSchema), z.lazy(() => ConversationUncheckedUpdateWithoutParticipant_bInputSchema) ]),
});

export const ConversationUpdateManyWithWhereWithoutParticipant_bInputSchema: z.ZodType<Prisma.ConversationUpdateManyWithWhereWithoutParticipant_bInput> = z.strictObject({
  where: z.lazy(() => ConversationScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ConversationUpdateManyMutationInputSchema), z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_bInputSchema) ]),
});

export const MessageUpsertWithWhereUniqueWithoutSenderInputSchema: z.ZodType<Prisma.MessageUpsertWithWhereUniqueWithoutSenderInput> = z.strictObject({
  where: z.lazy(() => MessageWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => MessageUpdateWithoutSenderInputSchema), z.lazy(() => MessageUncheckedUpdateWithoutSenderInputSchema) ]),
  create: z.union([ z.lazy(() => MessageCreateWithoutSenderInputSchema), z.lazy(() => MessageUncheckedCreateWithoutSenderInputSchema) ]),
});

export const MessageUpdateWithWhereUniqueWithoutSenderInputSchema: z.ZodType<Prisma.MessageUpdateWithWhereUniqueWithoutSenderInput> = z.strictObject({
  where: z.lazy(() => MessageWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => MessageUpdateWithoutSenderInputSchema), z.lazy(() => MessageUncheckedUpdateWithoutSenderInputSchema) ]),
});

export const MessageUpdateManyWithWhereWithoutSenderInputSchema: z.ZodType<Prisma.MessageUpdateManyWithWhereWithoutSenderInput> = z.strictObject({
  where: z.lazy(() => MessageScalarWhereInputSchema),
  data: z.union([ z.lazy(() => MessageUpdateManyMutationInputSchema), z.lazy(() => MessageUncheckedUpdateManyWithoutSenderInputSchema) ]),
});

export const MessageScalarWhereInputSchema: z.ZodType<Prisma.MessageScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => MessageScalarWhereInputSchema), z.lazy(() => MessageScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => MessageScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => MessageScalarWhereInputSchema), z.lazy(() => MessageScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  conversation_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  sender_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  text: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  read_at: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
});

export const UserCreateWithoutProjectsInputSchema: z.ZodType<Prisma.UserCreateWithoutProjectsInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  likes: z.lazy(() => LikeCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserUncheckedCreateWithoutProjectsInputSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutProjectsInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  likes: z.lazy(() => LikeUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserCreateOrConnectWithoutProjectsInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutProjectsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutProjectsInputSchema), z.lazy(() => UserUncheckedCreateWithoutProjectsInputSchema) ]),
});

export const LikeCreateWithoutProjectInputSchema: z.ZodType<Prisma.LikeCreateWithoutProjectInput> = z.strictObject({
  created_at: z.coerce.date().optional(),
  user: z.lazy(() => UserCreateNestedOneWithoutLikesInputSchema),
});

export const LikeUncheckedCreateWithoutProjectInputSchema: z.ZodType<Prisma.LikeUncheckedCreateWithoutProjectInput> = z.strictObject({
  user_id: z.string(),
  created_at: z.coerce.date().optional(),
});

export const LikeCreateOrConnectWithoutProjectInputSchema: z.ZodType<Prisma.LikeCreateOrConnectWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => LikeWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => LikeCreateWithoutProjectInputSchema), z.lazy(() => LikeUncheckedCreateWithoutProjectInputSchema) ]),
});

export const LikeCreateManyProjectInputEnvelopeSchema: z.ZodType<Prisma.LikeCreateManyProjectInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => LikeCreateManyProjectInputSchema), z.lazy(() => LikeCreateManyProjectInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const CommentCreateWithoutProjectInputSchema: z.ZodType<Prisma.CommentCreateWithoutProjectInput> = z.strictObject({
  id: z.string().optional(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
  author: z.lazy(() => UserCreateNestedOneWithoutCommentsInputSchema),
});

export const CommentUncheckedCreateWithoutProjectInputSchema: z.ZodType<Prisma.CommentUncheckedCreateWithoutProjectInput> = z.strictObject({
  id: z.string().optional(),
  author_id: z.string(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
});

export const CommentCreateOrConnectWithoutProjectInputSchema: z.ZodType<Prisma.CommentCreateOrConnectWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => CommentWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => CommentCreateWithoutProjectInputSchema), z.lazy(() => CommentUncheckedCreateWithoutProjectInputSchema) ]),
});

export const CommentCreateManyProjectInputEnvelopeSchema: z.ZodType<Prisma.CommentCreateManyProjectInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => CommentCreateManyProjectInputSchema), z.lazy(() => CommentCreateManyProjectInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const AttachmentCreateWithoutProjectInputSchema: z.ZodType<Prisma.AttachmentCreateWithoutProjectInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  url: z.string(),
  type: z.string(),
  created_at: z.coerce.date().optional(),
});

export const AttachmentUncheckedCreateWithoutProjectInputSchema: z.ZodType<Prisma.AttachmentUncheckedCreateWithoutProjectInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  url: z.string(),
  type: z.string(),
  created_at: z.coerce.date().optional(),
});

export const AttachmentCreateOrConnectWithoutProjectInputSchema: z.ZodType<Prisma.AttachmentCreateOrConnectWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => AttachmentWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => AttachmentCreateWithoutProjectInputSchema), z.lazy(() => AttachmentUncheckedCreateWithoutProjectInputSchema) ]),
});

export const AttachmentCreateManyProjectInputEnvelopeSchema: z.ZodType<Prisma.AttachmentCreateManyProjectInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => AttachmentCreateManyProjectInputSchema), z.lazy(() => AttachmentCreateManyProjectInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const ApplicationCreateWithoutProjectInputSchema: z.ZodType<Prisma.ApplicationCreateWithoutProjectInput> = z.strictObject({
  id: z.string().optional(),
  experience: z.lazy(() => ExperienceSchema),
  comment: z.string(),
  status: z.lazy(() => ApplicationStatusSchema).optional(),
  applied_at: z.coerce.date().optional(),
  applicant: z.lazy(() => UserCreateNestedOneWithoutApplicationsInputSchema),
});

export const ApplicationUncheckedCreateWithoutProjectInputSchema: z.ZodType<Prisma.ApplicationUncheckedCreateWithoutProjectInput> = z.strictObject({
  id: z.string().optional(),
  applicant_id: z.string(),
  experience: z.lazy(() => ExperienceSchema),
  comment: z.string(),
  status: z.lazy(() => ApplicationStatusSchema).optional(),
  applied_at: z.coerce.date().optional(),
});

export const ApplicationCreateOrConnectWithoutProjectInputSchema: z.ZodType<Prisma.ApplicationCreateOrConnectWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => ApplicationWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ApplicationCreateWithoutProjectInputSchema), z.lazy(() => ApplicationUncheckedCreateWithoutProjectInputSchema) ]),
});

export const ApplicationCreateManyProjectInputEnvelopeSchema: z.ZodType<Prisma.ApplicationCreateManyProjectInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => ApplicationCreateManyProjectInputSchema), z.lazy(() => ApplicationCreateManyProjectInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const ReviewCreateWithoutProjectInputSchema: z.ZodType<Prisma.ReviewCreateWithoutProjectInput> = z.strictObject({
  id: z.string().optional(),
  rating: z.number().int(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
  author: z.lazy(() => UserCreateNestedOneWithoutReviewsInputSchema),
});

export const ReviewUncheckedCreateWithoutProjectInputSchema: z.ZodType<Prisma.ReviewUncheckedCreateWithoutProjectInput> = z.strictObject({
  id: z.string().optional(),
  author_id: z.string(),
  rating: z.number().int(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
});

export const ReviewCreateOrConnectWithoutProjectInputSchema: z.ZodType<Prisma.ReviewCreateOrConnectWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => ReviewWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ReviewCreateWithoutProjectInputSchema), z.lazy(() => ReviewUncheckedCreateWithoutProjectInputSchema) ]),
});

export const ReviewCreateManyProjectInputEnvelopeSchema: z.ZodType<Prisma.ReviewCreateManyProjectInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => ReviewCreateManyProjectInputSchema), z.lazy(() => ReviewCreateManyProjectInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const UserUpsertWithoutProjectsInputSchema: z.ZodType<Prisma.UserUpsertWithoutProjectsInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutProjectsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutProjectsInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutProjectsInputSchema), z.lazy(() => UserUncheckedCreateWithoutProjectsInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export const UserUpdateToOneWithWhereWithoutProjectsInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutProjectsInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutProjectsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutProjectsInputSchema) ]),
});

export const UserUpdateWithoutProjectsInputSchema: z.ZodType<Prisma.UserUpdateWithoutProjectsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  likes: z.lazy(() => LikeUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const UserUncheckedUpdateWithoutProjectsInputSchema: z.ZodType<Prisma.UserUncheckedUpdateWithoutProjectsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  likes: z.lazy(() => LikeUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const LikeUpsertWithWhereUniqueWithoutProjectInputSchema: z.ZodType<Prisma.LikeUpsertWithWhereUniqueWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => LikeWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => LikeUpdateWithoutProjectInputSchema), z.lazy(() => LikeUncheckedUpdateWithoutProjectInputSchema) ]),
  create: z.union([ z.lazy(() => LikeCreateWithoutProjectInputSchema), z.lazy(() => LikeUncheckedCreateWithoutProjectInputSchema) ]),
});

export const LikeUpdateWithWhereUniqueWithoutProjectInputSchema: z.ZodType<Prisma.LikeUpdateWithWhereUniqueWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => LikeWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => LikeUpdateWithoutProjectInputSchema), z.lazy(() => LikeUncheckedUpdateWithoutProjectInputSchema) ]),
});

export const LikeUpdateManyWithWhereWithoutProjectInputSchema: z.ZodType<Prisma.LikeUpdateManyWithWhereWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => LikeScalarWhereInputSchema),
  data: z.union([ z.lazy(() => LikeUpdateManyMutationInputSchema), z.lazy(() => LikeUncheckedUpdateManyWithoutProjectInputSchema) ]),
});

export const CommentUpsertWithWhereUniqueWithoutProjectInputSchema: z.ZodType<Prisma.CommentUpsertWithWhereUniqueWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => CommentWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => CommentUpdateWithoutProjectInputSchema), z.lazy(() => CommentUncheckedUpdateWithoutProjectInputSchema) ]),
  create: z.union([ z.lazy(() => CommentCreateWithoutProjectInputSchema), z.lazy(() => CommentUncheckedCreateWithoutProjectInputSchema) ]),
});

export const CommentUpdateWithWhereUniqueWithoutProjectInputSchema: z.ZodType<Prisma.CommentUpdateWithWhereUniqueWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => CommentWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => CommentUpdateWithoutProjectInputSchema), z.lazy(() => CommentUncheckedUpdateWithoutProjectInputSchema) ]),
});

export const CommentUpdateManyWithWhereWithoutProjectInputSchema: z.ZodType<Prisma.CommentUpdateManyWithWhereWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => CommentScalarWhereInputSchema),
  data: z.union([ z.lazy(() => CommentUpdateManyMutationInputSchema), z.lazy(() => CommentUncheckedUpdateManyWithoutProjectInputSchema) ]),
});

export const AttachmentUpsertWithWhereUniqueWithoutProjectInputSchema: z.ZodType<Prisma.AttachmentUpsertWithWhereUniqueWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => AttachmentWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => AttachmentUpdateWithoutProjectInputSchema), z.lazy(() => AttachmentUncheckedUpdateWithoutProjectInputSchema) ]),
  create: z.union([ z.lazy(() => AttachmentCreateWithoutProjectInputSchema), z.lazy(() => AttachmentUncheckedCreateWithoutProjectInputSchema) ]),
});

export const AttachmentUpdateWithWhereUniqueWithoutProjectInputSchema: z.ZodType<Prisma.AttachmentUpdateWithWhereUniqueWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => AttachmentWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => AttachmentUpdateWithoutProjectInputSchema), z.lazy(() => AttachmentUncheckedUpdateWithoutProjectInputSchema) ]),
});

export const AttachmentUpdateManyWithWhereWithoutProjectInputSchema: z.ZodType<Prisma.AttachmentUpdateManyWithWhereWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => AttachmentScalarWhereInputSchema),
  data: z.union([ z.lazy(() => AttachmentUpdateManyMutationInputSchema), z.lazy(() => AttachmentUncheckedUpdateManyWithoutProjectInputSchema) ]),
});

export const AttachmentScalarWhereInputSchema: z.ZodType<Prisma.AttachmentScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => AttachmentScalarWhereInputSchema), z.lazy(() => AttachmentScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => AttachmentScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => AttachmentScalarWhereInputSchema), z.lazy(() => AttachmentScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  project_id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  url: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  type: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  created_at: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const ApplicationUpsertWithWhereUniqueWithoutProjectInputSchema: z.ZodType<Prisma.ApplicationUpsertWithWhereUniqueWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => ApplicationWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => ApplicationUpdateWithoutProjectInputSchema), z.lazy(() => ApplicationUncheckedUpdateWithoutProjectInputSchema) ]),
  create: z.union([ z.lazy(() => ApplicationCreateWithoutProjectInputSchema), z.lazy(() => ApplicationUncheckedCreateWithoutProjectInputSchema) ]),
});

export const ApplicationUpdateWithWhereUniqueWithoutProjectInputSchema: z.ZodType<Prisma.ApplicationUpdateWithWhereUniqueWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => ApplicationWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ApplicationUpdateWithoutProjectInputSchema), z.lazy(() => ApplicationUncheckedUpdateWithoutProjectInputSchema) ]),
});

export const ApplicationUpdateManyWithWhereWithoutProjectInputSchema: z.ZodType<Prisma.ApplicationUpdateManyWithWhereWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => ApplicationScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ApplicationUpdateManyMutationInputSchema), z.lazy(() => ApplicationUncheckedUpdateManyWithoutProjectInputSchema) ]),
});

export const ReviewUpsertWithWhereUniqueWithoutProjectInputSchema: z.ZodType<Prisma.ReviewUpsertWithWhereUniqueWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => ReviewWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => ReviewUpdateWithoutProjectInputSchema), z.lazy(() => ReviewUncheckedUpdateWithoutProjectInputSchema) ]),
  create: z.union([ z.lazy(() => ReviewCreateWithoutProjectInputSchema), z.lazy(() => ReviewUncheckedCreateWithoutProjectInputSchema) ]),
});

export const ReviewUpdateWithWhereUniqueWithoutProjectInputSchema: z.ZodType<Prisma.ReviewUpdateWithWhereUniqueWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => ReviewWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ReviewUpdateWithoutProjectInputSchema), z.lazy(() => ReviewUncheckedUpdateWithoutProjectInputSchema) ]),
});

export const ReviewUpdateManyWithWhereWithoutProjectInputSchema: z.ZodType<Prisma.ReviewUpdateManyWithWhereWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => ReviewScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ReviewUpdateManyMutationInputSchema), z.lazy(() => ReviewUncheckedUpdateManyWithoutProjectInputSchema) ]),
});

export const UserCreateWithoutLikesInputSchema: z.ZodType<Prisma.UserCreateWithoutLikesInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectCreateNestedManyWithoutAuthorInputSchema).optional(),
  comments: z.lazy(() => CommentCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserUncheckedCreateWithoutLikesInputSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutLikesInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserCreateOrConnectWithoutLikesInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutLikesInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutLikesInputSchema), z.lazy(() => UserUncheckedCreateWithoutLikesInputSchema) ]),
});

export const ProjectCreateWithoutLikesInputSchema: z.ZodType<Prisma.ProjectCreateWithoutLikesInput> = z.strictObject({
  id: z.string().optional(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
  author: z.lazy(() => UserCreateNestedOneWithoutProjectsInputSchema),
  comments: z.lazy(() => CommentCreateNestedManyWithoutProjectInputSchema).optional(),
  attachments: z.lazy(() => AttachmentCreateNestedManyWithoutProjectInputSchema).optional(),
  applications: z.lazy(() => ApplicationCreateNestedManyWithoutProjectInputSchema).optional(),
  reviews: z.lazy(() => ReviewCreateNestedManyWithoutProjectInputSchema).optional(),
});

export const ProjectUncheckedCreateWithoutLikesInputSchema: z.ZodType<Prisma.ProjectUncheckedCreateWithoutLikesInput> = z.strictObject({
  id: z.string().optional(),
  author_id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
  comments: z.lazy(() => CommentUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
});

export const ProjectCreateOrConnectWithoutLikesInputSchema: z.ZodType<Prisma.ProjectCreateOrConnectWithoutLikesInput> = z.strictObject({
  where: z.lazy(() => ProjectWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ProjectCreateWithoutLikesInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutLikesInputSchema) ]),
});

export const UserUpsertWithoutLikesInputSchema: z.ZodType<Prisma.UserUpsertWithoutLikesInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutLikesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutLikesInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutLikesInputSchema), z.lazy(() => UserUncheckedCreateWithoutLikesInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export const UserUpdateToOneWithWhereWithoutLikesInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutLikesInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutLikesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutLikesInputSchema) ]),
});

export const UserUpdateWithoutLikesInputSchema: z.ZodType<Prisma.UserUpdateWithoutLikesInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUpdateManyWithoutAuthorNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const UserUncheckedUpdateWithoutLikesInputSchema: z.ZodType<Prisma.UserUncheckedUpdateWithoutLikesInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const ProjectUpsertWithoutLikesInputSchema: z.ZodType<Prisma.ProjectUpsertWithoutLikesInput> = z.strictObject({
  update: z.union([ z.lazy(() => ProjectUpdateWithoutLikesInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutLikesInputSchema) ]),
  create: z.union([ z.lazy(() => ProjectCreateWithoutLikesInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutLikesInputSchema) ]),
  where: z.lazy(() => ProjectWhereInputSchema).optional(),
});

export const ProjectUpdateToOneWithWhereWithoutLikesInputSchema: z.ZodType<Prisma.ProjectUpdateToOneWithWhereWithoutLikesInput> = z.strictObject({
  where: z.lazy(() => ProjectWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => ProjectUpdateWithoutLikesInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutLikesInputSchema) ]),
});

export const ProjectUpdateWithoutLikesInputSchema: z.ZodType<Prisma.ProjectUpdateWithoutLikesInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  author: z.lazy(() => UserUpdateOneRequiredWithoutProjectsNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUpdateManyWithoutProjectNestedInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUpdateManyWithoutProjectNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUpdateManyWithoutProjectNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUpdateManyWithoutProjectNestedInputSchema).optional(),
});

export const ProjectUncheckedUpdateWithoutLikesInputSchema: z.ZodType<Prisma.ProjectUncheckedUpdateWithoutLikesInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  author_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  comments: z.lazy(() => CommentUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
});

export const ProjectCreateWithoutCommentsInputSchema: z.ZodType<Prisma.ProjectCreateWithoutCommentsInput> = z.strictObject({
  id: z.string().optional(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
  author: z.lazy(() => UserCreateNestedOneWithoutProjectsInputSchema),
  likes: z.lazy(() => LikeCreateNestedManyWithoutProjectInputSchema).optional(),
  attachments: z.lazy(() => AttachmentCreateNestedManyWithoutProjectInputSchema).optional(),
  applications: z.lazy(() => ApplicationCreateNestedManyWithoutProjectInputSchema).optional(),
  reviews: z.lazy(() => ReviewCreateNestedManyWithoutProjectInputSchema).optional(),
});

export const ProjectUncheckedCreateWithoutCommentsInputSchema: z.ZodType<Prisma.ProjectUncheckedCreateWithoutCommentsInput> = z.strictObject({
  id: z.string().optional(),
  author_id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
  likes: z.lazy(() => LikeUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
});

export const ProjectCreateOrConnectWithoutCommentsInputSchema: z.ZodType<Prisma.ProjectCreateOrConnectWithoutCommentsInput> = z.strictObject({
  where: z.lazy(() => ProjectWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ProjectCreateWithoutCommentsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutCommentsInputSchema) ]),
});

export const UserCreateWithoutCommentsInputSchema: z.ZodType<Prisma.UserCreateWithoutCommentsInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeCreateNestedManyWithoutUserInputSchema).optional(),
  applications: z.lazy(() => ApplicationCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserUncheckedCreateWithoutCommentsInputSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutCommentsInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserCreateOrConnectWithoutCommentsInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutCommentsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutCommentsInputSchema), z.lazy(() => UserUncheckedCreateWithoutCommentsInputSchema) ]),
});

export const ProjectUpsertWithoutCommentsInputSchema: z.ZodType<Prisma.ProjectUpsertWithoutCommentsInput> = z.strictObject({
  update: z.union([ z.lazy(() => ProjectUpdateWithoutCommentsInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutCommentsInputSchema) ]),
  create: z.union([ z.lazy(() => ProjectCreateWithoutCommentsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutCommentsInputSchema) ]),
  where: z.lazy(() => ProjectWhereInputSchema).optional(),
});

export const ProjectUpdateToOneWithWhereWithoutCommentsInputSchema: z.ZodType<Prisma.ProjectUpdateToOneWithWhereWithoutCommentsInput> = z.strictObject({
  where: z.lazy(() => ProjectWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => ProjectUpdateWithoutCommentsInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutCommentsInputSchema) ]),
});

export const ProjectUpdateWithoutCommentsInputSchema: z.ZodType<Prisma.ProjectUpdateWithoutCommentsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  author: z.lazy(() => UserUpdateOneRequiredWithoutProjectsNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUpdateManyWithoutProjectNestedInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUpdateManyWithoutProjectNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUpdateManyWithoutProjectNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUpdateManyWithoutProjectNestedInputSchema).optional(),
});

export const ProjectUncheckedUpdateWithoutCommentsInputSchema: z.ZodType<Prisma.ProjectUncheckedUpdateWithoutCommentsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  author_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  likes: z.lazy(() => LikeUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
});

export const UserUpsertWithoutCommentsInputSchema: z.ZodType<Prisma.UserUpsertWithoutCommentsInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutCommentsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutCommentsInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutCommentsInputSchema), z.lazy(() => UserUncheckedCreateWithoutCommentsInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export const UserUpdateToOneWithWhereWithoutCommentsInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutCommentsInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutCommentsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutCommentsInputSchema) ]),
});

export const UserUpdateWithoutCommentsInputSchema: z.ZodType<Prisma.UserUpdateWithoutCommentsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUpdateManyWithoutUserNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const UserUncheckedUpdateWithoutCommentsInputSchema: z.ZodType<Prisma.UserUncheckedUpdateWithoutCommentsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const ProjectCreateWithoutAttachmentsInputSchema: z.ZodType<Prisma.ProjectCreateWithoutAttachmentsInput> = z.strictObject({
  id: z.string().optional(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
  author: z.lazy(() => UserCreateNestedOneWithoutProjectsInputSchema),
  likes: z.lazy(() => LikeCreateNestedManyWithoutProjectInputSchema).optional(),
  comments: z.lazy(() => CommentCreateNestedManyWithoutProjectInputSchema).optional(),
  applications: z.lazy(() => ApplicationCreateNestedManyWithoutProjectInputSchema).optional(),
  reviews: z.lazy(() => ReviewCreateNestedManyWithoutProjectInputSchema).optional(),
});

export const ProjectUncheckedCreateWithoutAttachmentsInputSchema: z.ZodType<Prisma.ProjectUncheckedCreateWithoutAttachmentsInput> = z.strictObject({
  id: z.string().optional(),
  author_id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
  likes: z.lazy(() => LikeUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
});

export const ProjectCreateOrConnectWithoutAttachmentsInputSchema: z.ZodType<Prisma.ProjectCreateOrConnectWithoutAttachmentsInput> = z.strictObject({
  where: z.lazy(() => ProjectWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ProjectCreateWithoutAttachmentsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutAttachmentsInputSchema) ]),
});

export const ProjectUpsertWithoutAttachmentsInputSchema: z.ZodType<Prisma.ProjectUpsertWithoutAttachmentsInput> = z.strictObject({
  update: z.union([ z.lazy(() => ProjectUpdateWithoutAttachmentsInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutAttachmentsInputSchema) ]),
  create: z.union([ z.lazy(() => ProjectCreateWithoutAttachmentsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutAttachmentsInputSchema) ]),
  where: z.lazy(() => ProjectWhereInputSchema).optional(),
});

export const ProjectUpdateToOneWithWhereWithoutAttachmentsInputSchema: z.ZodType<Prisma.ProjectUpdateToOneWithWhereWithoutAttachmentsInput> = z.strictObject({
  where: z.lazy(() => ProjectWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => ProjectUpdateWithoutAttachmentsInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutAttachmentsInputSchema) ]),
});

export const ProjectUpdateWithoutAttachmentsInputSchema: z.ZodType<Prisma.ProjectUpdateWithoutAttachmentsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  author: z.lazy(() => UserUpdateOneRequiredWithoutProjectsNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUpdateManyWithoutProjectNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUpdateManyWithoutProjectNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUpdateManyWithoutProjectNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUpdateManyWithoutProjectNestedInputSchema).optional(),
});

export const ProjectUncheckedUpdateWithoutAttachmentsInputSchema: z.ZodType<Prisma.ProjectUncheckedUpdateWithoutAttachmentsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  author_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  likes: z.lazy(() => LikeUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
});

export const ProjectCreateWithoutApplicationsInputSchema: z.ZodType<Prisma.ProjectCreateWithoutApplicationsInput> = z.strictObject({
  id: z.string().optional(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
  author: z.lazy(() => UserCreateNestedOneWithoutProjectsInputSchema),
  likes: z.lazy(() => LikeCreateNestedManyWithoutProjectInputSchema).optional(),
  comments: z.lazy(() => CommentCreateNestedManyWithoutProjectInputSchema).optional(),
  attachments: z.lazy(() => AttachmentCreateNestedManyWithoutProjectInputSchema).optional(),
  reviews: z.lazy(() => ReviewCreateNestedManyWithoutProjectInputSchema).optional(),
});

export const ProjectUncheckedCreateWithoutApplicationsInputSchema: z.ZodType<Prisma.ProjectUncheckedCreateWithoutApplicationsInput> = z.strictObject({
  id: z.string().optional(),
  author_id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
  likes: z.lazy(() => LikeUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
});

export const ProjectCreateOrConnectWithoutApplicationsInputSchema: z.ZodType<Prisma.ProjectCreateOrConnectWithoutApplicationsInput> = z.strictObject({
  where: z.lazy(() => ProjectWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ProjectCreateWithoutApplicationsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutApplicationsInputSchema) ]),
});

export const UserCreateWithoutApplicationsInputSchema: z.ZodType<Prisma.UserCreateWithoutApplicationsInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentCreateNestedManyWithoutAuthorInputSchema).optional(),
  reviews: z.lazy(() => ReviewCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserUncheckedCreateWithoutApplicationsInputSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutApplicationsInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserCreateOrConnectWithoutApplicationsInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutApplicationsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutApplicationsInputSchema), z.lazy(() => UserUncheckedCreateWithoutApplicationsInputSchema) ]),
});

export const ProjectUpsertWithoutApplicationsInputSchema: z.ZodType<Prisma.ProjectUpsertWithoutApplicationsInput> = z.strictObject({
  update: z.union([ z.lazy(() => ProjectUpdateWithoutApplicationsInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutApplicationsInputSchema) ]),
  create: z.union([ z.lazy(() => ProjectCreateWithoutApplicationsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutApplicationsInputSchema) ]),
  where: z.lazy(() => ProjectWhereInputSchema).optional(),
});

export const ProjectUpdateToOneWithWhereWithoutApplicationsInputSchema: z.ZodType<Prisma.ProjectUpdateToOneWithWhereWithoutApplicationsInput> = z.strictObject({
  where: z.lazy(() => ProjectWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => ProjectUpdateWithoutApplicationsInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutApplicationsInputSchema) ]),
});

export const ProjectUpdateWithoutApplicationsInputSchema: z.ZodType<Prisma.ProjectUpdateWithoutApplicationsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  author: z.lazy(() => UserUpdateOneRequiredWithoutProjectsNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUpdateManyWithoutProjectNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUpdateManyWithoutProjectNestedInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUpdateManyWithoutProjectNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUpdateManyWithoutProjectNestedInputSchema).optional(),
});

export const ProjectUncheckedUpdateWithoutApplicationsInputSchema: z.ZodType<Prisma.ProjectUncheckedUpdateWithoutApplicationsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  author_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  likes: z.lazy(() => LikeUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
});

export const UserUpsertWithoutApplicationsInputSchema: z.ZodType<Prisma.UserUpsertWithoutApplicationsInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutApplicationsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutApplicationsInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutApplicationsInputSchema), z.lazy(() => UserUncheckedCreateWithoutApplicationsInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export const UserUpdateToOneWithWhereWithoutApplicationsInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutApplicationsInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutApplicationsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutApplicationsInputSchema) ]),
});

export const UserUpdateWithoutApplicationsInputSchema: z.ZodType<Prisma.UserUpdateWithoutApplicationsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUpdateManyWithoutAuthorNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const UserUncheckedUpdateWithoutApplicationsInputSchema: z.ZodType<Prisma.UserUncheckedUpdateWithoutApplicationsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const ProjectCreateWithoutReviewsInputSchema: z.ZodType<Prisma.ProjectCreateWithoutReviewsInput> = z.strictObject({
  id: z.string().optional(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
  author: z.lazy(() => UserCreateNestedOneWithoutProjectsInputSchema),
  likes: z.lazy(() => LikeCreateNestedManyWithoutProjectInputSchema).optional(),
  comments: z.lazy(() => CommentCreateNestedManyWithoutProjectInputSchema).optional(),
  attachments: z.lazy(() => AttachmentCreateNestedManyWithoutProjectInputSchema).optional(),
  applications: z.lazy(() => ApplicationCreateNestedManyWithoutProjectInputSchema).optional(),
});

export const ProjectUncheckedCreateWithoutReviewsInputSchema: z.ZodType<Prisma.ProjectUncheckedCreateWithoutReviewsInput> = z.strictObject({
  id: z.string().optional(),
  author_id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
  likes: z.lazy(() => LikeUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
});

export const ProjectCreateOrConnectWithoutReviewsInputSchema: z.ZodType<Prisma.ProjectCreateOrConnectWithoutReviewsInput> = z.strictObject({
  where: z.lazy(() => ProjectWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ProjectCreateWithoutReviewsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutReviewsInputSchema) ]),
});

export const UserCreateWithoutReviewsInputSchema: z.ZodType<Prisma.UserCreateWithoutReviewsInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationCreateNestedManyWithoutApplicantInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserUncheckedCreateWithoutReviewsInputSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutReviewsInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedCreateNestedManyWithoutApplicantInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserCreateOrConnectWithoutReviewsInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutReviewsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutReviewsInputSchema), z.lazy(() => UserUncheckedCreateWithoutReviewsInputSchema) ]),
});

export const ProjectUpsertWithoutReviewsInputSchema: z.ZodType<Prisma.ProjectUpsertWithoutReviewsInput> = z.strictObject({
  update: z.union([ z.lazy(() => ProjectUpdateWithoutReviewsInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutReviewsInputSchema) ]),
  create: z.union([ z.lazy(() => ProjectCreateWithoutReviewsInputSchema), z.lazy(() => ProjectUncheckedCreateWithoutReviewsInputSchema) ]),
  where: z.lazy(() => ProjectWhereInputSchema).optional(),
});

export const ProjectUpdateToOneWithWhereWithoutReviewsInputSchema: z.ZodType<Prisma.ProjectUpdateToOneWithWhereWithoutReviewsInput> = z.strictObject({
  where: z.lazy(() => ProjectWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => ProjectUpdateWithoutReviewsInputSchema), z.lazy(() => ProjectUncheckedUpdateWithoutReviewsInputSchema) ]),
});

export const ProjectUpdateWithoutReviewsInputSchema: z.ZodType<Prisma.ProjectUpdateWithoutReviewsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  author: z.lazy(() => UserUpdateOneRequiredWithoutProjectsNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUpdateManyWithoutProjectNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUpdateManyWithoutProjectNestedInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUpdateManyWithoutProjectNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUpdateManyWithoutProjectNestedInputSchema).optional(),
});

export const ProjectUncheckedUpdateWithoutReviewsInputSchema: z.ZodType<Prisma.ProjectUncheckedUpdateWithoutReviewsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  author_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  likes: z.lazy(() => LikeUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
});

export const UserUpsertWithoutReviewsInputSchema: z.ZodType<Prisma.UserUpsertWithoutReviewsInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutReviewsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutReviewsInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutReviewsInputSchema), z.lazy(() => UserUncheckedCreateWithoutReviewsInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export const UserUpdateToOneWithWhereWithoutReviewsInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutReviewsInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutReviewsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutReviewsInputSchema) ]),
});

export const UserUpdateWithoutReviewsInputSchema: z.ZodType<Prisma.UserUpdateWithoutReviewsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUpdateManyWithoutApplicantNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const UserUncheckedUpdateWithoutReviewsInputSchema: z.ZodType<Prisma.UserUncheckedUpdateWithoutReviewsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedUpdateManyWithoutApplicantNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const UserCreateWithoutConversations_as_aInputSchema: z.ZodType<Prisma.UserCreateWithoutConversations_as_aInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserUncheckedCreateWithoutConversations_as_aInputSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutConversations_as_aInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserCreateOrConnectWithoutConversations_as_aInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutConversations_as_aInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutConversations_as_aInputSchema), z.lazy(() => UserUncheckedCreateWithoutConversations_as_aInputSchema) ]),
});

export const UserCreateWithoutConversations_as_bInputSchema: z.ZodType<Prisma.UserCreateWithoutConversations_as_bInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  messages: z.lazy(() => MessageCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserUncheckedCreateWithoutConversations_as_bInputSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutConversations_as_bInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserCreateOrConnectWithoutConversations_as_bInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutConversations_as_bInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutConversations_as_bInputSchema), z.lazy(() => UserUncheckedCreateWithoutConversations_as_bInputSchema) ]),
});

export const MessageCreateWithoutConversationInputSchema: z.ZodType<Prisma.MessageCreateWithoutConversationInput> = z.strictObject({
  id: z.string().optional(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
  read_at: z.coerce.date().optional().nullable(),
  sender: z.lazy(() => UserCreateNestedOneWithoutMessagesInputSchema),
});

export const MessageUncheckedCreateWithoutConversationInputSchema: z.ZodType<Prisma.MessageUncheckedCreateWithoutConversationInput> = z.strictObject({
  id: z.string().optional(),
  sender_id: z.string(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
  read_at: z.coerce.date().optional().nullable(),
});

export const MessageCreateOrConnectWithoutConversationInputSchema: z.ZodType<Prisma.MessageCreateOrConnectWithoutConversationInput> = z.strictObject({
  where: z.lazy(() => MessageWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => MessageCreateWithoutConversationInputSchema), z.lazy(() => MessageUncheckedCreateWithoutConversationInputSchema) ]),
});

export const MessageCreateManyConversationInputEnvelopeSchema: z.ZodType<Prisma.MessageCreateManyConversationInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => MessageCreateManyConversationInputSchema), z.lazy(() => MessageCreateManyConversationInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const UserUpsertWithoutConversations_as_aInputSchema: z.ZodType<Prisma.UserUpsertWithoutConversations_as_aInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutConversations_as_aInputSchema), z.lazy(() => UserUncheckedUpdateWithoutConversations_as_aInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutConversations_as_aInputSchema), z.lazy(() => UserUncheckedCreateWithoutConversations_as_aInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export const UserUpdateToOneWithWhereWithoutConversations_as_aInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutConversations_as_aInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutConversations_as_aInputSchema), z.lazy(() => UserUncheckedUpdateWithoutConversations_as_aInputSchema) ]),
});

export const UserUpdateWithoutConversations_as_aInputSchema: z.ZodType<Prisma.UserUpdateWithoutConversations_as_aInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const UserUncheckedUpdateWithoutConversations_as_aInputSchema: z.ZodType<Prisma.UserUncheckedUpdateWithoutConversations_as_aInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const UserUpsertWithoutConversations_as_bInputSchema: z.ZodType<Prisma.UserUpsertWithoutConversations_as_bInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutConversations_as_bInputSchema), z.lazy(() => UserUncheckedUpdateWithoutConversations_as_bInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutConversations_as_bInputSchema), z.lazy(() => UserUncheckedCreateWithoutConversations_as_bInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export const UserUpdateToOneWithWhereWithoutConversations_as_bInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutConversations_as_bInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutConversations_as_bInputSchema), z.lazy(() => UserUncheckedUpdateWithoutConversations_as_bInputSchema) ]),
});

export const UserUpdateWithoutConversations_as_bInputSchema: z.ZodType<Prisma.UserUpdateWithoutConversations_as_bInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const UserUncheckedUpdateWithoutConversations_as_bInputSchema: z.ZodType<Prisma.UserUncheckedUpdateWithoutConversations_as_bInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const MessageUpsertWithWhereUniqueWithoutConversationInputSchema: z.ZodType<Prisma.MessageUpsertWithWhereUniqueWithoutConversationInput> = z.strictObject({
  where: z.lazy(() => MessageWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => MessageUpdateWithoutConversationInputSchema), z.lazy(() => MessageUncheckedUpdateWithoutConversationInputSchema) ]),
  create: z.union([ z.lazy(() => MessageCreateWithoutConversationInputSchema), z.lazy(() => MessageUncheckedCreateWithoutConversationInputSchema) ]),
});

export const MessageUpdateWithWhereUniqueWithoutConversationInputSchema: z.ZodType<Prisma.MessageUpdateWithWhereUniqueWithoutConversationInput> = z.strictObject({
  where: z.lazy(() => MessageWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => MessageUpdateWithoutConversationInputSchema), z.lazy(() => MessageUncheckedUpdateWithoutConversationInputSchema) ]),
});

export const MessageUpdateManyWithWhereWithoutConversationInputSchema: z.ZodType<Prisma.MessageUpdateManyWithWhereWithoutConversationInput> = z.strictObject({
  where: z.lazy(() => MessageScalarWhereInputSchema),
  data: z.union([ z.lazy(() => MessageUpdateManyMutationInputSchema), z.lazy(() => MessageUncheckedUpdateManyWithoutConversationInputSchema) ]),
});

export const ConversationCreateWithoutMessagesInputSchema: z.ZodType<Prisma.ConversationCreateWithoutMessagesInput> = z.strictObject({
  id: z.string().optional(),
  created_at: z.coerce.date().optional(),
  last_message_at: z.coerce.date().optional(),
  participant_a: z.lazy(() => UserCreateNestedOneWithoutConversations_as_aInputSchema),
  participant_b: z.lazy(() => UserCreateNestedOneWithoutConversations_as_bInputSchema),
});

export const ConversationUncheckedCreateWithoutMessagesInputSchema: z.ZodType<Prisma.ConversationUncheckedCreateWithoutMessagesInput> = z.strictObject({
  id: z.string().optional(),
  participant_a_id: z.string(),
  participant_b_id: z.string(),
  created_at: z.coerce.date().optional(),
  last_message_at: z.coerce.date().optional(),
});

export const ConversationCreateOrConnectWithoutMessagesInputSchema: z.ZodType<Prisma.ConversationCreateOrConnectWithoutMessagesInput> = z.strictObject({
  where: z.lazy(() => ConversationWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ConversationCreateWithoutMessagesInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutMessagesInputSchema) ]),
});

export const UserCreateWithoutMessagesInputSchema: z.ZodType<Prisma.UserCreateWithoutMessagesInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_bInputSchema).optional(),
});

export const UserUncheckedCreateWithoutMessagesInputSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutMessagesInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_bInputSchema).optional(),
});

export const UserCreateOrConnectWithoutMessagesInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutMessagesInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutMessagesInputSchema), z.lazy(() => UserUncheckedCreateWithoutMessagesInputSchema) ]),
});

export const ConversationUpsertWithoutMessagesInputSchema: z.ZodType<Prisma.ConversationUpsertWithoutMessagesInput> = z.strictObject({
  update: z.union([ z.lazy(() => ConversationUpdateWithoutMessagesInputSchema), z.lazy(() => ConversationUncheckedUpdateWithoutMessagesInputSchema) ]),
  create: z.union([ z.lazy(() => ConversationCreateWithoutMessagesInputSchema), z.lazy(() => ConversationUncheckedCreateWithoutMessagesInputSchema) ]),
  where: z.lazy(() => ConversationWhereInputSchema).optional(),
});

export const ConversationUpdateToOneWithWhereWithoutMessagesInputSchema: z.ZodType<Prisma.ConversationUpdateToOneWithWhereWithoutMessagesInput> = z.strictObject({
  where: z.lazy(() => ConversationWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => ConversationUpdateWithoutMessagesInputSchema), z.lazy(() => ConversationUncheckedUpdateWithoutMessagesInputSchema) ]),
});

export const ConversationUpdateWithoutMessagesInputSchema: z.ZodType<Prisma.ConversationUpdateWithoutMessagesInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  last_message_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  participant_a: z.lazy(() => UserUpdateOneRequiredWithoutConversations_as_aNestedInputSchema).optional(),
  participant_b: z.lazy(() => UserUpdateOneRequiredWithoutConversations_as_bNestedInputSchema).optional(),
});

export const ConversationUncheckedUpdateWithoutMessagesInputSchema: z.ZodType<Prisma.ConversationUncheckedUpdateWithoutMessagesInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  participant_a_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  participant_b_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  last_message_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const UserUpsertWithoutMessagesInputSchema: z.ZodType<Prisma.UserUpsertWithoutMessagesInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutMessagesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutMessagesInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutMessagesInputSchema), z.lazy(() => UserUncheckedCreateWithoutMessagesInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export const UserUpdateToOneWithWhereWithoutMessagesInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutMessagesInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutMessagesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutMessagesInputSchema) ]),
});

export const UserUpdateWithoutMessagesInputSchema: z.ZodType<Prisma.UserUpdateWithoutMessagesInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
});

export const UserUncheckedUpdateWithoutMessagesInputSchema: z.ZodType<Prisma.UserUncheckedUpdateWithoutMessagesInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  email_tokens: z.lazy(() => EmailTokenUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
});

export const UserCreateWithoutEmail_tokensInputSchema: z.ZodType<Prisma.UserCreateWithoutEmail_tokensInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewCreateNestedManyWithoutAuthorInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserUncheckedCreateWithoutEmail_tokensInputSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutEmail_tokensInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string().optional().nullable(),
  password_hash: z.string(),
  role: z.lazy(() => RoleSchema),
  display_name: z.string().optional(),
  bio: z.string().optional(),
  avatar_initials: z.string(),
  avatar_color: z.string(),
  avatar_url: z.string().optional().nullable(),
  email_verified: z.boolean().optional(),
  created_at: z.coerce.date().optional(),
  projects: z.lazy(() => ProjectUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedCreateNestedManyWithoutApplicantInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedCreateNestedManyWithoutAuthorInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_aInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedCreateNestedManyWithoutParticipant_bInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedCreateNestedManyWithoutSenderInputSchema).optional(),
});

export const UserCreateOrConnectWithoutEmail_tokensInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutEmail_tokensInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutEmail_tokensInputSchema), z.lazy(() => UserUncheckedCreateWithoutEmail_tokensInputSchema) ]),
});

export const UserUpsertWithoutEmail_tokensInputSchema: z.ZodType<Prisma.UserUpsertWithoutEmail_tokensInput> = z.strictObject({
  update: z.union([ z.lazy(() => UserUpdateWithoutEmail_tokensInputSchema), z.lazy(() => UserUncheckedUpdateWithoutEmail_tokensInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutEmail_tokensInputSchema), z.lazy(() => UserUncheckedCreateWithoutEmail_tokensInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional(),
});

export const UserUpdateToOneWithWhereWithoutEmail_tokensInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutEmail_tokensInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutEmail_tokensInputSchema), z.lazy(() => UserUncheckedUpdateWithoutEmail_tokensInputSchema) ]),
});

export const UserUpdateWithoutEmail_tokensInputSchema: z.ZodType<Prisma.UserUpdateWithoutEmail_tokensInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUpdateManyWithoutAuthorNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const UserUncheckedUpdateWithoutEmail_tokensInputSchema: z.ZodType<Prisma.UserUncheckedUpdateWithoutEmail_tokensInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  password_hash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  display_name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  bio: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_initials: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_color: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  avatar_url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  email_verified: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  projects: z.lazy(() => ProjectUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  likes: z.lazy(() => LikeUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedUpdateManyWithoutApplicantNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedUpdateManyWithoutAuthorNestedInputSchema).optional(),
  conversations_as_a: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_aNestedInputSchema).optional(),
  conversations_as_b: z.lazy(() => ConversationUncheckedUpdateManyWithoutParticipant_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUncheckedUpdateManyWithoutSenderNestedInputSchema).optional(),
});

export const ProjectCreateManyAuthorInputSchema: z.ZodType<Prisma.ProjectCreateManyAuthorInput> = z.strictObject({
  id: z.string().optional(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.union([ z.lazy(() => ProjectCreatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.number().int().optional(),
  url: z.string().optional().nullable(),
  idea: z.string().optional().nullable(),
  is_liked: z.boolean().optional(),
  status_signed: z.string().optional(),
  created_at: z.coerce.date().optional(),
});

export const LikeCreateManyUserInputSchema: z.ZodType<Prisma.LikeCreateManyUserInput> = z.strictObject({
  project_id: z.string(),
  created_at: z.coerce.date().optional(),
});

export const CommentCreateManyAuthorInputSchema: z.ZodType<Prisma.CommentCreateManyAuthorInput> = z.strictObject({
  id: z.string().optional(),
  project_id: z.string(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
});

export const ApplicationCreateManyApplicantInputSchema: z.ZodType<Prisma.ApplicationCreateManyApplicantInput> = z.strictObject({
  id: z.string().optional(),
  project_id: z.string(),
  experience: z.lazy(() => ExperienceSchema),
  comment: z.string(),
  status: z.lazy(() => ApplicationStatusSchema).optional(),
  applied_at: z.coerce.date().optional(),
});

export const ReviewCreateManyAuthorInputSchema: z.ZodType<Prisma.ReviewCreateManyAuthorInput> = z.strictObject({
  id: z.string().optional(),
  project_id: z.string(),
  rating: z.number().int(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
});

export const EmailTokenCreateManyUserInputSchema: z.ZodType<Prisma.EmailTokenCreateManyUserInput> = z.strictObject({
  id: z.string().optional(),
  token: z.string(),
  type: z.lazy(() => EmailTokenTypeSchema),
  new_email: z.string().optional().nullable(),
  expires_at: z.coerce.date(),
  used_at: z.coerce.date().optional().nullable(),
});

export const ConversationCreateManyParticipant_aInputSchema: z.ZodType<Prisma.ConversationCreateManyParticipant_aInput> = z.strictObject({
  id: z.string().optional(),
  participant_b_id: z.string(),
  created_at: z.coerce.date().optional(),
  last_message_at: z.coerce.date().optional(),
});

export const ConversationCreateManyParticipant_bInputSchema: z.ZodType<Prisma.ConversationCreateManyParticipant_bInput> = z.strictObject({
  id: z.string().optional(),
  participant_a_id: z.string(),
  created_at: z.coerce.date().optional(),
  last_message_at: z.coerce.date().optional(),
});

export const MessageCreateManySenderInputSchema: z.ZodType<Prisma.MessageCreateManySenderInput> = z.strictObject({
  id: z.string().optional(),
  conversation_id: z.string(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
  read_at: z.coerce.date().optional().nullable(),
});

export const ProjectUpdateWithoutAuthorInputSchema: z.ZodType<Prisma.ProjectUpdateWithoutAuthorInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  likes: z.lazy(() => LikeUpdateManyWithoutProjectNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUpdateManyWithoutProjectNestedInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUpdateManyWithoutProjectNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUpdateManyWithoutProjectNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUpdateManyWithoutProjectNestedInputSchema).optional(),
});

export const ProjectUncheckedUpdateWithoutAuthorInputSchema: z.ZodType<Prisma.ProjectUncheckedUpdateWithoutAuthorInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  likes: z.lazy(() => LikeUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  comments: z.lazy(() => CommentUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  attachments: z.lazy(() => AttachmentUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  applications: z.lazy(() => ApplicationUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
  reviews: z.lazy(() => ReviewUncheckedUpdateManyWithoutProjectNestedInputSchema).optional(),
});

export const ProjectUncheckedUpdateManyWithoutAuthorInputSchema: z.ZodType<Prisma.ProjectUncheckedUpdateManyWithoutAuthorInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  tags: z.union([ z.lazy(() => ProjectUpdatetagsInputSchema), z.string().array() ]).optional(),
  testing_slots: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  idea: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  is_liked: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  status_signed: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const LikeUpdateWithoutUserInputSchema: z.ZodType<Prisma.LikeUpdateWithoutUserInput> = z.strictObject({
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  project: z.lazy(() => ProjectUpdateOneRequiredWithoutLikesNestedInputSchema).optional(),
});

export const LikeUncheckedUpdateWithoutUserInputSchema: z.ZodType<Prisma.LikeUncheckedUpdateWithoutUserInput> = z.strictObject({
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const LikeUncheckedUpdateManyWithoutUserInputSchema: z.ZodType<Prisma.LikeUncheckedUpdateManyWithoutUserInput> = z.strictObject({
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const CommentUpdateWithoutAuthorInputSchema: z.ZodType<Prisma.CommentUpdateWithoutAuthorInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  project: z.lazy(() => ProjectUpdateOneRequiredWithoutCommentsNestedInputSchema).optional(),
});

export const CommentUncheckedUpdateWithoutAuthorInputSchema: z.ZodType<Prisma.CommentUncheckedUpdateWithoutAuthorInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const CommentUncheckedUpdateManyWithoutAuthorInputSchema: z.ZodType<Prisma.CommentUncheckedUpdateManyWithoutAuthorInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ApplicationUpdateWithoutApplicantInputSchema: z.ZodType<Prisma.ApplicationUpdateWithoutApplicantInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  experience: z.union([ z.lazy(() => ExperienceSchema), z.lazy(() => EnumExperienceFieldUpdateOperationsInputSchema) ]).optional(),
  comment: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => ApplicationStatusSchema), z.lazy(() => EnumApplicationStatusFieldUpdateOperationsInputSchema) ]).optional(),
  applied_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  project: z.lazy(() => ProjectUpdateOneRequiredWithoutApplicationsNestedInputSchema).optional(),
});

export const ApplicationUncheckedUpdateWithoutApplicantInputSchema: z.ZodType<Prisma.ApplicationUncheckedUpdateWithoutApplicantInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  experience: z.union([ z.lazy(() => ExperienceSchema), z.lazy(() => EnumExperienceFieldUpdateOperationsInputSchema) ]).optional(),
  comment: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => ApplicationStatusSchema), z.lazy(() => EnumApplicationStatusFieldUpdateOperationsInputSchema) ]).optional(),
  applied_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ApplicationUncheckedUpdateManyWithoutApplicantInputSchema: z.ZodType<Prisma.ApplicationUncheckedUpdateManyWithoutApplicantInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  experience: z.union([ z.lazy(() => ExperienceSchema), z.lazy(() => EnumExperienceFieldUpdateOperationsInputSchema) ]).optional(),
  comment: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => ApplicationStatusSchema), z.lazy(() => EnumApplicationStatusFieldUpdateOperationsInputSchema) ]).optional(),
  applied_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ReviewUpdateWithoutAuthorInputSchema: z.ZodType<Prisma.ReviewUpdateWithoutAuthorInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  rating: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  project: z.lazy(() => ProjectUpdateOneRequiredWithoutReviewsNestedInputSchema).optional(),
});

export const ReviewUncheckedUpdateWithoutAuthorInputSchema: z.ZodType<Prisma.ReviewUncheckedUpdateWithoutAuthorInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  rating: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ReviewUncheckedUpdateManyWithoutAuthorInputSchema: z.ZodType<Prisma.ReviewUncheckedUpdateManyWithoutAuthorInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  project_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  rating: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const EmailTokenUpdateWithoutUserInputSchema: z.ZodType<Prisma.EmailTokenUpdateWithoutUserInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  token: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.lazy(() => EmailTokenTypeSchema), z.lazy(() => EnumEmailTokenTypeFieldUpdateOperationsInputSchema) ]).optional(),
  new_email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  expires_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  used_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const EmailTokenUncheckedUpdateWithoutUserInputSchema: z.ZodType<Prisma.EmailTokenUncheckedUpdateWithoutUserInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  token: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.lazy(() => EmailTokenTypeSchema), z.lazy(() => EnumEmailTokenTypeFieldUpdateOperationsInputSchema) ]).optional(),
  new_email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  expires_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  used_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const EmailTokenUncheckedUpdateManyWithoutUserInputSchema: z.ZodType<Prisma.EmailTokenUncheckedUpdateManyWithoutUserInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  token: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.lazy(() => EmailTokenTypeSchema), z.lazy(() => EnumEmailTokenTypeFieldUpdateOperationsInputSchema) ]).optional(),
  new_email: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  expires_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  used_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const ConversationUpdateWithoutParticipant_aInputSchema: z.ZodType<Prisma.ConversationUpdateWithoutParticipant_aInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  last_message_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  participant_b: z.lazy(() => UserUpdateOneRequiredWithoutConversations_as_bNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUpdateManyWithoutConversationNestedInputSchema).optional(),
});

export const ConversationUncheckedUpdateWithoutParticipant_aInputSchema: z.ZodType<Prisma.ConversationUncheckedUpdateWithoutParticipant_aInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  participant_b_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  last_message_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  messages: z.lazy(() => MessageUncheckedUpdateManyWithoutConversationNestedInputSchema).optional(),
});

export const ConversationUncheckedUpdateManyWithoutParticipant_aInputSchema: z.ZodType<Prisma.ConversationUncheckedUpdateManyWithoutParticipant_aInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  participant_b_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  last_message_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ConversationUpdateWithoutParticipant_bInputSchema: z.ZodType<Prisma.ConversationUpdateWithoutParticipant_bInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  last_message_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  participant_a: z.lazy(() => UserUpdateOneRequiredWithoutConversations_as_aNestedInputSchema).optional(),
  messages: z.lazy(() => MessageUpdateManyWithoutConversationNestedInputSchema).optional(),
});

export const ConversationUncheckedUpdateWithoutParticipant_bInputSchema: z.ZodType<Prisma.ConversationUncheckedUpdateWithoutParticipant_bInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  participant_a_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  last_message_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  messages: z.lazy(() => MessageUncheckedUpdateManyWithoutConversationNestedInputSchema).optional(),
});

export const ConversationUncheckedUpdateManyWithoutParticipant_bInputSchema: z.ZodType<Prisma.ConversationUncheckedUpdateManyWithoutParticipant_bInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  participant_a_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  last_message_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const MessageUpdateWithoutSenderInputSchema: z.ZodType<Prisma.MessageUpdateWithoutSenderInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  read_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  conversation: z.lazy(() => ConversationUpdateOneRequiredWithoutMessagesNestedInputSchema).optional(),
});

export const MessageUncheckedUpdateWithoutSenderInputSchema: z.ZodType<Prisma.MessageUncheckedUpdateWithoutSenderInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  conversation_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  read_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const MessageUncheckedUpdateManyWithoutSenderInputSchema: z.ZodType<Prisma.MessageUncheckedUpdateManyWithoutSenderInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  conversation_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  read_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const LikeCreateManyProjectInputSchema: z.ZodType<Prisma.LikeCreateManyProjectInput> = z.strictObject({
  user_id: z.string(),
  created_at: z.coerce.date().optional(),
});

export const CommentCreateManyProjectInputSchema: z.ZodType<Prisma.CommentCreateManyProjectInput> = z.strictObject({
  id: z.string().optional(),
  author_id: z.string(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
});

export const AttachmentCreateManyProjectInputSchema: z.ZodType<Prisma.AttachmentCreateManyProjectInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  url: z.string(),
  type: z.string(),
  created_at: z.coerce.date().optional(),
});

export const ApplicationCreateManyProjectInputSchema: z.ZodType<Prisma.ApplicationCreateManyProjectInput> = z.strictObject({
  id: z.string().optional(),
  applicant_id: z.string(),
  experience: z.lazy(() => ExperienceSchema),
  comment: z.string(),
  status: z.lazy(() => ApplicationStatusSchema).optional(),
  applied_at: z.coerce.date().optional(),
});

export const ReviewCreateManyProjectInputSchema: z.ZodType<Prisma.ReviewCreateManyProjectInput> = z.strictObject({
  id: z.string().optional(),
  author_id: z.string(),
  rating: z.number().int(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
});

export const LikeUpdateWithoutProjectInputSchema: z.ZodType<Prisma.LikeUpdateWithoutProjectInput> = z.strictObject({
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutLikesNestedInputSchema).optional(),
});

export const LikeUncheckedUpdateWithoutProjectInputSchema: z.ZodType<Prisma.LikeUncheckedUpdateWithoutProjectInput> = z.strictObject({
  user_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const LikeUncheckedUpdateManyWithoutProjectInputSchema: z.ZodType<Prisma.LikeUncheckedUpdateManyWithoutProjectInput> = z.strictObject({
  user_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const CommentUpdateWithoutProjectInputSchema: z.ZodType<Prisma.CommentUpdateWithoutProjectInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  author: z.lazy(() => UserUpdateOneRequiredWithoutCommentsNestedInputSchema).optional(),
});

export const CommentUncheckedUpdateWithoutProjectInputSchema: z.ZodType<Prisma.CommentUncheckedUpdateWithoutProjectInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  author_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const CommentUncheckedUpdateManyWithoutProjectInputSchema: z.ZodType<Prisma.CommentUncheckedUpdateManyWithoutProjectInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  author_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const AttachmentUpdateWithoutProjectInputSchema: z.ZodType<Prisma.AttachmentUpdateWithoutProjectInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const AttachmentUncheckedUpdateWithoutProjectInputSchema: z.ZodType<Prisma.AttachmentUncheckedUpdateWithoutProjectInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const AttachmentUncheckedUpdateManyWithoutProjectInputSchema: z.ZodType<Prisma.AttachmentUncheckedUpdateManyWithoutProjectInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  url: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ApplicationUpdateWithoutProjectInputSchema: z.ZodType<Prisma.ApplicationUpdateWithoutProjectInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  experience: z.union([ z.lazy(() => ExperienceSchema), z.lazy(() => EnumExperienceFieldUpdateOperationsInputSchema) ]).optional(),
  comment: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => ApplicationStatusSchema), z.lazy(() => EnumApplicationStatusFieldUpdateOperationsInputSchema) ]).optional(),
  applied_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  applicant: z.lazy(() => UserUpdateOneRequiredWithoutApplicationsNestedInputSchema).optional(),
});

export const ApplicationUncheckedUpdateWithoutProjectInputSchema: z.ZodType<Prisma.ApplicationUncheckedUpdateWithoutProjectInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  applicant_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  experience: z.union([ z.lazy(() => ExperienceSchema), z.lazy(() => EnumExperienceFieldUpdateOperationsInputSchema) ]).optional(),
  comment: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => ApplicationStatusSchema), z.lazy(() => EnumApplicationStatusFieldUpdateOperationsInputSchema) ]).optional(),
  applied_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ApplicationUncheckedUpdateManyWithoutProjectInputSchema: z.ZodType<Prisma.ApplicationUncheckedUpdateManyWithoutProjectInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  applicant_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  experience: z.union([ z.lazy(() => ExperienceSchema), z.lazy(() => EnumExperienceFieldUpdateOperationsInputSchema) ]).optional(),
  comment: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => ApplicationStatusSchema), z.lazy(() => EnumApplicationStatusFieldUpdateOperationsInputSchema) ]).optional(),
  applied_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ReviewUpdateWithoutProjectInputSchema: z.ZodType<Prisma.ReviewUpdateWithoutProjectInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  rating: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  author: z.lazy(() => UserUpdateOneRequiredWithoutReviewsNestedInputSchema).optional(),
});

export const ReviewUncheckedUpdateWithoutProjectInputSchema: z.ZodType<Prisma.ReviewUncheckedUpdateWithoutProjectInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  author_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  rating: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ReviewUncheckedUpdateManyWithoutProjectInputSchema: z.ZodType<Prisma.ReviewUncheckedUpdateManyWithoutProjectInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  author_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  rating: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const MessageCreateManyConversationInputSchema: z.ZodType<Prisma.MessageCreateManyConversationInput> = z.strictObject({
  id: z.string().optional(),
  sender_id: z.string(),
  text: z.string(),
  created_at: z.coerce.date().optional(),
  read_at: z.coerce.date().optional().nullable(),
});

export const MessageUpdateWithoutConversationInputSchema: z.ZodType<Prisma.MessageUpdateWithoutConversationInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  read_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  sender: z.lazy(() => UserUpdateOneRequiredWithoutMessagesNestedInputSchema).optional(),
});

export const MessageUncheckedUpdateWithoutConversationInputSchema: z.ZodType<Prisma.MessageUncheckedUpdateWithoutConversationInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  sender_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  read_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

export const MessageUncheckedUpdateManyWithoutConversationInputSchema: z.ZodType<Prisma.MessageUncheckedUpdateManyWithoutConversationInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  sender_id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  text: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  created_at: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  read_at: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
});

/////////////////////////////////////////
// ARGS
/////////////////////////////////////////

export const UserFindFirstArgsSchema: z.ZodType<Prisma.UserFindFirstArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(), UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ UserScalarFieldEnumSchema, UserScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const UserFindFirstOrThrowArgsSchema: z.ZodType<Prisma.UserFindFirstOrThrowArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(), UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ UserScalarFieldEnumSchema, UserScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const UserFindManyArgsSchema: z.ZodType<Prisma.UserFindManyArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(), UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ UserScalarFieldEnumSchema, UserScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const UserAggregateArgsSchema: z.ZodType<Prisma.UserAggregateArgs> = z.object({
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(), UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const UserGroupByArgsSchema: z.ZodType<Prisma.UserGroupByArgs> = z.object({
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithAggregationInputSchema.array(), UserOrderByWithAggregationInputSchema ]).optional(),
  by: UserScalarFieldEnumSchema.array(), 
  having: UserScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const UserFindUniqueArgsSchema: z.ZodType<Prisma.UserFindUniqueArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereUniqueInputSchema, 
}).strict();

export const UserFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.UserFindUniqueOrThrowArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereUniqueInputSchema, 
}).strict();

export const ProjectFindFirstArgsSchema: z.ZodType<Prisma.ProjectFindFirstArgs> = z.object({
  select: ProjectSelectSchema.optional(),
  include: ProjectIncludeSchema.optional(),
  where: ProjectWhereInputSchema.optional(), 
  orderBy: z.union([ ProjectOrderByWithRelationInputSchema.array(), ProjectOrderByWithRelationInputSchema ]).optional(),
  cursor: ProjectWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ProjectScalarFieldEnumSchema, ProjectScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ProjectFindFirstOrThrowArgsSchema: z.ZodType<Prisma.ProjectFindFirstOrThrowArgs> = z.object({
  select: ProjectSelectSchema.optional(),
  include: ProjectIncludeSchema.optional(),
  where: ProjectWhereInputSchema.optional(), 
  orderBy: z.union([ ProjectOrderByWithRelationInputSchema.array(), ProjectOrderByWithRelationInputSchema ]).optional(),
  cursor: ProjectWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ProjectScalarFieldEnumSchema, ProjectScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ProjectFindManyArgsSchema: z.ZodType<Prisma.ProjectFindManyArgs> = z.object({
  select: ProjectSelectSchema.optional(),
  include: ProjectIncludeSchema.optional(),
  where: ProjectWhereInputSchema.optional(), 
  orderBy: z.union([ ProjectOrderByWithRelationInputSchema.array(), ProjectOrderByWithRelationInputSchema ]).optional(),
  cursor: ProjectWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ProjectScalarFieldEnumSchema, ProjectScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ProjectAggregateArgsSchema: z.ZodType<Prisma.ProjectAggregateArgs> = z.object({
  where: ProjectWhereInputSchema.optional(), 
  orderBy: z.union([ ProjectOrderByWithRelationInputSchema.array(), ProjectOrderByWithRelationInputSchema ]).optional(),
  cursor: ProjectWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const ProjectGroupByArgsSchema: z.ZodType<Prisma.ProjectGroupByArgs> = z.object({
  where: ProjectWhereInputSchema.optional(), 
  orderBy: z.union([ ProjectOrderByWithAggregationInputSchema.array(), ProjectOrderByWithAggregationInputSchema ]).optional(),
  by: ProjectScalarFieldEnumSchema.array(), 
  having: ProjectScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const ProjectFindUniqueArgsSchema: z.ZodType<Prisma.ProjectFindUniqueArgs> = z.object({
  select: ProjectSelectSchema.optional(),
  include: ProjectIncludeSchema.optional(),
  where: ProjectWhereUniqueInputSchema, 
}).strict();

export const ProjectFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.ProjectFindUniqueOrThrowArgs> = z.object({
  select: ProjectSelectSchema.optional(),
  include: ProjectIncludeSchema.optional(),
  where: ProjectWhereUniqueInputSchema, 
}).strict();

export const LikeFindFirstArgsSchema: z.ZodType<Prisma.LikeFindFirstArgs> = z.object({
  select: LikeSelectSchema.optional(),
  include: LikeIncludeSchema.optional(),
  where: LikeWhereInputSchema.optional(), 
  orderBy: z.union([ LikeOrderByWithRelationInputSchema.array(), LikeOrderByWithRelationInputSchema ]).optional(),
  cursor: LikeWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ LikeScalarFieldEnumSchema, LikeScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const LikeFindFirstOrThrowArgsSchema: z.ZodType<Prisma.LikeFindFirstOrThrowArgs> = z.object({
  select: LikeSelectSchema.optional(),
  include: LikeIncludeSchema.optional(),
  where: LikeWhereInputSchema.optional(), 
  orderBy: z.union([ LikeOrderByWithRelationInputSchema.array(), LikeOrderByWithRelationInputSchema ]).optional(),
  cursor: LikeWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ LikeScalarFieldEnumSchema, LikeScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const LikeFindManyArgsSchema: z.ZodType<Prisma.LikeFindManyArgs> = z.object({
  select: LikeSelectSchema.optional(),
  include: LikeIncludeSchema.optional(),
  where: LikeWhereInputSchema.optional(), 
  orderBy: z.union([ LikeOrderByWithRelationInputSchema.array(), LikeOrderByWithRelationInputSchema ]).optional(),
  cursor: LikeWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ LikeScalarFieldEnumSchema, LikeScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const LikeAggregateArgsSchema: z.ZodType<Prisma.LikeAggregateArgs> = z.object({
  where: LikeWhereInputSchema.optional(), 
  orderBy: z.union([ LikeOrderByWithRelationInputSchema.array(), LikeOrderByWithRelationInputSchema ]).optional(),
  cursor: LikeWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const LikeGroupByArgsSchema: z.ZodType<Prisma.LikeGroupByArgs> = z.object({
  where: LikeWhereInputSchema.optional(), 
  orderBy: z.union([ LikeOrderByWithAggregationInputSchema.array(), LikeOrderByWithAggregationInputSchema ]).optional(),
  by: LikeScalarFieldEnumSchema.array(), 
  having: LikeScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const LikeFindUniqueArgsSchema: z.ZodType<Prisma.LikeFindUniqueArgs> = z.object({
  select: LikeSelectSchema.optional(),
  include: LikeIncludeSchema.optional(),
  where: LikeWhereUniqueInputSchema, 
}).strict();

export const LikeFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.LikeFindUniqueOrThrowArgs> = z.object({
  select: LikeSelectSchema.optional(),
  include: LikeIncludeSchema.optional(),
  where: LikeWhereUniqueInputSchema, 
}).strict();

export const CommentFindFirstArgsSchema: z.ZodType<Prisma.CommentFindFirstArgs> = z.object({
  select: CommentSelectSchema.optional(),
  include: CommentIncludeSchema.optional(),
  where: CommentWhereInputSchema.optional(), 
  orderBy: z.union([ CommentOrderByWithRelationInputSchema.array(), CommentOrderByWithRelationInputSchema ]).optional(),
  cursor: CommentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ CommentScalarFieldEnumSchema, CommentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const CommentFindFirstOrThrowArgsSchema: z.ZodType<Prisma.CommentFindFirstOrThrowArgs> = z.object({
  select: CommentSelectSchema.optional(),
  include: CommentIncludeSchema.optional(),
  where: CommentWhereInputSchema.optional(), 
  orderBy: z.union([ CommentOrderByWithRelationInputSchema.array(), CommentOrderByWithRelationInputSchema ]).optional(),
  cursor: CommentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ CommentScalarFieldEnumSchema, CommentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const CommentFindManyArgsSchema: z.ZodType<Prisma.CommentFindManyArgs> = z.object({
  select: CommentSelectSchema.optional(),
  include: CommentIncludeSchema.optional(),
  where: CommentWhereInputSchema.optional(), 
  orderBy: z.union([ CommentOrderByWithRelationInputSchema.array(), CommentOrderByWithRelationInputSchema ]).optional(),
  cursor: CommentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ CommentScalarFieldEnumSchema, CommentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const CommentAggregateArgsSchema: z.ZodType<Prisma.CommentAggregateArgs> = z.object({
  where: CommentWhereInputSchema.optional(), 
  orderBy: z.union([ CommentOrderByWithRelationInputSchema.array(), CommentOrderByWithRelationInputSchema ]).optional(),
  cursor: CommentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const CommentGroupByArgsSchema: z.ZodType<Prisma.CommentGroupByArgs> = z.object({
  where: CommentWhereInputSchema.optional(), 
  orderBy: z.union([ CommentOrderByWithAggregationInputSchema.array(), CommentOrderByWithAggregationInputSchema ]).optional(),
  by: CommentScalarFieldEnumSchema.array(), 
  having: CommentScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const CommentFindUniqueArgsSchema: z.ZodType<Prisma.CommentFindUniqueArgs> = z.object({
  select: CommentSelectSchema.optional(),
  include: CommentIncludeSchema.optional(),
  where: CommentWhereUniqueInputSchema, 
}).strict();

export const CommentFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.CommentFindUniqueOrThrowArgs> = z.object({
  select: CommentSelectSchema.optional(),
  include: CommentIncludeSchema.optional(),
  where: CommentWhereUniqueInputSchema, 
}).strict();

export const AttachmentFindFirstArgsSchema: z.ZodType<Prisma.AttachmentFindFirstArgs> = z.object({
  select: AttachmentSelectSchema.optional(),
  include: AttachmentIncludeSchema.optional(),
  where: AttachmentWhereInputSchema.optional(), 
  orderBy: z.union([ AttachmentOrderByWithRelationInputSchema.array(), AttachmentOrderByWithRelationInputSchema ]).optional(),
  cursor: AttachmentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ AttachmentScalarFieldEnumSchema, AttachmentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const AttachmentFindFirstOrThrowArgsSchema: z.ZodType<Prisma.AttachmentFindFirstOrThrowArgs> = z.object({
  select: AttachmentSelectSchema.optional(),
  include: AttachmentIncludeSchema.optional(),
  where: AttachmentWhereInputSchema.optional(), 
  orderBy: z.union([ AttachmentOrderByWithRelationInputSchema.array(), AttachmentOrderByWithRelationInputSchema ]).optional(),
  cursor: AttachmentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ AttachmentScalarFieldEnumSchema, AttachmentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const AttachmentFindManyArgsSchema: z.ZodType<Prisma.AttachmentFindManyArgs> = z.object({
  select: AttachmentSelectSchema.optional(),
  include: AttachmentIncludeSchema.optional(),
  where: AttachmentWhereInputSchema.optional(), 
  orderBy: z.union([ AttachmentOrderByWithRelationInputSchema.array(), AttachmentOrderByWithRelationInputSchema ]).optional(),
  cursor: AttachmentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ AttachmentScalarFieldEnumSchema, AttachmentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const AttachmentAggregateArgsSchema: z.ZodType<Prisma.AttachmentAggregateArgs> = z.object({
  where: AttachmentWhereInputSchema.optional(), 
  orderBy: z.union([ AttachmentOrderByWithRelationInputSchema.array(), AttachmentOrderByWithRelationInputSchema ]).optional(),
  cursor: AttachmentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const AttachmentGroupByArgsSchema: z.ZodType<Prisma.AttachmentGroupByArgs> = z.object({
  where: AttachmentWhereInputSchema.optional(), 
  orderBy: z.union([ AttachmentOrderByWithAggregationInputSchema.array(), AttachmentOrderByWithAggregationInputSchema ]).optional(),
  by: AttachmentScalarFieldEnumSchema.array(), 
  having: AttachmentScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const AttachmentFindUniqueArgsSchema: z.ZodType<Prisma.AttachmentFindUniqueArgs> = z.object({
  select: AttachmentSelectSchema.optional(),
  include: AttachmentIncludeSchema.optional(),
  where: AttachmentWhereUniqueInputSchema, 
}).strict();

export const AttachmentFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.AttachmentFindUniqueOrThrowArgs> = z.object({
  select: AttachmentSelectSchema.optional(),
  include: AttachmentIncludeSchema.optional(),
  where: AttachmentWhereUniqueInputSchema, 
}).strict();

export const ApplicationFindFirstArgsSchema: z.ZodType<Prisma.ApplicationFindFirstArgs> = z.object({
  select: ApplicationSelectSchema.optional(),
  include: ApplicationIncludeSchema.optional(),
  where: ApplicationWhereInputSchema.optional(), 
  orderBy: z.union([ ApplicationOrderByWithRelationInputSchema.array(), ApplicationOrderByWithRelationInputSchema ]).optional(),
  cursor: ApplicationWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ApplicationScalarFieldEnumSchema, ApplicationScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ApplicationFindFirstOrThrowArgsSchema: z.ZodType<Prisma.ApplicationFindFirstOrThrowArgs> = z.object({
  select: ApplicationSelectSchema.optional(),
  include: ApplicationIncludeSchema.optional(),
  where: ApplicationWhereInputSchema.optional(), 
  orderBy: z.union([ ApplicationOrderByWithRelationInputSchema.array(), ApplicationOrderByWithRelationInputSchema ]).optional(),
  cursor: ApplicationWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ApplicationScalarFieldEnumSchema, ApplicationScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ApplicationFindManyArgsSchema: z.ZodType<Prisma.ApplicationFindManyArgs> = z.object({
  select: ApplicationSelectSchema.optional(),
  include: ApplicationIncludeSchema.optional(),
  where: ApplicationWhereInputSchema.optional(), 
  orderBy: z.union([ ApplicationOrderByWithRelationInputSchema.array(), ApplicationOrderByWithRelationInputSchema ]).optional(),
  cursor: ApplicationWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ApplicationScalarFieldEnumSchema, ApplicationScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ApplicationAggregateArgsSchema: z.ZodType<Prisma.ApplicationAggregateArgs> = z.object({
  where: ApplicationWhereInputSchema.optional(), 
  orderBy: z.union([ ApplicationOrderByWithRelationInputSchema.array(), ApplicationOrderByWithRelationInputSchema ]).optional(),
  cursor: ApplicationWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const ApplicationGroupByArgsSchema: z.ZodType<Prisma.ApplicationGroupByArgs> = z.object({
  where: ApplicationWhereInputSchema.optional(), 
  orderBy: z.union([ ApplicationOrderByWithAggregationInputSchema.array(), ApplicationOrderByWithAggregationInputSchema ]).optional(),
  by: ApplicationScalarFieldEnumSchema.array(), 
  having: ApplicationScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const ApplicationFindUniqueArgsSchema: z.ZodType<Prisma.ApplicationFindUniqueArgs> = z.object({
  select: ApplicationSelectSchema.optional(),
  include: ApplicationIncludeSchema.optional(),
  where: ApplicationWhereUniqueInputSchema, 
}).strict();

export const ApplicationFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.ApplicationFindUniqueOrThrowArgs> = z.object({
  select: ApplicationSelectSchema.optional(),
  include: ApplicationIncludeSchema.optional(),
  where: ApplicationWhereUniqueInputSchema, 
}).strict();

export const ReviewFindFirstArgsSchema: z.ZodType<Prisma.ReviewFindFirstArgs> = z.object({
  select: ReviewSelectSchema.optional(),
  include: ReviewIncludeSchema.optional(),
  where: ReviewWhereInputSchema.optional(), 
  orderBy: z.union([ ReviewOrderByWithRelationInputSchema.array(), ReviewOrderByWithRelationInputSchema ]).optional(),
  cursor: ReviewWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ReviewScalarFieldEnumSchema, ReviewScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ReviewFindFirstOrThrowArgsSchema: z.ZodType<Prisma.ReviewFindFirstOrThrowArgs> = z.object({
  select: ReviewSelectSchema.optional(),
  include: ReviewIncludeSchema.optional(),
  where: ReviewWhereInputSchema.optional(), 
  orderBy: z.union([ ReviewOrderByWithRelationInputSchema.array(), ReviewOrderByWithRelationInputSchema ]).optional(),
  cursor: ReviewWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ReviewScalarFieldEnumSchema, ReviewScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ReviewFindManyArgsSchema: z.ZodType<Prisma.ReviewFindManyArgs> = z.object({
  select: ReviewSelectSchema.optional(),
  include: ReviewIncludeSchema.optional(),
  where: ReviewWhereInputSchema.optional(), 
  orderBy: z.union([ ReviewOrderByWithRelationInputSchema.array(), ReviewOrderByWithRelationInputSchema ]).optional(),
  cursor: ReviewWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ReviewScalarFieldEnumSchema, ReviewScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ReviewAggregateArgsSchema: z.ZodType<Prisma.ReviewAggregateArgs> = z.object({
  where: ReviewWhereInputSchema.optional(), 
  orderBy: z.union([ ReviewOrderByWithRelationInputSchema.array(), ReviewOrderByWithRelationInputSchema ]).optional(),
  cursor: ReviewWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const ReviewGroupByArgsSchema: z.ZodType<Prisma.ReviewGroupByArgs> = z.object({
  where: ReviewWhereInputSchema.optional(), 
  orderBy: z.union([ ReviewOrderByWithAggregationInputSchema.array(), ReviewOrderByWithAggregationInputSchema ]).optional(),
  by: ReviewScalarFieldEnumSchema.array(), 
  having: ReviewScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const ReviewFindUniqueArgsSchema: z.ZodType<Prisma.ReviewFindUniqueArgs> = z.object({
  select: ReviewSelectSchema.optional(),
  include: ReviewIncludeSchema.optional(),
  where: ReviewWhereUniqueInputSchema, 
}).strict();

export const ReviewFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.ReviewFindUniqueOrThrowArgs> = z.object({
  select: ReviewSelectSchema.optional(),
  include: ReviewIncludeSchema.optional(),
  where: ReviewWhereUniqueInputSchema, 
}).strict();

export const ConversationFindFirstArgsSchema: z.ZodType<Prisma.ConversationFindFirstArgs> = z.object({
  select: ConversationSelectSchema.optional(),
  include: ConversationIncludeSchema.optional(),
  where: ConversationWhereInputSchema.optional(), 
  orderBy: z.union([ ConversationOrderByWithRelationInputSchema.array(), ConversationOrderByWithRelationInputSchema ]).optional(),
  cursor: ConversationWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ConversationScalarFieldEnumSchema, ConversationScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ConversationFindFirstOrThrowArgsSchema: z.ZodType<Prisma.ConversationFindFirstOrThrowArgs> = z.object({
  select: ConversationSelectSchema.optional(),
  include: ConversationIncludeSchema.optional(),
  where: ConversationWhereInputSchema.optional(), 
  orderBy: z.union([ ConversationOrderByWithRelationInputSchema.array(), ConversationOrderByWithRelationInputSchema ]).optional(),
  cursor: ConversationWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ConversationScalarFieldEnumSchema, ConversationScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ConversationFindManyArgsSchema: z.ZodType<Prisma.ConversationFindManyArgs> = z.object({
  select: ConversationSelectSchema.optional(),
  include: ConversationIncludeSchema.optional(),
  where: ConversationWhereInputSchema.optional(), 
  orderBy: z.union([ ConversationOrderByWithRelationInputSchema.array(), ConversationOrderByWithRelationInputSchema ]).optional(),
  cursor: ConversationWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ConversationScalarFieldEnumSchema, ConversationScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ConversationAggregateArgsSchema: z.ZodType<Prisma.ConversationAggregateArgs> = z.object({
  where: ConversationWhereInputSchema.optional(), 
  orderBy: z.union([ ConversationOrderByWithRelationInputSchema.array(), ConversationOrderByWithRelationInputSchema ]).optional(),
  cursor: ConversationWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const ConversationGroupByArgsSchema: z.ZodType<Prisma.ConversationGroupByArgs> = z.object({
  where: ConversationWhereInputSchema.optional(), 
  orderBy: z.union([ ConversationOrderByWithAggregationInputSchema.array(), ConversationOrderByWithAggregationInputSchema ]).optional(),
  by: ConversationScalarFieldEnumSchema.array(), 
  having: ConversationScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const ConversationFindUniqueArgsSchema: z.ZodType<Prisma.ConversationFindUniqueArgs> = z.object({
  select: ConversationSelectSchema.optional(),
  include: ConversationIncludeSchema.optional(),
  where: ConversationWhereUniqueInputSchema, 
}).strict();

export const ConversationFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.ConversationFindUniqueOrThrowArgs> = z.object({
  select: ConversationSelectSchema.optional(),
  include: ConversationIncludeSchema.optional(),
  where: ConversationWhereUniqueInputSchema, 
}).strict();

export const MessageFindFirstArgsSchema: z.ZodType<Prisma.MessageFindFirstArgs> = z.object({
  select: MessageSelectSchema.optional(),
  include: MessageIncludeSchema.optional(),
  where: MessageWhereInputSchema.optional(), 
  orderBy: z.union([ MessageOrderByWithRelationInputSchema.array(), MessageOrderByWithRelationInputSchema ]).optional(),
  cursor: MessageWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ MessageScalarFieldEnumSchema, MessageScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const MessageFindFirstOrThrowArgsSchema: z.ZodType<Prisma.MessageFindFirstOrThrowArgs> = z.object({
  select: MessageSelectSchema.optional(),
  include: MessageIncludeSchema.optional(),
  where: MessageWhereInputSchema.optional(), 
  orderBy: z.union([ MessageOrderByWithRelationInputSchema.array(), MessageOrderByWithRelationInputSchema ]).optional(),
  cursor: MessageWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ MessageScalarFieldEnumSchema, MessageScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const MessageFindManyArgsSchema: z.ZodType<Prisma.MessageFindManyArgs> = z.object({
  select: MessageSelectSchema.optional(),
  include: MessageIncludeSchema.optional(),
  where: MessageWhereInputSchema.optional(), 
  orderBy: z.union([ MessageOrderByWithRelationInputSchema.array(), MessageOrderByWithRelationInputSchema ]).optional(),
  cursor: MessageWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ MessageScalarFieldEnumSchema, MessageScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const MessageAggregateArgsSchema: z.ZodType<Prisma.MessageAggregateArgs> = z.object({
  where: MessageWhereInputSchema.optional(), 
  orderBy: z.union([ MessageOrderByWithRelationInputSchema.array(), MessageOrderByWithRelationInputSchema ]).optional(),
  cursor: MessageWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const MessageGroupByArgsSchema: z.ZodType<Prisma.MessageGroupByArgs> = z.object({
  where: MessageWhereInputSchema.optional(), 
  orderBy: z.union([ MessageOrderByWithAggregationInputSchema.array(), MessageOrderByWithAggregationInputSchema ]).optional(),
  by: MessageScalarFieldEnumSchema.array(), 
  having: MessageScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const MessageFindUniqueArgsSchema: z.ZodType<Prisma.MessageFindUniqueArgs> = z.object({
  select: MessageSelectSchema.optional(),
  include: MessageIncludeSchema.optional(),
  where: MessageWhereUniqueInputSchema, 
}).strict();

export const MessageFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.MessageFindUniqueOrThrowArgs> = z.object({
  select: MessageSelectSchema.optional(),
  include: MessageIncludeSchema.optional(),
  where: MessageWhereUniqueInputSchema, 
}).strict();

export const EmailTokenFindFirstArgsSchema: z.ZodType<Prisma.EmailTokenFindFirstArgs> = z.object({
  select: EmailTokenSelectSchema.optional(),
  include: EmailTokenIncludeSchema.optional(),
  where: EmailTokenWhereInputSchema.optional(), 
  orderBy: z.union([ EmailTokenOrderByWithRelationInputSchema.array(), EmailTokenOrderByWithRelationInputSchema ]).optional(),
  cursor: EmailTokenWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ EmailTokenScalarFieldEnumSchema, EmailTokenScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const EmailTokenFindFirstOrThrowArgsSchema: z.ZodType<Prisma.EmailTokenFindFirstOrThrowArgs> = z.object({
  select: EmailTokenSelectSchema.optional(),
  include: EmailTokenIncludeSchema.optional(),
  where: EmailTokenWhereInputSchema.optional(), 
  orderBy: z.union([ EmailTokenOrderByWithRelationInputSchema.array(), EmailTokenOrderByWithRelationInputSchema ]).optional(),
  cursor: EmailTokenWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ EmailTokenScalarFieldEnumSchema, EmailTokenScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const EmailTokenFindManyArgsSchema: z.ZodType<Prisma.EmailTokenFindManyArgs> = z.object({
  select: EmailTokenSelectSchema.optional(),
  include: EmailTokenIncludeSchema.optional(),
  where: EmailTokenWhereInputSchema.optional(), 
  orderBy: z.union([ EmailTokenOrderByWithRelationInputSchema.array(), EmailTokenOrderByWithRelationInputSchema ]).optional(),
  cursor: EmailTokenWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ EmailTokenScalarFieldEnumSchema, EmailTokenScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const EmailTokenAggregateArgsSchema: z.ZodType<Prisma.EmailTokenAggregateArgs> = z.object({
  where: EmailTokenWhereInputSchema.optional(), 
  orderBy: z.union([ EmailTokenOrderByWithRelationInputSchema.array(), EmailTokenOrderByWithRelationInputSchema ]).optional(),
  cursor: EmailTokenWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const EmailTokenGroupByArgsSchema: z.ZodType<Prisma.EmailTokenGroupByArgs> = z.object({
  where: EmailTokenWhereInputSchema.optional(), 
  orderBy: z.union([ EmailTokenOrderByWithAggregationInputSchema.array(), EmailTokenOrderByWithAggregationInputSchema ]).optional(),
  by: EmailTokenScalarFieldEnumSchema.array(), 
  having: EmailTokenScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const EmailTokenFindUniqueArgsSchema: z.ZodType<Prisma.EmailTokenFindUniqueArgs> = z.object({
  select: EmailTokenSelectSchema.optional(),
  include: EmailTokenIncludeSchema.optional(),
  where: EmailTokenWhereUniqueInputSchema, 
}).strict();

export const EmailTokenFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.EmailTokenFindUniqueOrThrowArgs> = z.object({
  select: EmailTokenSelectSchema.optional(),
  include: EmailTokenIncludeSchema.optional(),
  where: EmailTokenWhereUniqueInputSchema, 
}).strict();

export const UserCreateArgsSchema: z.ZodType<Prisma.UserCreateArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  data: z.union([ UserCreateInputSchema, UserUncheckedCreateInputSchema ]),
}).strict();

export const UserUpsertArgsSchema: z.ZodType<Prisma.UserUpsertArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereUniqueInputSchema, 
  create: z.union([ UserCreateInputSchema, UserUncheckedCreateInputSchema ]),
  update: z.union([ UserUpdateInputSchema, UserUncheckedUpdateInputSchema ]),
}).strict();

export const UserCreateManyArgsSchema: z.ZodType<Prisma.UserCreateManyArgs> = z.object({
  data: z.union([ UserCreateManyInputSchema, UserCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const UserCreateManyAndReturnArgsSchema: z.ZodType<Prisma.UserCreateManyAndReturnArgs> = z.object({
  data: z.union([ UserCreateManyInputSchema, UserCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const UserDeleteArgsSchema: z.ZodType<Prisma.UserDeleteArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereUniqueInputSchema, 
}).strict();

export const UserUpdateArgsSchema: z.ZodType<Prisma.UserUpdateArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  data: z.union([ UserUpdateInputSchema, UserUncheckedUpdateInputSchema ]),
  where: UserWhereUniqueInputSchema, 
}).strict();

export const UserUpdateManyArgsSchema: z.ZodType<Prisma.UserUpdateManyArgs> = z.object({
  data: z.union([ UserUpdateManyMutationInputSchema, UserUncheckedUpdateManyInputSchema ]),
  where: UserWhereInputSchema.optional(), 
}).strict();

export const UserDeleteManyArgsSchema: z.ZodType<Prisma.UserDeleteManyArgs> = z.object({
  where: UserWhereInputSchema.optional(), 
}).strict();

export const ProjectCreateArgsSchema: z.ZodType<Prisma.ProjectCreateArgs> = z.object({
  select: ProjectSelectSchema.optional(),
  include: ProjectIncludeSchema.optional(),
  data: z.union([ ProjectCreateInputSchema, ProjectUncheckedCreateInputSchema ]),
}).strict();

export const ProjectUpsertArgsSchema: z.ZodType<Prisma.ProjectUpsertArgs> = z.object({
  select: ProjectSelectSchema.optional(),
  include: ProjectIncludeSchema.optional(),
  where: ProjectWhereUniqueInputSchema, 
  create: z.union([ ProjectCreateInputSchema, ProjectUncheckedCreateInputSchema ]),
  update: z.union([ ProjectUpdateInputSchema, ProjectUncheckedUpdateInputSchema ]),
}).strict();

export const ProjectCreateManyArgsSchema: z.ZodType<Prisma.ProjectCreateManyArgs> = z.object({
  data: z.union([ ProjectCreateManyInputSchema, ProjectCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const ProjectCreateManyAndReturnArgsSchema: z.ZodType<Prisma.ProjectCreateManyAndReturnArgs> = z.object({
  data: z.union([ ProjectCreateManyInputSchema, ProjectCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const ProjectDeleteArgsSchema: z.ZodType<Prisma.ProjectDeleteArgs> = z.object({
  select: ProjectSelectSchema.optional(),
  include: ProjectIncludeSchema.optional(),
  where: ProjectWhereUniqueInputSchema, 
}).strict();

export const ProjectUpdateArgsSchema: z.ZodType<Prisma.ProjectUpdateArgs> = z.object({
  select: ProjectSelectSchema.optional(),
  include: ProjectIncludeSchema.optional(),
  data: z.union([ ProjectUpdateInputSchema, ProjectUncheckedUpdateInputSchema ]),
  where: ProjectWhereUniqueInputSchema, 
}).strict();

export const ProjectUpdateManyArgsSchema: z.ZodType<Prisma.ProjectUpdateManyArgs> = z.object({
  data: z.union([ ProjectUpdateManyMutationInputSchema, ProjectUncheckedUpdateManyInputSchema ]),
  where: ProjectWhereInputSchema.optional(), 
}).strict();

export const ProjectDeleteManyArgsSchema: z.ZodType<Prisma.ProjectDeleteManyArgs> = z.object({
  where: ProjectWhereInputSchema.optional(), 
}).strict();

export const LikeCreateArgsSchema: z.ZodType<Prisma.LikeCreateArgs> = z.object({
  select: LikeSelectSchema.optional(),
  include: LikeIncludeSchema.optional(),
  data: z.union([ LikeCreateInputSchema, LikeUncheckedCreateInputSchema ]),
}).strict();

export const LikeUpsertArgsSchema: z.ZodType<Prisma.LikeUpsertArgs> = z.object({
  select: LikeSelectSchema.optional(),
  include: LikeIncludeSchema.optional(),
  where: LikeWhereUniqueInputSchema, 
  create: z.union([ LikeCreateInputSchema, LikeUncheckedCreateInputSchema ]),
  update: z.union([ LikeUpdateInputSchema, LikeUncheckedUpdateInputSchema ]),
}).strict();

export const LikeCreateManyArgsSchema: z.ZodType<Prisma.LikeCreateManyArgs> = z.object({
  data: z.union([ LikeCreateManyInputSchema, LikeCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const LikeCreateManyAndReturnArgsSchema: z.ZodType<Prisma.LikeCreateManyAndReturnArgs> = z.object({
  data: z.union([ LikeCreateManyInputSchema, LikeCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const LikeDeleteArgsSchema: z.ZodType<Prisma.LikeDeleteArgs> = z.object({
  select: LikeSelectSchema.optional(),
  include: LikeIncludeSchema.optional(),
  where: LikeWhereUniqueInputSchema, 
}).strict();

export const LikeUpdateArgsSchema: z.ZodType<Prisma.LikeUpdateArgs> = z.object({
  select: LikeSelectSchema.optional(),
  include: LikeIncludeSchema.optional(),
  data: z.union([ LikeUpdateInputSchema, LikeUncheckedUpdateInputSchema ]),
  where: LikeWhereUniqueInputSchema, 
}).strict();

export const LikeUpdateManyArgsSchema: z.ZodType<Prisma.LikeUpdateManyArgs> = z.object({
  data: z.union([ LikeUpdateManyMutationInputSchema, LikeUncheckedUpdateManyInputSchema ]),
  where: LikeWhereInputSchema.optional(), 
}).strict();

export const LikeDeleteManyArgsSchema: z.ZodType<Prisma.LikeDeleteManyArgs> = z.object({
  where: LikeWhereInputSchema.optional(), 
}).strict();

export const CommentCreateArgsSchema: z.ZodType<Prisma.CommentCreateArgs> = z.object({
  select: CommentSelectSchema.optional(),
  include: CommentIncludeSchema.optional(),
  data: z.union([ CommentCreateInputSchema, CommentUncheckedCreateInputSchema ]),
}).strict();

export const CommentUpsertArgsSchema: z.ZodType<Prisma.CommentUpsertArgs> = z.object({
  select: CommentSelectSchema.optional(),
  include: CommentIncludeSchema.optional(),
  where: CommentWhereUniqueInputSchema, 
  create: z.union([ CommentCreateInputSchema, CommentUncheckedCreateInputSchema ]),
  update: z.union([ CommentUpdateInputSchema, CommentUncheckedUpdateInputSchema ]),
}).strict();

export const CommentCreateManyArgsSchema: z.ZodType<Prisma.CommentCreateManyArgs> = z.object({
  data: z.union([ CommentCreateManyInputSchema, CommentCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const CommentCreateManyAndReturnArgsSchema: z.ZodType<Prisma.CommentCreateManyAndReturnArgs> = z.object({
  data: z.union([ CommentCreateManyInputSchema, CommentCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const CommentDeleteArgsSchema: z.ZodType<Prisma.CommentDeleteArgs> = z.object({
  select: CommentSelectSchema.optional(),
  include: CommentIncludeSchema.optional(),
  where: CommentWhereUniqueInputSchema, 
}).strict();

export const CommentUpdateArgsSchema: z.ZodType<Prisma.CommentUpdateArgs> = z.object({
  select: CommentSelectSchema.optional(),
  include: CommentIncludeSchema.optional(),
  data: z.union([ CommentUpdateInputSchema, CommentUncheckedUpdateInputSchema ]),
  where: CommentWhereUniqueInputSchema, 
}).strict();

export const CommentUpdateManyArgsSchema: z.ZodType<Prisma.CommentUpdateManyArgs> = z.object({
  data: z.union([ CommentUpdateManyMutationInputSchema, CommentUncheckedUpdateManyInputSchema ]),
  where: CommentWhereInputSchema.optional(), 
}).strict();

export const CommentDeleteManyArgsSchema: z.ZodType<Prisma.CommentDeleteManyArgs> = z.object({
  where: CommentWhereInputSchema.optional(), 
}).strict();

export const AttachmentCreateArgsSchema: z.ZodType<Prisma.AttachmentCreateArgs> = z.object({
  select: AttachmentSelectSchema.optional(),
  include: AttachmentIncludeSchema.optional(),
  data: z.union([ AttachmentCreateInputSchema, AttachmentUncheckedCreateInputSchema ]),
}).strict();

export const AttachmentUpsertArgsSchema: z.ZodType<Prisma.AttachmentUpsertArgs> = z.object({
  select: AttachmentSelectSchema.optional(),
  include: AttachmentIncludeSchema.optional(),
  where: AttachmentWhereUniqueInputSchema, 
  create: z.union([ AttachmentCreateInputSchema, AttachmentUncheckedCreateInputSchema ]),
  update: z.union([ AttachmentUpdateInputSchema, AttachmentUncheckedUpdateInputSchema ]),
}).strict();

export const AttachmentCreateManyArgsSchema: z.ZodType<Prisma.AttachmentCreateManyArgs> = z.object({
  data: z.union([ AttachmentCreateManyInputSchema, AttachmentCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const AttachmentCreateManyAndReturnArgsSchema: z.ZodType<Prisma.AttachmentCreateManyAndReturnArgs> = z.object({
  data: z.union([ AttachmentCreateManyInputSchema, AttachmentCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const AttachmentDeleteArgsSchema: z.ZodType<Prisma.AttachmentDeleteArgs> = z.object({
  select: AttachmentSelectSchema.optional(),
  include: AttachmentIncludeSchema.optional(),
  where: AttachmentWhereUniqueInputSchema, 
}).strict();

export const AttachmentUpdateArgsSchema: z.ZodType<Prisma.AttachmentUpdateArgs> = z.object({
  select: AttachmentSelectSchema.optional(),
  include: AttachmentIncludeSchema.optional(),
  data: z.union([ AttachmentUpdateInputSchema, AttachmentUncheckedUpdateInputSchema ]),
  where: AttachmentWhereUniqueInputSchema, 
}).strict();

export const AttachmentUpdateManyArgsSchema: z.ZodType<Prisma.AttachmentUpdateManyArgs> = z.object({
  data: z.union([ AttachmentUpdateManyMutationInputSchema, AttachmentUncheckedUpdateManyInputSchema ]),
  where: AttachmentWhereInputSchema.optional(), 
}).strict();

export const AttachmentDeleteManyArgsSchema: z.ZodType<Prisma.AttachmentDeleteManyArgs> = z.object({
  where: AttachmentWhereInputSchema.optional(), 
}).strict();

export const ApplicationCreateArgsSchema: z.ZodType<Prisma.ApplicationCreateArgs> = z.object({
  select: ApplicationSelectSchema.optional(),
  include: ApplicationIncludeSchema.optional(),
  data: z.union([ ApplicationCreateInputSchema, ApplicationUncheckedCreateInputSchema ]),
}).strict();

export const ApplicationUpsertArgsSchema: z.ZodType<Prisma.ApplicationUpsertArgs> = z.object({
  select: ApplicationSelectSchema.optional(),
  include: ApplicationIncludeSchema.optional(),
  where: ApplicationWhereUniqueInputSchema, 
  create: z.union([ ApplicationCreateInputSchema, ApplicationUncheckedCreateInputSchema ]),
  update: z.union([ ApplicationUpdateInputSchema, ApplicationUncheckedUpdateInputSchema ]),
}).strict();

export const ApplicationCreateManyArgsSchema: z.ZodType<Prisma.ApplicationCreateManyArgs> = z.object({
  data: z.union([ ApplicationCreateManyInputSchema, ApplicationCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const ApplicationCreateManyAndReturnArgsSchema: z.ZodType<Prisma.ApplicationCreateManyAndReturnArgs> = z.object({
  data: z.union([ ApplicationCreateManyInputSchema, ApplicationCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const ApplicationDeleteArgsSchema: z.ZodType<Prisma.ApplicationDeleteArgs> = z.object({
  select: ApplicationSelectSchema.optional(),
  include: ApplicationIncludeSchema.optional(),
  where: ApplicationWhereUniqueInputSchema, 
}).strict();

export const ApplicationUpdateArgsSchema: z.ZodType<Prisma.ApplicationUpdateArgs> = z.object({
  select: ApplicationSelectSchema.optional(),
  include: ApplicationIncludeSchema.optional(),
  data: z.union([ ApplicationUpdateInputSchema, ApplicationUncheckedUpdateInputSchema ]),
  where: ApplicationWhereUniqueInputSchema, 
}).strict();

export const ApplicationUpdateManyArgsSchema: z.ZodType<Prisma.ApplicationUpdateManyArgs> = z.object({
  data: z.union([ ApplicationUpdateManyMutationInputSchema, ApplicationUncheckedUpdateManyInputSchema ]),
  where: ApplicationWhereInputSchema.optional(), 
}).strict();

export const ApplicationDeleteManyArgsSchema: z.ZodType<Prisma.ApplicationDeleteManyArgs> = z.object({
  where: ApplicationWhereInputSchema.optional(), 
}).strict();

export const ReviewCreateArgsSchema: z.ZodType<Prisma.ReviewCreateArgs> = z.object({
  select: ReviewSelectSchema.optional(),
  include: ReviewIncludeSchema.optional(),
  data: z.union([ ReviewCreateInputSchema, ReviewUncheckedCreateInputSchema ]),
}).strict();

export const ReviewUpsertArgsSchema: z.ZodType<Prisma.ReviewUpsertArgs> = z.object({
  select: ReviewSelectSchema.optional(),
  include: ReviewIncludeSchema.optional(),
  where: ReviewWhereUniqueInputSchema, 
  create: z.union([ ReviewCreateInputSchema, ReviewUncheckedCreateInputSchema ]),
  update: z.union([ ReviewUpdateInputSchema, ReviewUncheckedUpdateInputSchema ]),
}).strict();

export const ReviewCreateManyArgsSchema: z.ZodType<Prisma.ReviewCreateManyArgs> = z.object({
  data: z.union([ ReviewCreateManyInputSchema, ReviewCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const ReviewCreateManyAndReturnArgsSchema: z.ZodType<Prisma.ReviewCreateManyAndReturnArgs> = z.object({
  data: z.union([ ReviewCreateManyInputSchema, ReviewCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const ReviewDeleteArgsSchema: z.ZodType<Prisma.ReviewDeleteArgs> = z.object({
  select: ReviewSelectSchema.optional(),
  include: ReviewIncludeSchema.optional(),
  where: ReviewWhereUniqueInputSchema, 
}).strict();

export const ReviewUpdateArgsSchema: z.ZodType<Prisma.ReviewUpdateArgs> = z.object({
  select: ReviewSelectSchema.optional(),
  include: ReviewIncludeSchema.optional(),
  data: z.union([ ReviewUpdateInputSchema, ReviewUncheckedUpdateInputSchema ]),
  where: ReviewWhereUniqueInputSchema, 
}).strict();

export const ReviewUpdateManyArgsSchema: z.ZodType<Prisma.ReviewUpdateManyArgs> = z.object({
  data: z.union([ ReviewUpdateManyMutationInputSchema, ReviewUncheckedUpdateManyInputSchema ]),
  where: ReviewWhereInputSchema.optional(), 
}).strict();

export const ReviewDeleteManyArgsSchema: z.ZodType<Prisma.ReviewDeleteManyArgs> = z.object({
  where: ReviewWhereInputSchema.optional(), 
}).strict();

export const ConversationCreateArgsSchema: z.ZodType<Prisma.ConversationCreateArgs> = z.object({
  select: ConversationSelectSchema.optional(),
  include: ConversationIncludeSchema.optional(),
  data: z.union([ ConversationCreateInputSchema, ConversationUncheckedCreateInputSchema ]),
}).strict();

export const ConversationUpsertArgsSchema: z.ZodType<Prisma.ConversationUpsertArgs> = z.object({
  select: ConversationSelectSchema.optional(),
  include: ConversationIncludeSchema.optional(),
  where: ConversationWhereUniqueInputSchema, 
  create: z.union([ ConversationCreateInputSchema, ConversationUncheckedCreateInputSchema ]),
  update: z.union([ ConversationUpdateInputSchema, ConversationUncheckedUpdateInputSchema ]),
}).strict();

export const ConversationCreateManyArgsSchema: z.ZodType<Prisma.ConversationCreateManyArgs> = z.object({
  data: z.union([ ConversationCreateManyInputSchema, ConversationCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const ConversationCreateManyAndReturnArgsSchema: z.ZodType<Prisma.ConversationCreateManyAndReturnArgs> = z.object({
  data: z.union([ ConversationCreateManyInputSchema, ConversationCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const ConversationDeleteArgsSchema: z.ZodType<Prisma.ConversationDeleteArgs> = z.object({
  select: ConversationSelectSchema.optional(),
  include: ConversationIncludeSchema.optional(),
  where: ConversationWhereUniqueInputSchema, 
}).strict();

export const ConversationUpdateArgsSchema: z.ZodType<Prisma.ConversationUpdateArgs> = z.object({
  select: ConversationSelectSchema.optional(),
  include: ConversationIncludeSchema.optional(),
  data: z.union([ ConversationUpdateInputSchema, ConversationUncheckedUpdateInputSchema ]),
  where: ConversationWhereUniqueInputSchema, 
}).strict();

export const ConversationUpdateManyArgsSchema: z.ZodType<Prisma.ConversationUpdateManyArgs> = z.object({
  data: z.union([ ConversationUpdateManyMutationInputSchema, ConversationUncheckedUpdateManyInputSchema ]),
  where: ConversationWhereInputSchema.optional(), 
}).strict();

export const ConversationDeleteManyArgsSchema: z.ZodType<Prisma.ConversationDeleteManyArgs> = z.object({
  where: ConversationWhereInputSchema.optional(), 
}).strict();

export const MessageCreateArgsSchema: z.ZodType<Prisma.MessageCreateArgs> = z.object({
  select: MessageSelectSchema.optional(),
  include: MessageIncludeSchema.optional(),
  data: z.union([ MessageCreateInputSchema, MessageUncheckedCreateInputSchema ]),
}).strict();

export const MessageUpsertArgsSchema: z.ZodType<Prisma.MessageUpsertArgs> = z.object({
  select: MessageSelectSchema.optional(),
  include: MessageIncludeSchema.optional(),
  where: MessageWhereUniqueInputSchema, 
  create: z.union([ MessageCreateInputSchema, MessageUncheckedCreateInputSchema ]),
  update: z.union([ MessageUpdateInputSchema, MessageUncheckedUpdateInputSchema ]),
}).strict();

export const MessageCreateManyArgsSchema: z.ZodType<Prisma.MessageCreateManyArgs> = z.object({
  data: z.union([ MessageCreateManyInputSchema, MessageCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const MessageCreateManyAndReturnArgsSchema: z.ZodType<Prisma.MessageCreateManyAndReturnArgs> = z.object({
  data: z.union([ MessageCreateManyInputSchema, MessageCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const MessageDeleteArgsSchema: z.ZodType<Prisma.MessageDeleteArgs> = z.object({
  select: MessageSelectSchema.optional(),
  include: MessageIncludeSchema.optional(),
  where: MessageWhereUniqueInputSchema, 
}).strict();

export const MessageUpdateArgsSchema: z.ZodType<Prisma.MessageUpdateArgs> = z.object({
  select: MessageSelectSchema.optional(),
  include: MessageIncludeSchema.optional(),
  data: z.union([ MessageUpdateInputSchema, MessageUncheckedUpdateInputSchema ]),
  where: MessageWhereUniqueInputSchema, 
}).strict();

export const MessageUpdateManyArgsSchema: z.ZodType<Prisma.MessageUpdateManyArgs> = z.object({
  data: z.union([ MessageUpdateManyMutationInputSchema, MessageUncheckedUpdateManyInputSchema ]),
  where: MessageWhereInputSchema.optional(), 
}).strict();

export const MessageDeleteManyArgsSchema: z.ZodType<Prisma.MessageDeleteManyArgs> = z.object({
  where: MessageWhereInputSchema.optional(), 
}).strict();

export const EmailTokenCreateArgsSchema: z.ZodType<Prisma.EmailTokenCreateArgs> = z.object({
  select: EmailTokenSelectSchema.optional(),
  include: EmailTokenIncludeSchema.optional(),
  data: z.union([ EmailTokenCreateInputSchema, EmailTokenUncheckedCreateInputSchema ]),
}).strict();

export const EmailTokenUpsertArgsSchema: z.ZodType<Prisma.EmailTokenUpsertArgs> = z.object({
  select: EmailTokenSelectSchema.optional(),
  include: EmailTokenIncludeSchema.optional(),
  where: EmailTokenWhereUniqueInputSchema, 
  create: z.union([ EmailTokenCreateInputSchema, EmailTokenUncheckedCreateInputSchema ]),
  update: z.union([ EmailTokenUpdateInputSchema, EmailTokenUncheckedUpdateInputSchema ]),
}).strict();

export const EmailTokenCreateManyArgsSchema: z.ZodType<Prisma.EmailTokenCreateManyArgs> = z.object({
  data: z.union([ EmailTokenCreateManyInputSchema, EmailTokenCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const EmailTokenCreateManyAndReturnArgsSchema: z.ZodType<Prisma.EmailTokenCreateManyAndReturnArgs> = z.object({
  data: z.union([ EmailTokenCreateManyInputSchema, EmailTokenCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const EmailTokenDeleteArgsSchema: z.ZodType<Prisma.EmailTokenDeleteArgs> = z.object({
  select: EmailTokenSelectSchema.optional(),
  include: EmailTokenIncludeSchema.optional(),
  where: EmailTokenWhereUniqueInputSchema, 
}).strict();

export const EmailTokenUpdateArgsSchema: z.ZodType<Prisma.EmailTokenUpdateArgs> = z.object({
  select: EmailTokenSelectSchema.optional(),
  include: EmailTokenIncludeSchema.optional(),
  data: z.union([ EmailTokenUpdateInputSchema, EmailTokenUncheckedUpdateInputSchema ]),
  where: EmailTokenWhereUniqueInputSchema, 
}).strict();

export const EmailTokenUpdateManyArgsSchema: z.ZodType<Prisma.EmailTokenUpdateManyArgs> = z.object({
  data: z.union([ EmailTokenUpdateManyMutationInputSchema, EmailTokenUncheckedUpdateManyInputSchema ]),
  where: EmailTokenWhereInputSchema.optional(), 
}).strict();

export const EmailTokenDeleteManyArgsSchema: z.ZodType<Prisma.EmailTokenDeleteManyArgs> = z.object({
  where: EmailTokenWhereInputSchema.optional(), 
}).strict();