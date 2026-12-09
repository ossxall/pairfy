import { defineStore } from 'pinia'

export type Theme = 'light' | 'dark'
export type FeedTab = 'for-you' | 'following'

export interface FeedComment {
  id: number
  name: string
  handle: string
  avatarInitials: string
  avatarColor: string
  avatarUrl?: string
  time: string
  text: string
}

export interface FeedPost {
  id: number
  name: string
  handle: string
  avatarInitials: string
  avatarColor: string
  avatarUrl?: string
  community: string
  time: string
  text: string
  adaReward: number
  earnedAda: number
  following: boolean
  replies: string
  reposts: number
  likes: number
  liked: boolean
  bookmarked: boolean
  comments: FeedComment[]
  image?: string
  imageAlt?: string
}

const initialPosts: FeedPost[] = [
  {
    id: 1,
    name: 'Lucía Martín',
    handle: '@lucia.martin',
    avatarInitials: 'LM',
    avatarColor: 'bg-neutral-200 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-200',
    avatarUrl: 'https://i.pravatar.cc/96?img=47',
    community: 'design',
    time: '12 min',
    text: 'Good design does not ask for attention: it just makes everything easier. ✨',
    adaReward: 1,
    earnedAda: 1.6,
    following: true,
    replies: '24',
    reposts: 18,
    likes: 246,
    liked: false,
    bookmarked: false,
    comments: [
      {
        id: 101,
        name: 'Diego Salas',
        handle: '@diegosalas',
        avatarInitials: 'DS',
        avatarColor: 'bg-stone-200 text-stone-700 dark:bg-stone-700 dark:text-stone-200',
        avatarUrl: 'https://i.pravatar.cc/96?img=12',
        time: '8 min ago',
        text: 'Totally. When an interface makes sense without explanation, the design is doing its job.',
      },
      {
        id: 102,
        name: 'Marina Costa',
        handle: '@marinacosta',
        avatarInitials: 'MC',
        avatarColor: 'bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200',
        avatarUrl: 'https://i.pravatar.cc/96?img=32',
        time: '5 min ago',
        text: 'And it really shows when there is care behind the small details.',
      },
    ],
  },
  {
    id: 2,
    name: 'Nora Vega',
    handle: '@noravega',
    avatarInitials: 'NV',
    avatarColor: 'bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200',
    avatarUrl: 'https://i.pravatar.cc/96?img=5',
    community: 'wellness',
    time: '38 min',
    text: 'A reminder for today: resting is part of the journey too. 🌿',
    adaReward: 250,
    earnedAda: 1.6,
    following: true,
    replies: '12',
    reposts: 31,
    likes: 582,
    liked: true,
    bookmarked: false,
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Anime illustration',
    comments: [
      {
        id: 201,
        name: 'Clara Núñez',
        handle: '@claranunez',
        avatarInitials: 'CN',
        avatarColor: 'bg-neutral-200 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-200',
        avatarUrl: 'https://i.pravatar.cc/96?img=16',
        time: '24 min ago',
        text: 'I really needed to read this. Thanks for the reminder 🌿',
      },
      {
        id: 202,
        name: 'Pablo Gil',
        handle: '@pablogil',
        avatarInitials: 'PG',
        avatarColor: 'bg-stone-200 text-stone-700 dark:bg-stone-700 dark:text-stone-200',
        avatarUrl: 'https://i.pravatar.cc/96?img=53',
        time: '12 min ago',
        text: 'Resting is moving forward too. Love the photo.',
      },
    ],
  },
  {
    id: 3,
    name: 'Álex Ríos',
    handle: '@alexrios',
    avatarInitials: 'AR',
    avatarColor: 'bg-stone-200 text-stone-700 dark:bg-stone-700 dark:text-stone-200',
    avatarUrl: 'https://i.pravatar.cc/96?img=68',
    community: 'technology',
    time: '1 h',
    text: 'After many afternoons of work, I finally published my portfolio. I learned so much in the process. 🚀\n\nWhat personal project are you working on?',
    adaReward: 1000,
    earnedAda: 1.6,
    following: false,
    replies: '8',
    reposts: 6,
    likes: 93,
    liked: false,
    bookmarked: false,
    comments: [
      {
        id: 301,
        name: 'Sofía León',
        handle: '@sofialeon',
        avatarInitials: 'SL',
        avatarColor: 'bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200',
        avatarUrl: 'https://i.pravatar.cc/96?img=49',
        time: '42 min ago',
        text: 'Congrats! What tech stack did you use to build it?',
      },
      {
        id: 302,
        name: 'Mateo Ruiz',
        handle: '@mateoruiz',
        avatarInitials: 'MR',
        avatarColor: 'bg-neutral-200 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-200',
        avatarUrl: 'https://i.pravatar.cc/96?img=13',
        time: '18 min ago',
        text: 'I\'m working on an app to organize my reading list. Shipping something of your own always teaches you a lot.',
      },
    ],
  },
  {
    id: 4,
    name: 'Camila Torres',
    handle: '@camilatorres',
    avatarInitials: 'CT',
    avatarColor: 'bg-rose-200 text-rose-800 dark:bg-rose-900 dark:text-rose-200',
    avatarUrl: 'https://i.pravatar.cc/96?img=44',
    community: 'photography',
    time: '2 h',
    text: 'Took the long way home today and found this little corner of the city. Sometimes the best plans are the ones you never made. 📷',
    adaReward: 75,
    earnedAda: 1.6,
    following: true,
    replies: '16',
    reposts: 9,
    likes: 184,
    liked: false,
    bookmarked: false,
    image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Warm evening light over a quiet city street',
    comments: [],
  },
  {
    id: 5,
    name: 'Ethan Brooks',
    handle: '@ethanbuilds',
    avatarInitials: 'EB',
    avatarColor: 'bg-sky-200 text-sky-800 dark:bg-sky-900 dark:text-sky-200',
    avatarUrl: 'https://i.pravatar.cc/96?img=60',
    community: 'technology',
    time: '3 h',
    text: 'Shipped the first version of my open-source habit tracker this morning. It is small, a little rough around the edges, and already teaching me a lot. What are you building this week?',
    adaReward: 120,
    earnedAda: 1.6,
    following: false,
    replies: '31',
    reposts: 22,
    likes: 307,
    liked: false,
    bookmarked: true,
    comments: [],
  },
  {
    id: 6,
    name: 'Aisha Khan',
    handle: '@aishakhan',
    avatarInitials: 'AK',
    avatarColor: 'bg-amber-200 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
    avatarUrl: 'https://i.pravatar.cc/96?img=25',
    community: 'books',
    time: '5 h',
    text: 'Finished a book that made me want to slow down and notice more. I am starting a tiny neighborhood book club next month—reply if you would like to join us. 📚',
    adaReward: 40,
    earnedAda: 1.6,
    following: true,
    replies: '7',
    reposts: 4,
    likes: 96,
    liked: true,
    bookmarked: false,
    comments: [],
  },
  {
    id: 7,
    name: 'Oliver Chen',
    handle: '@oliverchen',
    avatarInitials: 'OC',
    avatarColor: 'bg-emerald-200 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200',
    avatarUrl: 'https://i.pravatar.cc/96?img=12',
    community: 'community',
    time: '7 h',
    text: 'Our community garden had its biggest harvest yet. Huge thanks to everyone who showed up, shared tools, and got their hands dirty. 🌱',
    adaReward: 90,
    earnedAda: 1.6,
    following: true,
    replies: '19',
    reposts: 13,
    likes: 221,
    liked: false,
    bookmarked: false,
    comments: [],
  },
]

export const useFeedStore = defineStore('feed', {
  state: () => ({
    theme: (typeof window !== 'undefined' && window.localStorage.getItem('pairfy-theme') === 'light' ? 'light' : 'dark') as Theme,
    activeTab: 'for-you' as FeedTab,
    draft: '',
    toast: '',
    posts: initialPosts,
  }),
  actions: {
    applyTheme() {
      document.documentElement.classList.toggle('dark', this.theme === 'dark')
      document.documentElement.style.colorScheme = this.theme
    },
    setTheme(theme: Theme) {
      this.theme = theme
      window.localStorage.setItem('pairfy-theme', theme)
      this.applyTheme()
    },
    createPost() {
      const text = this.draft.trim()
      if (!text) return
      this.posts.unshift({
        id: Date.now(),
        name: 'My demo profile',
        handle: '@my_demo_profile',
        avatarInitials: 'MD',
        avatarColor: 'bg-neutral-200 text-neutral-800 dark:bg-neutral-700 dark:text-neutral-100',
        avatarUrl: 'https://i.pravatar.cc/96?img=33',
        community: 'general',
        time: 'now',
        text,
        adaReward: 50,
        earnedAda: 1.6,
        following: true,
        replies: '0',
        reposts: 0,
        likes: 0,
        liked: false,
        bookmarked: false,
        comments: [],
      })
      this.draft = ''
      this.showToast('Your post has been published!')
    },
    toggleLike(id: number) {
      const post = this.posts.find((item) => item.id === id)
      if (!post) return
      post.liked = !post.liked
      post.likes += post.liked ? 1 : -1
    },
    toggleRepost(id: number) {
      const post = this.posts.find((item) => item.id === id)
      if (!post) return
      post.reposts += 1
      this.showToast('Post shared')
    },
    toggleBookmark(id: number) {
      const post = this.posts.find((item) => item.id === id)
      if (!post) return
      post.bookmarked = !post.bookmarked
      this.showToast(post.bookmarked ? 'Added to Saved' : 'Removed from Saved')
    },
    showToast(message: string) {
      this.toast = message
      window.setTimeout(() => {
        if (this.toast === message) this.toast = ''
      }, 2400)
    },
  },
})
