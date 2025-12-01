
import { User, Post, AccountType, PostType } from '../types';

export const MOCK_USERS: User[] = [
  {
    id: 'guru1',
    firstName: 'Rajesh',
    lastName: 'Kumar',
    email: 'rajesh@example.com',
    username: 'RajeshK',
    accountType: AccountType.Guru,
    profilePicture: 'https://i.pravatar.cc/150?u=guru1',
    bio: 'Retired engineer with 40 years of experience in building bridges and mentoring young minds.',
    skills: ['Engineering', 'Project Management', 'Personal Finance'],
    following: [],
  },
  {
    id: 'shishya1',
    firstName: 'Priya',
    lastName: 'Sharma',
    email: 'priya@example.com',
    username: 'PriyaS',
    accountType: AccountType.Shishya,
    profilePicture: 'https://i.pravatar.cc/150?u=shishya1',
    bio: 'Aspiring software developer looking for career guidance.',
    following: ['guru1', 'guru2'],
  },
  {
    id: 'guru2',
    firstName: 'Sunita',
    lastName: 'Verma',
    email: 'sunita@example.com',
    username: 'SunitaV',
    accountType: AccountType.Guru,
    profilePicture: 'https://i.pravatar.cc/150?u=guru2',
    bio: 'Former banker and investment advisor. Passionate about teaching financial literacy.',
    skills: ['Banking', 'Investment', 'Gardening'],
    following: [],
  },
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'post1',
    authorId: 'guru1',
    type: PostType.Blog,
    title: '5 Lessons from My Engineering Career',
    content: 'The journey of an engineer is filled with challenges and triumphs. Here are five key lessons I learned over 40 years: 1. Never stop learning. Technology evolves, and so must you... 2. Communication is as important as calculation... 3. Mentorship matters... 4. Embrace failure as a learning opportunity... 5. Find work-life balance.',
    likes: ['shishya1'],
    comments: [],
    timestamp: '2024-07-29T10:00:00Z',
  },
  {
    id: 'post2',
    authorId: 'guru2',
    type: PostType.Image,
    content: 'https://picsum.photos/seed/post2/600/400',
    likes: [],
    comments: [],
    timestamp: '2024-07-28T15:30:00Z',
  },
  {
    id: 'post3',
    authorId: 'guru2',
    type: PostType.Blog,
    title: 'The Magic of Compounding',
    content: 'Albert Einstein once called compound interest the eighth wonder of the world. He who understands it, earns it... he who doesn\'t, pays it. Let\'s break down how you can make your money work for you, even with small investments.',
    likes: ['shishya1', 'guru1'],
    comments: [],
    timestamp: '2024-07-28T12:00:00Z',
  },
];

export const fetchPosts = async (): Promise<Post[]> => {
  return new Promise(resolve => setTimeout(() => resolve([...MOCK_POSTS]), 500));
};

export const fetchUser = async (userId: string): Promise<User | undefined> => {
  return new Promise(resolve => setTimeout(() => resolve(MOCK_USERS.find(u => u.id === userId)), 300));
};

export const searchUsers = async (query: string): Promise<User[]> => {
    return new Promise(resolve => setTimeout(() => {
        if (!query) return resolve([]);
        const lowerCaseQuery = query.toLowerCase();
        const results = MOCK_USERS.filter(u => 
            u.firstName.toLowerCase().includes(lowerCaseQuery) ||
            u.lastName.toLowerCase().includes(lowerCaseQuery) ||
            u.username.toLowerCase().includes(lowerCaseQuery) ||
            (u.skills && u.skills.some(skill => skill.toLowerCase().includes(lowerCaseQuery)))
        );
        resolve(results);
    }, 400));
}
