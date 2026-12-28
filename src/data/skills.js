import {
  Code2,
  Terminal,
  Palette,
  Mic,
  Video,
  Layout,
  Camera,
  BarChart2,
  TrendingUp,
  Brain,
  PenLine,
  MessageCircle,
} from 'lucide-react';

export const CATEGORIES = [
  'All',
  'Programming',
  'Design',
  'Communication',
  'Data & AI',
  'Media',
  'Marketing',
];

export const skills = [
  {
    id: 1,
    name: 'Web Development',
    description:
      'Build modern, responsive websites using HTML, CSS, JavaScript, and popular frameworks like React and Vue.',
    category: 'Programming',
    icon: Code2,
    level: 'Beginner – Advanced',
    students: 142,
  },
  {
    id: 2,
    name: 'Python Programming',
    description:
      'Learn Python from scratch — scripting, automation, data manipulation, and backend development.',
    category: 'Programming',
    icon: Terminal,
    level: 'Beginner – Intermediate',
    students: 118,
  },
  {
    id: 3,
    name: 'Graphic Design',
    description:
      'Master visual communication using Figma, Adobe Illustrator, and core design principles.',
    category: 'Design',
    icon: Palette,
    level: 'Beginner – Advanced',
    students: 96,
  },
  {
    id: 4,
    name: 'Public Speaking',
    description:
      'Overcome stage fright, structure compelling talks, and deliver presentations with confidence.',
    category: 'Communication',
    icon: Mic,
    level: 'All Levels',
    students: 83,
  },
  {
    id: 5,
    name: 'Video Editing',
    description:
      'Edit cinematic-quality videos using Premiere Pro and DaVinci Resolve — cuts, colour, and motion.',
    category: 'Media',
    icon: Video,
    level: 'Beginner – Intermediate',
    students: 74,
  },
  {
    id: 6,
    name: 'UI/UX Design',
    description:
      'Design user-centered digital products with wireframing, prototyping, and usability testing.',
    category: 'Design',
    icon: Layout,
    level: 'Intermediate',
    students: 109,
  },
  {
    id: 7,
    name: 'Photography',
    description:
      'From composition and lighting to post-processing — capture stunning photos with any camera.',
    category: 'Media',
    icon: Camera,
    level: 'Beginner – Intermediate',
    students: 61,
  },
  {
    id: 8,
    name: 'Data Science',
    description:
      'Analyze, visualize, and interpret data with Python, Pandas, and Matplotlib to extract insights.',
    category: 'Data & AI',
    icon: BarChart2,
    level: 'Intermediate – Advanced',
    students: 127,
  },
  {
    id: 9,
    name: 'Digital Marketing',
    description:
      'Grow brands online through SEO, social media strategy, email campaigns, and paid advertising.',
    category: 'Marketing',
    icon: TrendingUp,
    level: 'Beginner – Intermediate',
    students: 88,
  },
  {
    id: 10,
    name: 'Machine Learning',
    description:
      'Understand supervised and unsupervised learning, build models with scikit-learn and TensorFlow.',
    category: 'Data & AI',
    icon: Brain,
    level: 'Intermediate – Advanced',
    students: 101,
  },
  {
    id: 11,
    name: 'Content Writing',
    description:
      'Craft engaging blogs, articles, and copy that rank on search engines and resonate with readers.',
    category: 'Marketing',
    icon: PenLine,
    level: 'All Levels',
    students: 69,
  },
  {
    id: 12,
    name: 'Communication Skills',
    description:
      'Improve active listening, conflict resolution, and interpersonal skills for work and life.',
    category: 'Communication',
    icon: MessageCircle,
    level: 'All Levels',
    students: 95,
  },
];
