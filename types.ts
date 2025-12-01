
export enum AccountType {
  Guru = 'GURU',
  Shishya = 'SHISHYA',
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  accountType: AccountType;
  profilePicture: string;
  bio: string;
  skills?: string[];
  following: string[]; // Array of user IDs
}

export enum PostType {
  Blog = 'BLOG',
  Image = 'IMAGE',
  Video = 'VIDEO',
}

export interface Comment {
  id: string;
  authorId: string;
  text: string;
  timestamp: string;
}

export interface Post {
  id: string;
  authorId: string;
  type: PostType;
  title?: string;
  content: string; // URL for image/video, text for blog
  likes: string[]; // Array of user IDs
  comments: Comment[];
  timestamp: string;
}
