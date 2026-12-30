export interface PostsResponseI {
  success: boolean;
  message: string;
  data: {
    posts: PostI[];
  };
  meta: {
    pagination: PaginationI;
  };
}

export interface PostI {
  _id: string;
  id: string;
  body?: string;
  image?: string;
  privacy: string;
  user: PostUserI;
  sharedPost: PostI | null;
  likes: LikeI[];
  createdAt: string;
  commentsCount: number;
  topComment: CommentI | null;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  bookmarked: boolean;
}

export interface PostUserI {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

export interface CommentI {
  _id: string;
  content: string;
  commentCreator: PostUserI;
  post: string;
  parentComment: string | null;
  likes: LikeI[];
  createdAt: string;
}

export interface LikeI {
  // Add properties if the API returns like objects.
}

export interface PaginationI {
  currentPage: number;
  numberOfPages: number;
  limit: number;
  nextPage: number;
  total: number;
}

export const privacyLabels: Record<string, string> = { public: "Public", following: "Followers", only_me: "Only me" }
