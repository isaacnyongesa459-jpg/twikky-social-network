import { useEffect, useMemo, useRef, useState } from 'react'
import { Camera as CapacitorCamera, CameraResultType, CameraSource } from '@capacitor/camera'
import {
  Activity, BadgeCheck, Bell, Bookmark, BriefcaseBusiness, CalendarDays, Camera as CameraIcon, Check, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, Clapperboard, Ellipsis, Eye, EyeOff, Flame, Gamepad2, Gift, Globe2, Heart, Home, ImagePlus,
  Clock3, Inbox, LayoutGrid, LogOut, Menu, MessageCircle, MoreHorizontal, Pencil, Play, Plus, Search,
  Send, Settings, Share2, ShieldCheck, ShoppingBag, SlidersHorizontal, Sparkles, Trophy, UserPlus, Users, Video, X, Zap
} from 'lucide-react'

const avatarPalette = ['sunset', 'mint', 'violet', 'ocean', 'rose', 'amber']
const appBase = import.meta.env.BASE_URL.replace(/\/$/, '')
const asset = (path) => `${appBase}${path}`

const seedStories = [
  { name: 'Your Story', initials: 'IK', tone: 'gold', own: true, badge: 1, kind: 'text', theme: 'story-blue', caption: 'Overheard: If you are reporting to work today, share the name of the course that you pursued so that people can avoid.' },
  { name: 'Lloice Nyukuri', initials: 'LN', tone: 'rose', badge: 1, kind: 'image', image: asset('/assets/couple.jpg'), theme: 'story-rose', caption: 'A beautiful day with my favorite person.' },
  { name: 'Nya B', initials: 'NB', tone: 'rose', badge: 2, kind: 'image', image: asset('/assets/friends.jpg'), theme: 'story-pink', caption: 'Pink mood, bright day.' },
  { name: 'Kevin Mwangi', initials: 'KM', tone: 'ocean', badge: 1, kind: 'text', theme: 'story-charcoal', caption: 'Code compiled on the first try today. Should I buy a lottery ticket?' },
  { name: 'Amina Hassan', initials: 'AH', tone: 'amber', badge: 3, kind: 'image', image: asset('/assets/couple.jpg'), theme: 'story-sunset', caption: 'Evening breeze by the beach.' },
  { name: 'Brian Ochieng', initials: 'BO', tone: 'mint', badge: 1, kind: 'text', theme: 'story-green', caption: "Weekend football predictions are officially open. Who's taking the win?" },
  { name: 'Faith Wanjiru', initials: 'FW', tone: 'amber', badge: 2, kind: 'image', image: asset('/assets/friends.jpg'), theme: 'story-coffee', caption: 'Late night revision mode activated.' },
  { name: 'David Kamau', initials: 'DK', tone: 'violet', badge: 1, kind: 'text', theme: 'story-purple', caption: 'Just deployed my new web app live. Feedback welcome!' },
  { name: 'Mercy Chepkorir', initials: 'MC', tone: 'mint', badge: 4, kind: 'image', image: asset('/assets/friends.jpg'), theme: 'story-flower', caption: 'Choosing color and sunshine today.' },
  { name: 'Samuel Kiprop', initials: 'SK', tone: 'ocean', badge: 1, kind: 'text', theme: 'story-charcoal', caption: 'Silence is sometimes the loudest answer you can give.' },
  { name: 'Joy Mutua', initials: 'JM', tone: 'violet', badge: 2, kind: 'image', image: asset('/assets/couple.jpg'), theme: 'story-city', caption: 'The lights are always better after sunset.' },
  { name: 'Dennis Otieno', initials: 'DO', tone: 'mint', badge: 1, kind: 'text', theme: 'story-teal', caption: 'Looking for a clean UI designer for a quick project. DM me!' },
  { name: 'Sharon Njeri', initials: 'SN', tone: 'gold', badge: 3, kind: 'image', image: asset('/assets/friends.jpg'), theme: 'story-yellow', caption: 'Bright ideas, brighter day.' },
  { name: 'Collins Barasa', initials: 'CB', tone: 'amber', badge: 1, kind: 'text', theme: 'story-orange', caption: 'Good music + quiet room = best therapy.' },
  { name: 'Esther Akinyi', initials: 'EA', tone: 'mint', badge: 2, kind: 'image', image: asset('/assets/couple.jpg'), theme: 'story-hills', caption: 'Morning walks make room for better thoughts.' }
]

const seedPosts = [
  {
    id: 'p1', seeded: true, type: 'image', author: 'Lerato Mbeki', handle: '@leratom', initials: 'LM', tone: 'rose', time: '18 min', verified: true,
    caption: 'There is something about a slow Saturday that makes every little detail feel brighter. At 19, Mark Zuckerberg was building a website in his college dorm room. Four years later, he was a billionaire. This is your reminder that small beginnings still count.',
    image: asset('/assets/friends.jpg'), reactions: 248, comments: 31, shares: 12, reaction: null,
    commentsList: [{ id: 'c1', name: 'Nia W.', initials: 'NW', text: 'This is such a mood.' }]
  },
  {
    id: 'p2', seeded: true, type: 'text', author: 'David Kimani', handle: '@davidk', initials: 'DK', tone: 'ocean', time: '1 hr',
    caption: 'Tiny reminder: your next chapter does not need to look like anyone else’s.',
    reactions: 94, comments: 18, shares: 8, reaction: null,
    commentsList: [{ id: 'c2', name: 'Amina O.', initials: 'AO', text: 'Keeping this one.' }]
  },
  {
    id: 'p3', seeded: true, type: 'image', author: 'Nia Williams', handle: '@niaw', initials: 'NW', tone: 'mint', time: '3 hrs',
    caption: 'Found a pocket of calm between meetings. Sending some your way.',
    image: asset('/assets/couple.jpg'), reactions: 412, comments: 46, shares: 21, reaction: 'love',
    commentsList: [{ id: 'c3', name: 'Chidi O.', initials: 'CO', text: 'The light is perfect.' }]
  },
  { id: 'p4', seeded: true, type: 'text', author: 'Maya Nwosu', handle: '@mayamakes', initials: 'MN', tone: 'amber', time: '4 hrs', caption: 'What is one small habit that made your week easier?', reactions: 137, comments: 29, shares: 14, reaction: null, commentsList: [{ id: 'c4', name: 'Tobi A.', initials: 'TO', text: 'Putting my phone away during breakfast.' }] },
  { id: 'p5', seeded: true, type: 'collage', author: 'Tobi Adeyemi', handle: '@tobiade', initials: 'TO', tone: 'sunset', time: '5 hrs', caption: 'A table full of good ideas and even better company. Two moments from a weekend of building, sharing and making space for new people.', images: [asset('/assets/couple.jpg'), asset('/assets/friends.jpg')], reactions: 321, comments: 38, shares: 19, reaction: null, commentsList: [] },
  { id: 'p6', seeded: true, type: 'text', author: 'Seyi Bello', handle: '@seyib', initials: 'SB', tone: 'violet', time: '6 hrs', caption: 'The best product feedback usually starts with a quiet question: what felt hard?', reactions: 88, comments: 16, shares: 7, reaction: null, commentsList: [] },
  { id: 'p7', seeded: true, type: 'video', author: 'Chidi Okoro', handle: '@chidi', initials: 'CO', tone: 'violet', time: '8 hrs', caption: 'Three seconds of Lagos rain, and suddenly the whole day slows down.', video: asset('/assets/friends.jpg'), reactions: 506, comments: 64, shares: 33, reaction: null, commentsList: [] },
  { id: 'p8', seeded: true, type: 'text', author: 'Amara Eze', handle: '@amaraeze', initials: 'AE', tone: 'mint', time: 'Yesterday', caption: 'You are allowed to build a life that looks peaceful from the inside, not just impressive from the outside.', reactions: 672, comments: 73, shares: 41, reaction: 'love', commentsList: [] },
  { id: 'p9', seeded: true, type: 'image', author: 'Lagos Creatives', handle: '@lagoscreatives', initials: 'LC', tone: 'gold', time: 'Yesterday', caption: 'Community prompt: show us the corner where your best work happens.', image: asset('/assets/friends.jpg'), reactions: 219, comments: 42, shares: 27, reaction: null, commentsList: [] },
  { id: 'p10', seeded: true, type: 'text', author: 'Sunday Run Club', handle: '@sundayrunclub', initials: 'SR', tone: 'ocean', time: 'Yesterday', caption: 'Five kilometres, one new friend, zero pressure. Meet us by the park gate next Sunday.', reactions: 183, comments: 24, shares: 18, reaction: null, commentsList: [] },
  { id: 'p11', seeded: true, type: 'video', author: 'Twikky Studio', handle: '@twikkystudio', initials: 'TS', tone: 'gold', time: '2 days', caption: 'A tiny look at how we turn a rough idea into a clear story.', video: asset('/assets/couple.jpg'), reactions: 391, comments: 35, shares: 22, reaction: null, commentsList: [] },
  { id: 'p12', seeded: true, type: 'text', author: 'Kemi Ajayi', handle: '@kemiwrites', initials: 'KA', tone: 'rose', time: '2 days', caption: 'If you could learn one skill instantly, what would it be?', reactions: 74, comments: 51, shares: 9, reaction: null, commentsList: [] }
]

const seedFriends = [
  { id: 'f1', name: 'Lerato Mbeki', handle: '@leratom', initials: 'LM', tone: 'rose', mutual: '12 mutual friends', connected: true, status: 'Online' },
  { id: 'f2', name: 'Nia Williams', handle: '@niaw', initials: 'NW', tone: 'mint', mutual: '8 mutual friends', connected: false, status: '2h ago' },
  { id: 'f3', name: 'Chidi Okoro', handle: '@chidi', initials: 'CO', tone: 'violet', mutual: '5 mutual friends', connected: false, status: 'Online' },
  { id: 'f4', name: 'David Kimani', handle: '@davidk', initials: 'DK', tone: 'ocean', mutual: '3 mutual friends', connected: true, status: 'Active yesterday' },
  { id: 'f5', name: 'Maya Nwosu', handle: '@mayamakes', initials: 'MN', tone: 'amber', mutual: '7 mutual friends', connected: false, status: 'Online' },
  { id: 'f6', name: 'Tobi Adeyemi', handle: '@tobiade', initials: 'TO', tone: 'sunset', mutual: '4 mutual friends', connected: false, status: '5m ago' },
  { id: 'f7', name: 'Seyi Bello', handle: '@seyib', initials: 'SB', tone: 'violet', mutual: '2 mutual friends', connected: true, status: '1h ago' },
  { id: 'f8', name: 'Amara Eze', handle: '@amaraeze', initials: 'AE', tone: 'mint', mutual: '9 mutual friends', connected: false, status: 'Online' },
  { id: 'f9', name: 'Kemi Ajayi', handle: '@kemiwrites', initials: 'KA', tone: 'rose', mutual: '6 mutual friends', connected: false, status: 'Yesterday' },
  { id: 'f10', name: 'Noah Mensah', handle: '@noahm', initials: 'NM', tone: 'ocean', mutual: '3 mutual friends', connected: false, status: 'Online' }
]

const seedThreads = [
  { name: 'Lerato Mbeki', initials: 'LM', tone: 'rose', preview: 'That sounds perfect.', time: '2m', unread: 0, online: true, status: 'Active now', messages: [{ from: 'them', text: 'Hey! Are we still on for Saturday?', time: '10:42' }, { from: 'me', text: 'Absolutely. I found a quiet spot near the park.', time: '10:44', state: 'Read' }, { from: 'them', text: 'That sounds perfect. I will bring the board game.', time: '10:45' }] },
  { name: 'David Kimani', initials: 'DK', tone: 'ocean', preview: 'Sending you that link now.', time: '1h', unread: 2, online: true, status: 'Active now', messages: [{ from: 'them', text: 'Have you tried the new offline-first toolkit?', time: '09:38' }, { from: 'me', text: 'Not yet. Is it stable on Android?', time: '09:41', state: 'Delivered' }, { from: 'them', text: 'Sending you that link now. The caching guide is excellent.', time: '09:43' }] },
  { name: 'Nia Williams', initials: 'NW', tone: 'mint', preview: 'The photos came out so well!', time: '3h', unread: 1, online: false, status: 'Active 2h ago', messages: [{ from: 'me', text: 'The gallery looked beautiful yesterday.', time: '08:12', state: 'Read' }, { from: 'them', text: 'The photos came out so well! I will send the album tonight.', time: '08:19' }] },
  { name: 'Chidi Okoro', initials: 'CO', tone: 'violet', preview: 'Food & Stories is live.', time: '5h', unread: 0, online: true, status: 'Active now', messages: [{ from: 'them', text: 'Food & Stories is live. Can you share the first prompt?', time: '06:20' }, { from: 'me', text: 'Yes — “the meal that feels like home”.', time: '06:28', state: 'Read' }] },
  { name: 'Maya Nwosu', initials: 'MN', tone: 'amber', preview: 'Are you joining the run?', time: 'Yesterday', unread: 3, online: false, status: 'Active yesterday', messages: [{ from: 'them', text: 'Are you joining the run on Sunday?', time: 'Yesterday' }, { from: 'them', text: 'We are meeting by the park gate at 7.', time: 'Yesterday' }] },
  { name: 'Tobi Adeyemi', initials: 'TO', tone: 'sunset', preview: 'That sunset is unreal.', time: 'Yesterday', unread: 0, online: false, status: 'Active yesterday', messages: [{ from: 'me', text: 'Sharing the shot from the rooftop.', time: 'Yesterday', state: 'Read' }, { from: 'them', text: 'That sunset is unreal. Frame it for the community page.', time: 'Yesterday' }] },
  { name: 'Twikky Builders', initials: 'TB', tone: 'gold', preview: 'Seyi: We should test the new flow.', time: 'Tue', unread: 5, online: true, status: '4 people active', group: true, messages: [{ from: 'them', text: 'Maya: The onboarding copy is ready.', time: 'Tue' }, { from: 'them', text: 'Seyi: We should test the new flow on smaller screens.', time: 'Tue' }, { from: 'me', text: 'I will check the Android shell tonight.', time: 'Tue', state: 'Delivered' }] },
  { name: 'Amara Eze', initials: 'AE', tone: 'mint', preview: 'You can do this.', time: 'Mon', unread: 0, online: false, status: 'Active Monday', messages: [{ from: 'them', text: 'How is the new routine going?', time: 'Mon' }, { from: 'me', text: 'A little messy, but I am keeping at it.', time: 'Mon', state: 'Read' }, { from: 'them', text: 'You can do this. Tiny steps count.', time: 'Mon' }] },
  { name: 'Kemi Ajayi', initials: 'KA', tone: 'rose', preview: 'Replying to your question…', time: 'Sun', unread: 1, online: true, status: 'Active now', messages: [{ from: 'them', text: 'Replying to your question: I would learn illustration.', time: 'Sun' }, { from: 'me', text: 'That would make your writing even more vivid.', time: 'Sun', state: 'Delivered' }] },
  { name: 'Noah Mensah', initials: 'NM', tone: 'ocean', preview: 'Welcome to Lagos Creatives!', time: 'Sat', unread: 0, online: false, status: 'Active Saturday', messages: [{ from: 'them', text: 'Welcome to Lagos Creatives! We are glad you found us.', time: 'Sat' }, { from: 'me', text: 'Happy to be here. Looking forward to the next meetup.', time: 'Sat', state: 'Read' }] },
  { name: 'Zuri Kamau', initials: 'ZK', tone: 'violet', preview: 'You: I will send the deck tonight.', time: 'Fri', unread: 0, online: true, status: 'Active now', messages: [{ from: 'them', text: 'The community pitch is nearly ready.', time: 'Fri' }, { from: 'me', text: 'I will send the deck tonight.', time: 'Fri', state: 'Read' }] },
  { name: 'Ethan Okafor', initials: 'EO', tone: 'amber', preview: 'Reacted ❤️ to your photo', time: 'Thu', unread: 1, online: false, status: 'Active Thursday', messages: [{ from: 'them', text: 'That photo from the coast is brilliant.', time: 'Thu' }, { from: 'them', text: 'Reacted ❤️ to your photo', time: 'Thu' }] },
  { name: 'Priya Shah', initials: 'PS', tone: 'rose', preview: 'The playlist is ready 🎧', time: 'Wed', unread: 0, online: true, status: 'Active now', messages: [{ from: 'me', text: 'Do you have something calm for the work session?', time: 'Wed', state: 'Delivered' }, { from: 'them', text: 'The playlist is ready. Starting with the softer tracks.', time: 'Wed' }] },
  { name: 'Jon Bell', initials: 'JB', tone: 'mint', preview: 'Can we review the wireframes?', time: 'Wed', unread: 4, online: false, status: 'Active Wednesday', messages: [{ from: 'them', text: 'Can we review the wireframes before lunch?', time: 'Wed' }, { from: 'them', text: 'I added the smaller-screen states too.', time: 'Wed' }] },
  { name: 'Aisha Bello', initials: 'AB', tone: 'gold', preview: 'You: Congratulations on the new role!', time: 'Tue', unread: 0, online: true, status: 'Active now', messages: [{ from: 'me', text: 'Congratulations on the new role!', time: 'Tue', state: 'Read' }, { from: 'them', text: 'Thank you! It feels good to start something new.', time: 'Tue' }] },
  { name: 'Marcus Reed', initials: 'MR', tone: 'ocean', preview: 'The match starts at 6.', time: 'Tue', unread: 2, online: false, status: 'Active Tuesday', messages: [{ from: 'them', text: 'The match starts at 6. Still joining us?', time: 'Tue' }, { from: 'them', text: 'I saved you a seat near the back.', time: 'Tue' }] },
  { name: 'Lina Otieno', initials: 'LO', tone: 'sunset', preview: 'That idea has real potential.', time: 'Mon', unread: 0, online: true, status: 'Active now', messages: [{ from: 'them', text: 'I was thinking about the local stories series.', time: 'Mon' }, { from: 'me', text: 'That idea has real potential.', time: 'Mon', state: 'Delivered' }] },
  { name: 'Samira Cole', initials: 'SC', tone: 'rose', preview: 'Sending a voice note…', time: 'Mon', unread: 1, online: false, status: 'Active Monday', messages: [{ from: 'them', text: 'I have a quick update from the organisers.', time: 'Mon' }, { from: 'them', text: 'Sending a voice note…', time: 'Mon' }] },
  { name: 'Owen Kariuki', initials: 'OK', tone: 'mint', preview: 'You: See you at the meetup.', time: 'Sun', unread: 0, online: false, status: 'Active Sunday', messages: [{ from: 'them', text: 'The next builders meetup is confirmed.', time: 'Sun' }, { from: 'me', text: 'See you at the meetup.', time: 'Sun', state: 'Read' }] }
]

const seedAlerts = [
  { icon: Heart, tone: 'rose', title: 'Nia Williams reacted Love to your post', time: '12 min ago', unread: true },
  { icon: UserPlus, tone: 'gold', title: 'Chidi Okoro sent you a friend request', time: '1 hr ago', unread: true },
  { icon: MessageCircle, tone: 'mint', title: 'Lerato mentioned you in a comment', time: '3 hrs ago', unread: true },
  { icon: Gift, tone: 'violet', title: 'Your referral circle is growing', time: 'Yesterday', unread: false },
  { icon: Heart, tone: 'rose', title: 'David Kimani liked your technology post', time: 'Yesterday', unread: false },
  { icon: MessageCircle, tone: 'gold', title: 'Maya replied to your question about Sunday runs', time: 'Yesterday', unread: false },
  { icon: Users, tone: 'mint', title: 'Twikky Builders has 5 new posts', time: '2 days ago', unread: false },
  { icon: Activity, tone: 'violet', title: 'Lagos Creatives published a new prompt', time: '2 days ago', unread: false },
  { icon: UserPlus, tone: 'gold', title: 'Amara Eze started following your profile', time: '3 days ago', unread: false },
  { icon: Sparkles, tone: 'rose', title: 'Your post is trending in Food & Stories', time: '3 days ago', unread: false }
]

const seedReels = [
  { id: 'r1', seeded: true, author: 'Chidi Okoro', handle: '@chidi', initials: 'CO', tone: 'violet', caption: 'Rain on Lagos streets makes every commute cinematic. #lagos #slowmoments', image: asset('/assets/friends.jpg'), reactions: 1840, comments: 96, shares: 44, audio: 'Original audio · Chidi O.' },
  { id: 'r2', seeded: true, author: 'Maya Nwosu', handle: '@mayamakes', initials: 'MN', tone: 'amber', caption: 'A five-minute desk reset before the next big idea. #workspace #creatorlife', image: asset('/assets/couple.jpg'), reactions: 928, comments: 58, shares: 19, audio: 'Golden Hour · edit' },
  { id: 'r3', seeded: true, author: 'David Kimani', handle: '@davidk', initials: 'DK', tone: 'ocean', caption: 'Three tiny browser tricks I use every week. #tech #buildinpublic', image: asset('/assets/friends.jpg'), reactions: 2310, comments: 121, shares: 88, audio: 'Original audio · David K.' },
  { id: 'r4', seeded: true, author: 'Lerato Mbeki', handle: '@leratom', initials: 'LM', tone: 'rose', caption: 'When the group chat says “one quick coffee”. #friends #weekend', image: asset('/assets/couple.jpg'), reactions: 1440, comments: 73, shares: 31, audio: 'Sunday Feeling · remix' },
  { id: 'r5', seeded: true, author: 'Amara Eze', handle: '@amaraeze', initials: 'AE', tone: 'mint', caption: 'A reminder for the days that feel slower than planned. #mindset #softlife', image: asset('/assets/friends.jpg'), reactions: 3180, comments: 203, shares: 149, audio: 'Breathe In · Amara E.' },
  { id: 'r6', seeded: true, author: 'Tobi Adeyemi', handle: '@tobiade', initials: 'TO', tone: 'sunset', caption: 'The easiest jollof rice upgrade is patience. #food #homecooking', image: asset('/assets/couple.jpg'), reactions: 870, comments: 47, shares: 22, audio: 'Kitchen table sounds' },
  { id: 'r7', seeded: true, author: 'Seyi Bello', handle: '@seyib', initials: 'SB', tone: 'violet', caption: 'The funniest part of starting a side project is naming it. #comedy #builders', image: asset('/assets/friends.jpg'), reactions: 1190, comments: 64, shares: 27, audio: 'Original audio · Seyi B.' },
  { id: 'r8', seeded: true, author: 'Kemi Ajayi', handle: '@kemiwrites', initials: 'KA', tone: 'rose', caption: 'One sentence journaling for a noisy day. #writing #reflection', image: asset('/assets/couple.jpg'), reactions: 760, comments: 35, shares: 18, audio: 'Quiet Pages · instrumental' },
  { id: 'r9', seeded: true, author: 'Twikky Studio', handle: '@twikkystudio', initials: 'TS', tone: 'gold', caption: 'From rough note to finished post in four calm steps. #design #twikky', image: asset('/assets/friends.jpg'), reactions: 2060, comments: 112, shares: 71, audio: 'Studio loop · Twikky' },
  { id: 'r10', seeded: true, author: 'Noah Mensah', handle: '@noahm', initials: 'NM', tone: 'ocean', caption: 'Meet the people behind Lagos Creatives. #community #meetup', image: asset('/assets/couple.jpg'), reactions: 640, comments: 29, shares: 16, audio: 'City Walk · original' }
]

const menuGroups = [
  {
    label: 'Workspace', items: [
      ['profile', 'Profile', UserPlus, 'Your identity and posts'], ['friends', 'Friends', Users, 'Connections and requests'], ['messages', 'Messages', MessageCircle, 'Private conversations'], ['reels', 'Reels', Clapperboard, 'Short videos and audio']
    ]
  },
  {
    label: 'Discover', items: [
      ['groups', 'Groups', Users, 'Shared interests'], ['pages', 'Pages', LayoutGrid, 'Creators and communities'], ['events', 'Events', Activity, 'Plans around your circle'], ['saved', 'Saved', Bookmark, 'Keep the good stuff'], ['alerts', 'Birthdays & alerts', Bell, 'Activity and reminders']
    ]
  },
  {
    label: 'Tools', items: [
      ['professional', 'Professional mode', BriefcaseBusiness, 'Understand your audience'], ['settings', 'Settings', Settings, 'Privacy and preferences']
    ]
  }
]

const reactions = [
  { id: 'like', label: 'Like', icon: Heart, tone: 'gold' },
  { id: 'love', label: 'Love', icon: Heart, tone: 'rose' },
  { id: 'fire', label: 'Fire', icon: Flame, tone: 'orange' },
  { id: 'spark', label: 'Spark', icon: Sparkles, tone: 'violet' },
  { id: 'trophy', label: 'Trophy', icon: Trophy, tone: 'gold' }
]

function usePersistentState(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) : fallback
    } catch {
      return fallback
    }
  })

  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* local preview still works */ }
  }, [key, value])

  return [value, setValue]
}

function useSessionState(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      const stored = sessionStorage.getItem(key)
      return stored ? JSON.parse(stored) : fallback
    } catch {
      return fallback
    }
  })

  useEffect(() => {
    try {
      if (value === null || value === undefined) sessionStorage.removeItem(key)
      else sessionStorage.setItem(key, JSON.stringify(value))
    } catch { /* temporary access still works for the current tab */ }
  }, [key, value])

  return [value, setValue]
}

function routeForView(view) {
  return `${appBase}/${view === 'home' ? 'home' : view}`
}

function readView() {
  const fallbackRoute = new URLSearchParams(window.location.search).get('twikky_route')
  const pathname = (fallbackRoute || window.location.pathname).split(/[?#]/)[0]
  const value = pathname.startsWith(`${appBase}/`) ? pathname.slice(appBase.length).replace(/^\//, '') : pathname.replace(/^\//, '')
  return ['home', 'friends', 'messages', 'alerts', 'reels', 'search', 'profile', 'groups', 'pages', 'events', 'saved', 'settings', 'professional'].includes(value) ? value : 'home'
}

export default function App() {
  const [session, setSession] = useSessionState('twikky-session', null)
  const [view, setView] = useState(readView)
  const [authMode, setAuthMode] = useState('welcome')
  const [posts, setPosts] = usePersistentState('twikky-posts', seedPosts)
  const [friends, setFriends] = usePersistentState('twikky-friends', seedFriends)
  const [profile, setProfile] = usePersistentState('twikky-profile', { name: 'Isaac Nyongesa M Kibet', handle: '@isaacnyongesa', bio: 'Teacher | JavaScript & Nodejs Programmer | contact me: isaac@twikky.social', location: 'Nyangwa girls · AIC Kintuimet High School', friends: '2.3K', posts: '44' })
  const [toast, setToast] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setPosts((current) => {
      const ids = new Set(current.map((item) => item.id))
      const seededIds = new Set(seedPosts.map((item) => item.id))
      const normalized = current.map((item) => seededIds.has(item.id) ? { ...item, seeded: true } : item)
      return [...normalized, ...seedPosts.filter((item) => !ids.has(item.id))]
    })
    setFriends((current) => {
      const ids = new Set(current.map((item) => item.id))
      return [...current, ...seedFriends.filter((item) => !ids.has(item.id))]
    })
  }, [setFriends, setPosts])

  useEffect(() => {
    const onPop = () => setView(readView())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const timeout = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const navigate = (nextView) => {
    setView(nextView)
    setMenuOpen(false)
    window.history.pushState({}, '', routeForView(nextView))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const startGuest = () => {
    setSession({ name: 'Amina Okafor', handle: '@aminaokafor', guest: true })
    navigate('home')
    setToast('Your local Twikky space is ready.')
  }

  if (!session) {
    return <AccessScreen mode={authMode} setMode={setAuthMode} onGuest={startGuest} onLogin={(user) => { setSession(user); navigate('home') }} />
  }

  const updatePost = (id, updater) => setPosts((current) => current.map((post) => post.id === id ? updater(post) : post))
  const createPost = (post) => {
    setPosts((current) => [{
      id: `p-${Date.now()}`, author: profile.name, handle: profile.handle, initials: profile.name.split(' ').map((part) => part[0]).join('').slice(0, 2), tone: 'gold', time: 'now', reactions: 0, comments: 0, shares: 0, reaction: null, commentsList: [], ...post
    }, ...current])
    setToast('Posted to your public feed.')
  }

  return (
    <div className={`app-shell ${view === 'messages' ? 'is-messages' : ''}`}>
      <Sidebar view={view} navigate={navigate} onMenu={() => setMenuOpen(true)} profile={profile} />
      <div className="app-main">
        <Topbar view={view} onMenu={() => setMenuOpen(true)} navigate={navigate} profile={profile} />
        <main className="page-wrap">
          {view === 'home' && <HomeView posts={posts} updatePost={updatePost} createPost={createPost} profile={profile} navigate={navigate} />}
          {view === 'friends' && <FriendsView friends={friends} setFriends={setFriends} navigate={navigate} />}
          {view === 'messages' && <MessagesView profile={profile} navigate={navigate} />}
          {view === 'alerts' && <AlertsView navigate={navigate} />}
          {view === 'reels' && <ReelsView posts={posts} updatePost={updatePost} createPost={createPost} profile={profile} />}
          {view === 'search' && <SearchView navigate={navigate} />}
          {view === 'profile' && <ProfileView profile={profile} setProfile={setProfile} posts={posts} navigate={navigate} />}
          {['groups', 'pages', 'events', 'saved', 'settings', 'professional'].includes(view) && <UtilityView view={view} navigate={navigate} />}
        </main>
      </div>
      {menuOpen && <MenuDrawer view={view} navigate={navigate} onClose={() => setMenuOpen(false)} onLogout={() => { setSession(null); setAuthMode('welcome') }} profile={profile} />}
      {toast && <div className="toast"><Zap size={15} /> {toast}</div>}
    </div>
  )
}

function AccessScreen({ mode, setMode, onGuest, onLogin }) {
  const [form, setForm] = useState({ firstName: '', lastName: '', birthday: '2000-01-01', gender: '', genderDetail: '', password: '', remember: false })
  const [step, setStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [birthdayInfo, setBirthdayInfo] = useState(false)
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const fullName = `${form.firstName.trim()} ${form.lastName.trim()}`.trim() || 'Amina Okafor'
  const enterTemporaryAccess = () => onLogin({ name: fullName, handle: '@' + fullName.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 24), guest: mode === 'welcome', temporary: true, draft: form })
  const age = Math.max(0, Math.floor((Date.now() - new Date(`${form.birthday}T00:00:00`).getTime()) / 31557600000))
  const next = () => setStep((value) => Math.min(6, value + 1))
  const previous = () => step > 1 ? setStep((value) => value - 1) : setMode('welcome')

  if (mode === 'signup') {
    const titles = ['Get started on Twikky', "What's your name?", "What's your birthday?", "What's your gender?", 'Create a password', "Agree to Twikky's terms and policies"]
    return <div className="account-flow-screen"><div className="account-flow-card"><div className="account-flow-top"><button type="button" className="account-back" onClick={previous} aria-label="Back"><ChevronLeft size={22} /></button><span className="account-progress">{step} / 6</span><button type="button" className="account-close" onClick={() => setMode('welcome')} aria-label="Exit account creation"><X size={18} /></button></div><div className="account-brand-cluster"><BrandMark /><span /><span /><span /></div><p className="eyebrow">Create your space</p><h1>{titles[step - 1]}</h1>{step === 1 && <><p className="account-subtitle">Join your people, share what matters and find your signal on Twikky.</p><button className="primary-button full-width flow-button" onClick={next}>Get started <ChevronRight size={17} /></button><button className="outline-button full-width flow-button" onClick={onGuest}>Continue as guest</button><button className="text-button center-button" onClick={() => setMode('login')}>Find my account</button></>}{step === 2 && <><p className="account-subtitle">Enter the name you use in real life.</p><div className="form-row"><Field label="First name" value={form.firstName} onChange={(value) => update('firstName', value)} placeholder="Amina" /><Field label="Last name" value={form.lastName} onChange={(value) => update('lastName', value)} placeholder="Okafor" /></div><button className="primary-button full-width flow-button" onClick={next}>Next <ChevronRight size={17} /></button></>}{step === 3 && <><p className="account-subtitle">Choose your date of birth. You can always make this private later.</p><button className="birthday-info-button" onClick={() => setBirthdayInfo((value) => !value)}><CircleHelp size={15} /> Why do I need to provide my birthday?</button>{birthdayInfo && <div className="birthday-info">Your birthday helps us keep Twikky welcoming and show you the right experience. You can control who sees it later.</div>}<label className="birthday-field"><span>Birthday ({age} years old)</span><input type="date" value={form.birthday} onChange={(event) => update('birthday', event.target.value)} /></label><button className="primary-button full-width flow-button" onClick={next}>Next <ChevronRight size={17} /></button><button className="text-button center-button" onClick={() => setMode('login')}>Find my account</button></>}{step === 4 && <><p className="account-subtitle">You can change who sees your gender on your profile later.</p><div className="gender-options">{['Female', 'Male', 'More options'].map((item) => <button type="button" className={`gender-option ${form.gender === item ? 'selected' : ''}`} key={item} onClick={() => update('gender', item)}><span className="radio-dot" />{item}<ChevronRight size={15} /></button>)}</div>{form.gender === 'More options' && <Field label="Tell us more (optional)" value={form.genderDetail} onChange={(value) => update('genderDetail', value)} placeholder="Your gender" />}<button className="primary-button full-width flow-button" onClick={next}>Next <ChevronRight size={17} /></button><button className="text-button center-button" onClick={() => setMode('login')}>Find my account</button></>}{step === 5 && <><p className="account-subtitle">Create a password with at least 6 letters or numbers. It should be something others can't guess.</p><label className="password-field"><span>Password</span><input type={showPassword ? 'text' : 'password'} value={form.password} onChange={(event) => update('password', event.target.value)} placeholder="Create a password" /><button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></label><label className="remember-check"><input type="checkbox" checked={form.remember} onChange={(event) => update('remember', event.target.checked)} /> <span>Remember login info</span></label><button className="primary-button full-width flow-button" onClick={next}>Next <ChevronRight size={17} /></button></>}{step === 6 && <><p className="account-subtitle">By selecting “I agree”, you accept Twikky's Terms, Privacy Policy and Cookies Policy. This local preview does not connect to a registration server.</p><div className="policy-links"><button>Terms</button><button>Privacy Policy</button><button>Cookies Policy</button></div><button className="primary-button full-width flow-button" onClick={enterTemporaryAccess}>I agree <ChevronRight size={17} /></button><button className="text-button center-button" onClick={() => setMode('login')}>Find my account</button></>}<div className="account-flow-footer"><ShieldCheck size={14} /> Guest access is available at any step.</div></div></div>
  }

  if (mode === 'login') {
    const enterLogin = () => onLogin({ name: loginEmail.trim() || 'Amina Okafor', handle: '@' + (loginEmail.trim() || 'aminaokafor').toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 24), guest: false, temporary: true })
    return <div className="access-layout"><div className="access-brand-column"><BrandMark large /><div className="access-brand-copy"><p className="eyebrow">Your people, your signal</p><h1>Stay in the loop.</h1><p>Share the moments that matter, find the people who make the day brighter and keep your circle close.</p></div><div className="access-footnote"><ShieldCheck size={15} /> Local guest access is always available.</div></div><div className="access-card-wrap"><form className="access-card" onSubmit={(event) => { event.preventDefault(); enterLogin() }}><button type="button" className="back-link" onClick={() => setMode('welcome')}><ChevronLeft size={16} /> Back</button><p className="eyebrow">Welcome back</p><h2>Log in to Twikky</h2><p className="muted">Pick up where you left off.</p><Field label="Email or phone" value={loginEmail} onChange={setLoginEmail} placeholder="you@example.com" /><Field label="Password" type="password" value={loginPassword} onChange={setLoginPassword} placeholder="Enter any password" /><button className="primary-button full-width" type="submit">Log in <ChevronRight size={17} /></button><button type="button" className="text-button center-button" onClick={enterLogin}>Forgot password?</button><p className="switch-copy">New to Twikky? <button type="button" className="inline-link" onClick={() => setMode('signup')}>Create an account</button></p><button type="button" className="outline-button full-width" onClick={onGuest}>Continue as Guest</button></form></div></div>
  }

  return (
    <div className="welcome-screen">
      <div className="welcome-orbit orbit-one" />
      <div className="welcome-orbit orbit-two" />
      <div className="welcome-content">
        <BrandMark large />
        <p className="eyebrow">A social home for real connection</p>
        <h1>Welcome to Twikky!</h1>
        <p className="welcome-lede">A calmer way to keep up with your people, tell your story and discover what is next.</p>
        <div className="welcome-actions">
          <button className="primary-button full-width" onClick={onGuest}>Continue as Guest <ChevronRight size={18} /></button>
          <button className="outline-button full-width" onClick={() => setMode('signup')}>Create New Account</button>
          <button className="text-button" onClick={() => setMode('login')}>I already have an account</button>
        </div>
        <div className="welcome-notes">
          <div className="announcement-card"><Sparkles size={17} /><div><strong>Twikky AI is on the way</strong><span>Fresh tools for the way you think and share.</span></div></div>
          <div className="announcement-card"><Gift size={17} /><div><strong>Monetization is coming soon</strong><span>The first 200 people get an invite link and earn $0.50 per invite, once the friend stays active for 2 weeks.</span></div></div>
        </div>
        <p className="access-disclaimer"><ShieldCheck size={14} /> Guest access uses local preview data on this device.</p>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, placeholder, type = 'text' }) {
  return <label className="field"><span>{label}</span><input type={type} value={value || ''} onChange={(event) => onChange?.(event.target.value)} placeholder={placeholder} /></label>
}

function BrandMark({ large = false }) {
  return <div className={`brand-mark ${large ? 'large' : ''}`}><div className="brand-icon"><span>T</span></div><span className="brand-word">twikky</span></div>
}

function Sidebar({ view, navigate, onMenu, profile }) {
  return <aside className="sidebar">
    <div className="sidebar-head"><BrandMark /><button className="icon-button sidebar-menu" onClick={onMenu} aria-label="Open menu"><Menu size={20} /></button></div>
    <button className="profile-chip" onClick={() => navigate('profile')}><Avatar initials="AO" tone="gold" size="md" /><span><strong>{profile.name}</strong><small>{profile.handle}</small></span><ChevronDown size={15} /></button>
    <nav className="sidebar-nav">
      <p className="nav-label">Main menu</p>
      <NavItem icon={Home} label="Home" active={view === 'home'} onClick={() => navigate('home')} />
      <NavItem icon={Users} label="Friends" active={view === 'friends'} onClick={() => navigate('friends')} badge="3" />
      <NavItem icon={MessageCircle} label="Messages" active={view === 'messages'} onClick={() => navigate('messages')} badge="2" />
      <NavItem icon={Bell} label="Alerts" active={view === 'alerts'} onClick={() => navigate('alerts')} />
      <NavItem icon={Clapperboard} label="Reels" active={view === 'reels'} onClick={() => navigate('reels')} />
      <p className="nav-label secondary-label">Your space</p>
      <NavItem icon={UserPlus} label="Profile" active={view === 'profile'} onClick={() => navigate('profile')} />
      <NavItem icon={Bookmark} label="Saved" active={view === 'saved'} onClick={() => navigate('saved')} />
      <NavItem icon={BriefcaseBusiness} label="Professional mode" active={view === 'professional'} onClick={() => navigate('professional')} />
    </nav>
    <div className="sidebar-footer"><div className="monetization-mini"><Sparkles size={15} /><span><strong>Monetization is coming soon</strong><small>Build your circle first.</small></span></div><button className="settings-link" onClick={() => navigate('settings')}><Settings size={16} /> Settings</button></div>
  </aside>
}

function NavItem({ icon: Icon, label, active, onClick, badge }) {
  return <button className={`nav-item ${active ? 'active' : ''}`} onClick={onClick}><Icon size={18} /><span>{label}</span>{badge && <b>{badge}</b>}</button>
}

function Topbar({ view, onMenu, navigate }) {
  return <header className="topbar">
    <div className="app-header-row">
      <BrandMark />
      <div className="topbar-actions">
        <button className="icon-button create-button" onClick={() => navigate('home')} aria-label="Create"><Plus size={20} /></button>
        <button className="icon-button search-button" onClick={() => navigate('search')} aria-label="Search"><Search size={19} /></button>
        <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open Menu / Hub"><Menu size={21} /></button>
      </div>
    </div>
    <MainNav view={view} navigate={navigate} />
  </header>
}

function MainNav({ view, navigate }) {
  const items = [['home', 'Home', Home], ['friends', 'Friends', Users, '3'], ['messages', 'Messenger', MessageCircle, '2'], ['alerts', 'Notifications', Bell, '2'], ['reels', 'Videos', Clapperboard, 'NEW']]
  return <nav className="main-nav" aria-label="Main navigation">{items.map(([id, label, Icon, badge]) => <button key={id} className={`main-nav-item ${view === id ? 'active' : ''}`} onClick={() => navigate(id)}><span className="main-nav-icon"><Icon size={19} />{badge && <b>{badge}</b>}</span><span>{label}</span></button>)}</nav>
}

function MenuDrawer({ view, navigate, onClose, onLogout, profile }) {
  const [expanded, setExpanded] = useState(null)
  const shortcuts = [
    ['messages', 'Messages', MessageCircle], ['groups', 'Groups', Users],
    ['marketplace', 'Marketplace', ShoppingBag], ['friends', 'Friends', UserPlus],
    ['reels', 'Reels', Clapperboard], ['ai', 'Twikky AI', Sparkles],
    ['pages', 'Pages', LayoutGrid], ['saved', 'Saved', Bookmark],
    ['memories', 'Memories', Clock3], ['birthdays', 'Birthdays', Gift],
    ['events', 'Events', Activity], ['feeds', 'Feeds', Inbox],
    ['professional', 'Professional mode', BriefcaseBusiness], ['suggest', 'Suggest edits', Pencil]
  ]
  const sections = { settings: ['Account preferences', 'Privacy & safety', 'Notifications'], help: ['Help Centre', 'Report a problem', 'Community guidelines'] }
  const go = (id) => { const destination = ['messages', 'groups', 'friends', 'reels', 'pages', 'saved', 'events', 'professional'].includes(id) ? id : id === 'ai' ? 'professional' : id === 'feeds' ? 'home' : 'home'; navigate(destination) }
  return <div className="drawer-backdrop" onClick={onClose}><aside className="menu-drawer menu-hub" onClick={(event) => event.stopPropagation()}><div className="menu-hub-head"><button className="menu-back-button" onClick={onClose}><ChevronLeft size={21} /> <strong>Menu</strong></button><div className="menu-head-actions"><button className="icon-button" aria-label="Reorder menu"><SlidersHorizontal size={18} /></button><button className="icon-button" aria-label="Search menu"><Search size={18} /></button></div></div><button className="menu-account-card" onClick={() => navigate('profile')}><Avatar initials={profileInitials(profile)} tone="gold" size="lg" /><span><strong>{profile.name}</strong><small>View your profile</small></span><ChevronDown size={18} /></button><button className="menu-switch-card"><span><Users size={17} /> Switch account</span><ChevronDown size={17} /></button><button className="menu-invite-card"><span className="menu-invite-icon"><Heart size={16} fill="currentColor" /></span><span><strong>Invite friends</strong><small>Grow your Twikky circle</small></span><ChevronRight size={16} /></button><div className="menu-shortcut-grid">{shortcuts.map(([id, label, Icon]) => <button key={id} className={`menu-shortcut ${view === id ? 'active' : ''}`} onClick={() => go(id)}><Icon size={20} /><strong>{label}</strong></button>)}</div><div className="menu-lower-list"><button className="menu-accordion" onClick={() => setExpanded(expanded === 'settings' ? null : 'settings')}><span><Settings size={18} /> Settings &amp; privacy</span>{expanded === 'settings' ? <ChevronDown size={17} /> : <ChevronRight size={17} />}</button>{expanded === 'settings' && <div className="menu-sub-links">{sections.settings.map((item) => <button key={item}>{item}</button>)}</div>}<button className="menu-accordion" onClick={() => setExpanded(expanded === 'help' ? null : 'help')}><span><CircleHelp size={18} /> Help &amp; support</span>{expanded === 'help' ? <ChevronDown size={17} /> : <ChevronRight size={17} />}</button>{expanded === 'help' && <div className="menu-sub-links">{sections.help.map((item) => <button key={item}>{item}</button>)}</div>}<button className="menu-action-row"><UserPlus size={18} /> Add account</button><button className="menu-action-row menu-logout" onClick={onLogout}><LogOut size={18} /> Log out</button></div></aside></div>
}

function HomeView({ posts, updatePost, createPost, profile, navigate }) {
  return <div className="content-grid"><section className="main-column"><div className="section-heading"><div><p className="eyebrow">Good evening, {profile.name.split(' ')[0]}</p><h2>What is happening?</h2></div><button className="round-action"><Plus size={18} /></button></div><div className="seeded-banner"><Sparkles size={15} /><span>Seeded preview content · local examples only. Your posts and interactions stay separate.</span></div><PostComposer profile={profile} onCreate={createPost} navigate={navigate} /><Stories profile={profile} />{posts.map((post) => <PostCard key={post.id} post={post} updatePost={updatePost} />)}</section><aside className="right-rail"><QuickPulse /><SuggestedPeople /></aside></div>
}

function Stories({ profile }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const [creating, setCreating] = useState(false)
  const [customCaption, setCustomCaption] = useState('')
  const viewerStory = activeIndex === null ? null : seedStories[activeIndex]
  const closeViewer = () => setActiveIndex(null)
  const moveViewer = (direction) => setActiveIndex((current) => current === null ? 0 : (current + direction + seedStories.length) % seedStories.length)
  const createStory = () => { if (customCaption.trim()) { setCreating(false); setCustomCaption(''); setActiveIndex(0) } }
  return <><section className="stories-card"><div className="card-heading"><span>Stories <small className="seeded-label">15 sample updates</small></span><button className="subtle-button" onClick={() => setActiveIndex(0)}>See all <ChevronRight size={14} /></button></div><div className="stories-row">{seedStories.map((story, index) => <button className={`story story-rect ${story.own ? 'own-story' : ''} ${story.theme || ''}`} key={story.name} onClick={() => story.own ? setCreating(true) : setActiveIndex(index)}><div className="story-rect-media" style={story.image ? { backgroundImage: `url(${story.image})` } : undefined}>{story.kind === 'text' && <p>{story.caption}</p>}{story.image && <Avatar initials={story.initials} tone={story.tone} size="sm" />}<b className="story-badge">{story.badge}</b></div><div className="story-rect-footer"><strong>{story.own ? 'Create story' : story.name}</strong></div>{story.own && <span className="story-plus story-plus-create"><Plus size={14} /></span>}</button>)}</div></section>{creating && <div className="story-create-backdrop" onClick={() => setCreating(false)}><section className="story-create-card" onClick={(event) => event.stopPropagation()}><div className="card-heading"><span>Create story</span><button className="icon-button" onClick={() => setCreating(false)}><X size={18} /></button></div><p className="muted">Share a quick status with your circle.</p><textarea autoFocus value={customCaption} onChange={(event) => setCustomCaption(event.target.value)} placeholder="What do you want to share?" rows="4" /><button className="primary-button full-width" onClick={createStory}>Share story <Send size={15} /></button></section></div>}{viewerStory && <div className="story-viewer-backdrop" onClick={closeViewer}><section className={`story-viewer ${viewerStory.theme || ''}`} onClick={(event) => event.stopPropagation()}><div className="story-progress"><i /><i /><i /></div><div className="story-viewer-head"><span className="story-viewer-profile"><Avatar initials={viewerStory.initials} tone={viewerStory.tone} size="sm" /><span><strong>{viewerStory.name}</strong><small>Just now · Public</small></span></span><button className="icon-button" onClick={closeViewer} aria-label="Close story"><X size={22} /></button></div><div className="story-viewer-stage" style={viewerStory.image ? { backgroundImage: `url(${viewerStory.image})` } : undefined}>{viewerStory.kind === 'text' && <p>{viewerStory.caption}</p>}{viewerStory.image && <div className="story-viewer-caption">{viewerStory.caption}</div>}</div><button className="story-viewer-zone story-viewer-prev" onClick={() => moveViewer(-1)} aria-label="Previous story" /><button className="story-viewer-zone story-viewer-next" onClick={() => moveViewer(1)} aria-label="Next story" /></section></div>}</>
}

function PostComposer({ profile, onCreate, navigate, compact = false }) {
  const [text, setText] = useState('')
  const [media, setMedia] = useState(null)
  const textareaRef = useRef(null)
  const imageRef = useRef(null)
  const videoRef = useRef(null)
  const handleFile = (event, kind) => { const file = event.target.files?.[0]; if (file) setMedia({ url: URL.createObjectURL(file), kind, name: file.name }) }
  const capturePhoto = async () => {
    try {
      const photo = await CapacitorCamera.getPhoto({ resultType: CameraResultType.Uri, source: CameraSource.Prompt, quality: 90, allowEditing: false })
      if (photo.webPath) setMedia({ url: photo.webPath, kind: 'image', name: 'camera-photo' })
    } catch {
      imageRef.current?.click()
    }
  }
  const submit = () => { if (!text.trim() && !media) return; onCreate({ type: media?.kind || 'text', caption: text.trim() || 'Sharing a moment with my people.', image: media?.kind === 'image' ? media.url : undefined, video: media?.kind === 'video' ? media.url : undefined }); setText(''); setMedia(null) }
  return <section className={`composer-card ${compact ? 'compact-composer' : ''}`}><div className="composer-top"><button className="composer-avatar-button" onClick={() => navigate?.('profile')} aria-label="Open your profile"><span className="composer-avatar-wrap"><Avatar initials={profileInitials(profile)} tone="gold" size="md" /><i className="composer-online-dot" /></span></button><button className="composer-prompt" onClick={() => textareaRef.current?.focus()}>What's on your mind, {profile.name.split(' ')[0]}?</button><button className="composer-photo-button" onClick={() => imageRef.current?.click()} aria-label="Add a photo"><ImagePlus size={17} /><span>Photo</span></button></div>{(text || media) && <div className="composer-preview">{media?.kind === 'image' && <img src={media.url} alt="Selected upload preview" />}{media?.kind === 'video' && <video src={media.url} controls />}{text && <p>{text}</p>}</div>}<textarea ref={textareaRef} value={text} onChange={(event) => setText(event.target.value)} placeholder="Share something worth remembering..." rows={compact ? 2 : 3} /><div className="composer-footer"><div className="composer-tools"><button onClick={() => textareaRef.current?.focus()}><Pencil size={16} /> Write</button><button onClick={() => videoRef.current?.click()}><Video size={16} /> Video</button><button onClick={() => imageRef.current?.click()}><ImagePlus size={16} /> Photo</button><button onClick={capturePhoto}><CameraIcon size={16} /> Camera</button><input className="visually-hidden" ref={imageRef} type="file" accept="image/*" onChange={(event) => handleFile(event, 'image')} /><input className="visually-hidden" ref={videoRef} type="file" accept="video/*" onChange={(event) => handleFile(event, 'video')} /></div><div className="composer-publish"><span><Globe2 size={14} /> Public</span><button className="primary-button small-button" onClick={submit}>Post <Send size={14} /></button></div></div></section>
}

function PostCard({ post, updatePost }) {
  const [reactionOpen, setReactionOpen] = useState(false)
  const [comment, setComment] = useState('')
  const [showComments, setShowComments] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [following, setFollowing] = useState(false)
  const chooseReaction = (reaction) => { updatePost(post.id, (current) => ({ ...current, reaction: current.reaction === reaction.id ? null : reaction.id, reactions: current.reaction === reaction.id ? Math.max(0, current.reactions - 1) : current.reactions + (current.reaction ? 0 : 1) })); setReactionOpen(false) }
  const addComment = () => { if (!comment.trim()) return; updatePost(post.id, (current) => ({ ...current, comments: current.comments + 1, commentsList: [...current.commentsList, { id: `c-${Date.now()}`, name: 'Amina O.', initials: 'AO', text: comment.trim() }] })); setComment('') }
  const selected = reactions.find((item) => item.id === post.reaction)
  const SelectedIcon = selected?.icon
  const sharePost = () => { if (navigator.clipboard?.writeText) navigator.clipboard.writeText(window.location.href).catch(() => {}) }
  const isLongCaption = post.caption.length > 145
  const visibleCaption = expanded || !isLongCaption ? post.caption : `${post.caption.slice(0, 145).trim()}...`
  return <article className="post-card"><div className="post-head"><Avatar initials={post.initials} tone={post.tone} size="md" /><div className="post-author"><div className="post-author-name"><strong>{post.author}</strong>{post.verified && <BadgeCheck size={14} className="verified-badge" />}<span className="follow-separator">·</span><button className={`follow-inline ${following ? 'following' : ''}`} onClick={() => setFollowing((value) => !value)}>{following ? 'Following' : 'Follow'}</button></div><span>{post.handle} · {post.time} · <Globe2 size={12} /></span></div><div className="post-head-actions"><button className="icon-button post-options" aria-label="More post options"><MoreHorizontal size={19} /></button><button className="icon-button post-dismiss" aria-label="Dismiss post"><X size={16} /></button></div></div><p className="post-caption">{visibleCaption}{isLongCaption && <button className="see-more-inline" onClick={() => setExpanded((value) => !value)}>{expanded ? ' See less' : ' See more'}</button>}</p>{post.type === 'image' && post.image && <img className="post-image" src={post.image} alt="Shared post" />}{post.type === 'collage' && post.images?.length > 0 && <div className={`post-collage post-collage-${Math.min(post.images.length, 3)}`}>{post.images.slice(0, 3).map((image, index) => <img key={image} src={image} alt={`Shared post panel ${index + 1}`} />)}<span className="collage-overlay">Weekend notes</span></div>}{post.type === 'video' && post.video && <video className="post-image" src={post.video} controls />}{post.type === 'text' && <div className="text-post-art"><span>{post.caption.slice(0, 1)}</span></div>}<div className="post-metrics"><span>{SelectedIcon ? <SelectedIcon size={14} /> : <span className="metric-reactions"><Heart size={12} fill="currentColor" /> <Flame size={12} fill="currentColor" /></span>} {post.reactions}</span><span>{post.comments} comments · {post.shares} shares</span></div><div className="post-actions"><div className="reaction-wrap"><button className={`post-action ${post.reaction ? 'selected' : ''}`} onClick={() => chooseReaction(post.reaction ? { id: post.reaction } : { id: 'like' })}>{SelectedIcon ? <SelectedIcon size={17} /> : <Heart size={17} />}<span>{selected?.label || 'Like'}</span></button><button className="reaction-trigger" onClick={() => setReactionOpen((value) => !value)}><ChevronDown size={13} /></button>{reactionOpen && <div className="reaction-popover">{reactions.map(({ id, label, icon: Icon, tone }) => <button key={id} className={`reaction-option ${tone}`} onClick={() => chooseReaction({ id })}><Icon size={18} /><span>{label}</span></button>)}</div>}</div><button className="post-action" onClick={() => setShowComments((value) => !value)}><MessageCircle size={17} /><span>Comment</span></button><button className="post-action" onClick={sharePost}><Share2 size={17} /><span>Share</span></button></div>{showComments && <div className="comments-area">{post.commentsList.map((item) => <div className="comment" key={item.id}><Avatar initials={item.initials} tone="mint" size="sm" /><div><strong>{item.name}</strong><p>{item.text}</p></div></div>)}<div className="comment-form"><Avatar initials="AO" tone="gold" size="sm" /><input value={comment} onChange={(event) => setComment(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && addComment()} placeholder="Write a comment..." /><button onClick={addComment}><Send size={15} /></button></div></div>}</article>
}

function QuickPulse() {
  return <section className="rail-card pulse-card"><div className="rail-card-heading"><span>Twikky pulse</span><Activity size={16} /></div><h3>Small circles. <em>Big energy.</em></h3><p>Keep up with the people and ideas making your feed feel like home.</p><div className="pulse-stats"><div><strong>2.4k</strong><span>people active</span></div><div><strong>186</strong><span>new posts</span></div></div></section>
}

function SuggestedPeople() {
  return <section className="rail-card"><div className="rail-card-heading"><span>People you may know</span><button className="subtle-button">See all</button></div>{seedFriends.slice(0, 3).map((person) => <div className="suggested-person" key={person.id}><Avatar initials={person.initials} tone={person.tone} size="md" /><div><strong>{person.name}</strong><span>{person.mutual}</span></div><button className="mini-icon-button"><UserPlus size={15} /></button></div>)}</section>
}

function profileInitials(profile) { return profile.name.split(' ').filter(Boolean).map((part) => part[0]).join('').slice(0, 2).toUpperCase() }
function Avatar({ initials, tone = 'gold', size = 'md' }) { return <div className={`avatar avatar-${size} avatar-${tone}`}>{initials}</div> }

function FriendsView({ friends, setFriends, navigate }) {
  const [dismissed, setDismissed] = useState([])
  const toggleFriend = (id) => setFriends((current) => current.map((person) => person.id === id ? { ...person, connected: !person.connected } : person))
  const removeSuggestion = (id) => setDismissed((current) => [...current, id])
  const suggestions = friends.filter((person) => !dismissed.includes(person.id))
  return <div className="friends-page single-column"><div className="friends-page-header"><button className="friends-back" onClick={() => navigate('home')} aria-label="Back"><ChevronLeft size={23} /></button><h1>Friends</h1><button className="icon-button" onClick={() => navigate('search')} aria-label="Search friends"><Search size={19} /></button></div><div className="friends-filter-row"><button className="friends-filter active"><i /> 20 active</button><button className="friends-filter">Friend requests <b>3</b></button><button className="friends-filter">Your friends</button></div><section className="friends-activity"><span className="activity-avatars"><Avatar initials="BL" tone="rose" size="sm" /><Avatar initials="PM" tone="ocean" size="sm" /></span><p><strong>Bokha Lefika, Protas Matyas</strong> and 5 others accepted your friend requests.</p></section><section className="people-suggestions"><h2>People you may know</h2><div className="people-list">{suggestions.map((person) => <article className="person-row" key={person.id}><span className="person-avatar"><Avatar initials={person.initials} tone={person.tone} size="xl" />{person.status === 'Online' && <i className="online-dot" />}</span><div className="person-row-body"><strong>{person.name}</strong><small>{person.mutual || '1 mutual friend'}</small><div className="person-row-actions"><button className={person.connected ? 'friends-state-button' : 'add-friend-button'} onClick={() => toggleFriend(person.id)}>{person.connected ? 'Friends' : 'Add friend'}</button><button className="remove-friend-button" onClick={() => removeSuggestion(person.id)}>Remove</button></div></div></article>)}</div></section></div>
}

const messageInboxRows = [
  { name: 'Alpha Elias', initials: 'AE', tone: 'ocean', preview: '📢 IMPORTANT ANNOUNCEMENT REGAR...', outgoing: true, time: '2m', delivery: 'read' },
  { name: 'Bốfëlö Ĺáśt Matt', initials: 'BM', tone: 'rose', preview: '📢 IMPORTANT ANNOUNCEMENT REGAR...', outgoing: true, time: '8m', delivery: 'read' },
  { kind: 'friend-request', name: 'ìtz Delow', initials: 'ìD', tone: 'violet' },
  { name: 'Misango Shanzu', initials: 'MS', tone: 'mint', preview: 'sem 2', outgoing: true, time: '1h', delivery: 'delivered' },
  { name: 'Kyng Lulei', initials: 'KL', tone: 'amber', preview: 'yeah', outgoing: true, time: '21m', delivery: 'read' },
  { name: 'Domie Tiss', initials: 'DT', tone: 'gold', preview: 'Ok', time: '3h' },
  { name: 'Suzee Asna', initials: 'SA', tone: 'rose', preview: 'itakuwa aje have you talked to your sis?', outgoing: true, time: '5h', delivery: 'read' },
  { name: 'Khush Khush', initials: 'KK', tone: 'violet', preview: 'ni cll ss niko kwa nyumba ss', time: '6h', unread: 1 },
  { name: 'Cashmere Norvaland', initials: 'CN', tone: 'ocean', preview: 'Okay', time: 'Yesterday' },
  { name: 'Declan Thabang', initials: 'DT', tone: 'mint', preview: '📢 IMPORTANT ANNOUNCEMENT REG...', outgoing: true, time: 'Yesterday', online: true, delivery: 'read' }
]

const messageNotes = [
  { name: 'Khush', initials: 'KK', tone: 'violet', note: 'Ata nsha mueka ...' },
  { name: 'Evah', initials: 'EV', tone: 'rose' },
  { name: 'Daisy', initials: 'DA', tone: 'amber', note: 'Good morning!' },
  { name: 'Ann', initials: 'AN', tone: 'ocean' },
  { name: 'Letsema', initials: 'LE', tone: 'mint' }
]

function MessagesView({ profile, navigate }) {
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [noteComposerOpen, setNoteComposerOpen] = useState(false)
  const [messageComposerOpen, setMessageComposerOpen] = useState(false)
  const [noteText, setNoteText] = useState('')
  const [newMessageTo, setNewMessageTo] = useState('')
  const [requestDismissed, setRequestDismissed] = useState(false)
  const [selected, setSelected] = useState(null)
  const rows = messageInboxRows.filter((row) => !query.trim() || `${row.name} ${row.preview || ''}`.toLowerCase().includes(query.toLowerCase()))
  const showNote = () => { if (noteText.trim()) setNoteComposerOpen(false) }
  return <div className="messages-page">
    <header className="messages-screen-header">
      <button className="messages-back" onClick={() => navigate('home')} aria-label="Back"><ChevronLeft size={24} /></button>
      <h1>Messages</h1>
      <div className="messages-header-actions">
        <button className="icon-button" onClick={() => navigate('settings')} aria-label="Message settings"><Settings size={20} /></button>
        <button className={`icon-button ${searchOpen ? 'is-active' : ''}`} onClick={() => { setSearchOpen((open) => !open); setQuery('') }} aria-label="Search messages"><Search size={20} /></button>
      </div>
    </header>
    {searchOpen && <label className="messages-search-field"><Search size={17} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search messages" /><button onClick={() => { setQuery(''); setSearchOpen(false) }} aria-label="Close search"><X size={17} /></button></label>}
    <div className="message-notes" aria-label="Notes and active friends">
      <button className="note-contact note-own" onClick={() => setNoteComposerOpen(true)}><span className="note-avatar"><Avatar initials={profileInitials(profile)} tone="gold" size="lg" /><i className="note-prompt-badge">Share a note...</i></span><small>Your note</small></button>
      {messageNotes.map((person) => <button className="note-contact" key={person.name} onClick={() => setSelected(person.name)}><span className="note-avatar">{person.note && <i className="friend-note-bubble">{person.note}<b /></i>}<Avatar initials={person.initials} tone={person.tone} size="lg" /><i className="online-dot" /></span><small>{person.name}</small></button>)}
    </div>
    <section className="message-conversation-list" aria-label="Conversations">
      {rows.map((row) => row.kind === 'friend-request' ? (!requestDismissed && <article className="message-friend-request" key={row.name}><Avatar initials={row.initials} tone={row.tone} size="xl" /><div className="message-row-copy"><small>New Twikky friend</small><strong>{row.name}</strong></div><button className="request-dismiss" onClick={() => setRequestDismissed(true)} aria-label="Dismiss friend notification"><X size={16} /></button></article>) : <button className={`message-row ${row.unread ? 'is-unread' : ''} ${selected === row.name ? 'is-selected' : ''}`} key={row.name} onClick={() => setSelected(row.name)}><span className="message-row-avatar"><Avatar initials={row.initials} tone={row.tone} size="xl" />{row.online && <i className="online-dot" />}{row.unread > 0 && <b className="message-unread-badge">{row.unread}</b>}</span><span className="message-row-copy"><strong>{row.name}</strong><span className="message-preview">{row.outgoing && 'You: '}{row.preview}</span></span><span className="message-row-meta"><time>{row.time}</time>{row.delivery && <span className={`delivery-status ${row.delivery}`} aria-label={row.delivery === 'read' ? 'Read' : 'Delivered'}><Check size={13} /></span>}</span></button>)}
      {rows.length === 0 && <p className="messages-empty-state">No conversations match “{query}”.</p>}
    </section>
    {selected && <div className="message-selection-toast" role="status">Selected {selected}<button onClick={() => setSelected(null)} aria-label="Clear selection"><X size={14} /></button></div>}
    <button className="new-message-fab" onClick={() => setMessageComposerOpen(true)} aria-label="Start a new message"><Plus size={25} /></button>
    {noteComposerOpen && <div className="messages-modal-backdrop" onClick={() => setNoteComposerOpen(false)}><section className="messages-compose-modal" onClick={(event) => event.stopPropagation()}><div className="messages-modal-head"><h2>Share a note</h2><button className="icon-button" onClick={() => setNoteComposerOpen(false)} aria-label="Close"><X size={19} /></button></div><textarea autoFocus maxLength={80} value={noteText} onChange={(event) => setNoteText(event.target.value)} placeholder="What’s on your mind?" /><button className="primary-button full-width" onClick={showNote} disabled={!noteText.trim()}>Share note</button></section></div>}
    {messageComposerOpen && <div className="messages-modal-backdrop" onClick={() => setMessageComposerOpen(false)}><section className="messages-compose-modal" onClick={(event) => event.stopPropagation()}><div className="messages-modal-head"><h2>New message</h2><button className="icon-button" onClick={() => setMessageComposerOpen(false)} aria-label="Close"><X size={19} /></button></div><label className="field"><span>To</span><input autoFocus value={newMessageTo} onChange={(event) => setNewMessageTo(event.target.value)} placeholder="Friend’s name" /></label><p className="muted">Choose someone from your Twikky circle to start a conversation.</p><button className="primary-button full-width" disabled={!newMessageTo.trim()} onClick={() => { setSelected(newMessageTo.trim()); setMessageComposerOpen(false); setNewMessageTo('') }}>Start conversation <ChevronRight size={16} /></button></section></div>}
  </div>
}

function AlertsView({ navigate }) {
  return <div className="single-column narrow-column"><div className="view-intro"><div><p className="eyebrow">Stay close</p><h2>Notifications <small className="seeded-label">10 sample alerts</small></h2><p className="muted">The moments that need your attention, all in one place.</p></div><button className="subtle-button">Mark all read</button></div><div className="alerts-card">{seedAlerts.map(({ icon: Icon, tone, title, time, unread }, index) => <button className={`alert-row ${unread ? 'unread' : ''}`} key={title} onClick={() => index === 1 && navigate('friends')}><span className={`alert-icon ${tone}`}><Icon size={18} /></span><span><strong>{title}</strong><small>{time}</small></span>{unread && <i />}</button>)}</div><section className="announcement-banner"><Gift size={20} /><div><strong>The first 200 people get an invite link</strong><p>Earn $0.50 per invite once the friend stays active for 2 weeks.</p></div></section></div>
}

function ReelsView({ posts, updatePost, createPost, profile }) {
  const [tab, setTab] = useState('Following')
  const [reels, setReels] = useState(seedReels)
  const updateReel = (id, updater) => setReels((current) => current.map((reel) => reel.id === id ? updater(reel) : reel))
  return <div className="reels-page"><div className="reels-head"><div><p className="eyebrow">Vertical stories, your way</p><h2>Videos <small className="seeded-label">10 sample reels</small></h2></div><div className="reels-tabs">{['Following', 'Trending'].map((item) => <button className={tab === item ? 'active' : ''} key={item} onClick={() => setTab(item)}>{item}</button>)}</div></div><ReelComposer profile={profile} onCreate={createPost} /><div className="reel-grid">{reels.map((post) => <ReelCard key={post.id} post={post} updatePost={updateReel} />)}</div><div className="monetization-footer"><Sparkles size={16} /> Monetization is coming soon · Keep creating, keep connecting.</div></div>
}

function ReelComposer({ profile, onCreate }) {
  const [caption, setCaption] = useState('')
  const [media, setMedia] = useState(null)
  const input = useRef(null)
  const submit = () => { if (!media && !caption.trim()) return; onCreate({ type: 'video', caption: caption.trim() || 'A little moment from today.', video: media?.url, image: !media ? asset('/assets/friends.jpg') : undefined }); setCaption(''); setMedia(null) }
  return <section className="reel-creator"><div className="reel-creator-head"><div><p className="eyebrow">Create a reel</p><h3>Show your people a moment.</h3></div><button className="record-button"><span /> Record</button></div><div className="reel-create-body">{media ? <video className="reel-preview" src={media.url} controls /> : <button className="upload-dropzone" onClick={() => input.current?.click()}><Video size={25} /><strong>Upload a video</strong><span>Portrait works best · MP4, MOV</span></button>}<div className="reel-fields"><label className="field"><span>Caption</span><textarea value={caption} onChange={(event) => setCaption(event.target.value)} placeholder="Add a caption..." rows="3" /></label><label className="field"><span>Hashtag</span><input placeholder="#twikkytoday" /></label><div className="reel-audience"><Globe2 size={15} /> Public <ChevronDown size={14} /></div><button className="primary-button full-width" onClick={submit}>Post Reel <Send size={15} /></button></div></div><input className="visually-hidden" ref={input} type="file" accept="video/*" onChange={(event) => { const file = event.target.files?.[0]; if (file) setMedia({ url: URL.createObjectURL(file) }) }} /></section>
}

function ReelCard({ post, updatePost }) {
  return <article className="reel-card"><div className="reel-media">{post.video ? <video src={post.video} controls /> : <img src={post.image || asset('/assets/friends.jpg')} alt={`${post.author} reel preview`} />}<span className="public-pill"><Globe2 size={12} /> Public</span><button className="play-button"><Play size={19} fill="currentColor" /></button><div className="reel-overlay"><div><div className="reel-creator-line"><Avatar initials={post.initials} tone={post.tone} size="sm" /><strong>{post.handle}</strong><button className="follow-button">Follow</button></div><p>{post.caption}</p><small className="reel-audio">♫ {post.audio}</small></div><div className="reel-actions"><button onClick={() => updatePost(post.id, (current) => ({ ...current, reactions: current.reactions + 1, reaction: 'like' }))}><Heart size={22} fill={post.reaction ? 'currentColor' : 'none'} /><span>{post.reactions}</span></button><button><MessageCircle size={22} /><span>{post.comments}</span></button><button><Share2 size={22} /><span>{post.shares}</span></button><button><Ellipsis size={22} /></button></div></div></div></article>
}

function ProfileView({ profile, setProfile, posts, navigate }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(profile)
  const [tab, setTab] = useState('All')
  const [bioExpanded, setBioExpanded] = useState(false)
  const [highlightsOpen, setHighlightsOpen] = useState(true)
  const save = () => { setProfile(draft); setEditing(false) }
  const visiblePosts = tab === 'Photos' ? posts.filter((post) => post.type === 'image' || post.type === 'collage') : tab === 'Reels' ? posts.filter((post) => post.type === 'video') : posts
  return <div className="profile-page"><div className="profile-topbar"><button className="profile-back" onClick={() => navigate('home')} aria-label="Back to Home"><ChevronLeft size={24} /><span>Back</span></button><div className="profile-title"><strong>{profile.name}</strong><span><b>4</b> <ChevronDown size={14} /></span></div><div className="profile-top-actions"><button className="icon-button" onClick={() => { setDraft(profile); setEditing(true) }} aria-label="Edit profile"><Pencil size={17} /></button><button className="icon-button" onClick={() => navigate('search')} aria-label="Search"><Search size={17} /></button><button className="icon-button" aria-label="More profile options"><MoreHorizontal size={18} /></button></div></div><section className="profile-hero"><div className="profile-cover"><div className="profile-cover-copy"><strong>Isaac Nyongesa</strong><span>JavaScript Developer | Web Developer</span></div><button className="cover-camera" aria-label="Change cover photo"><CameraIcon size={17} /></button><div className="profile-glow" /></div><div className="profile-hero-content"><div className="profile-avatar-column"><div className="note-bubble">Share a note...<span /></div><div className="profile-avatar-wrap"><Avatar initials={profileInitials(profile)} tone="gold" size="xxl" /><button className="avatar-camera" aria-label="Change profile photo"><CameraIcon size={15} /></button></div></div><div className="profile-summary"><h2>{profile.name}</h2><strong className="profile-friend-count">{profile.friends || '2.3K'} friends · {profile.posts || '44'} posts</strong><p>{bioExpanded ? profile.bio : `${profile.bio.slice(0, 92)}${profile.bio.length > 92 ? '…' : ''}`} {profile.bio.length > 92 && <button className="inline-link" onClick={() => setBioExpanded((value) => !value)}>{bioExpanded ? 'See less' : 'See more'}</button>}</p><div className="profile-summary-icons"><span><BriefcaseBusiness size={14} /> JavaScript Developer</span><span><Bookmark size={14} /> {profile.location || 'Nyangwa girls'}</span></div></div><div className="profile-actions"><button className="primary-button"><Plus size={16} /> Add to story</button><button className="outline-button" onClick={() => { setDraft(profile); setEditing(true) }}><Pencil size={16} /> Edit profile</button></div></div><div className="profile-tabs">{['All', 'Photos', 'Reels'].map((item) => <button key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>{item}</button>)}</div></section><div className="profile-sections"><section className="profile-info-card"><div className="card-heading"><span>Personal details</span><button className="icon-button" aria-label="Edit personal details"><Pencil size={15} /></button></div><div className="profile-detail-list"><div><CalendarDays size={16} /><span><strong>July 28, 2003</strong><small>Birthday</small></span></div><div><Heart size={16} /><span><strong>In a relationship</strong><small>Relationship status</small></span></div><div><Globe2 size={16} /><span><strong>English · Swahili</strong><small>Languages</small></span></div></div></section><section className="profile-info-card"><div className="card-heading"><span>Work &amp; education</span><button className="icon-button" aria-label="Edit work and education"><Pencil size={15} /></button></div><div className="profile-detail-list"><div><BriefcaseBusiness size={16} /><span><strong>JavaScript Developer</strong><small>Twikky Studio · Current role</small></span></div><div><Bookmark size={16} /><span><strong>Nyangwa girls · AIC Kintuimet High School</strong><small>Education</small></span></div></div></section><section className="profile-info-card"><div className="card-heading"><span>Hobbies &amp; interests</span><button className="icon-button" aria-label="Edit hobbies"><Pencil size={15} /></button></div><div className="interest-pills"><span>Listening to Music</span><span>Books</span><span>TV shows</span><span>Building for the web</span></div></section><section className="profile-info-card"><div className="card-heading"><span>Friends <small className="seeded-label">10 sample profiles</small></span><button className="subtle-button">See all <ChevronRight size={14} /></button></div><div className="profile-friends-row">{seedFriends.slice(0, 7).map((friend) => <button key={friend.id} className="profile-friend" onClick={() => navigate('friends')}><span className="thread-avatar"><Avatar initials={friend.initials} tone={friend.tone} size="lg" />{friend.status === 'Online' && <i className="online-dot" />}</span><strong>{friend.name.split(' ')[0]}</strong><small>{friend.mutual}</small></button>)}</div></section><section className="profile-info-card profile-highlights"><button className="card-heading profile-collapse-button" onClick={() => setHighlightsOpen((value) => !value)}><span>Highlights</span>{highlightsOpen ? <ChevronDown size={17} /> : <ChevronRight size={17} />}</button>{highlightsOpen && <div className="highlight-row"><button className="highlight-add"><Plus size={20} /><strong>New highlight</strong><small>Save a favorite story</small></button><div className="highlight-empty">Your favorite moments will appear here.</div></div>}</section><section className="profile-posts"><div className="profile-posts-heading"><h3>Posts</h3><span>{tab} view</span></div><div className="profile-composer"><Avatar initials={profileInitials(profile)} tone="gold" size="md" /><span>Post a status update</span><button className="icon-button" aria-label="Add photo"><ImagePlus size={18} /></button></div><div className="profile-post-pills"><button><Video size={14} /> Reel</button><button><Gift size={14} /> Life Event</button><button><ImagePlus size={14} /> Photo</button></div>{visiblePosts.slice(0, 4).map((post) => <PostCard key={`profile-${post.id}`} post={post} updatePost={() => {}} />)}</section></div>{editing && <div className="edit-profile-card"><div className="card-heading"><span>Edit profile</span><button className="icon-button" onClick={() => setEditing(false)}><X size={17} /></button></div><Field label="Name" value={draft.name} onChange={(value) => setDraft({ ...draft, name: value })} /><Field label="Handle" value={draft.handle} onChange={(value) => setDraft({ ...draft, handle: value })} /><label className="field"><span>Bio</span><textarea value={draft.bio} onChange={(event) => setDraft({ ...draft, bio: event.target.value })} rows="3" /></label><button className="primary-button" onClick={save}>Save changes</button></div>}</div>
}

function SearchView({ navigate }) {
  const [query, setQuery] = useState('')
  const recent = ['Lagos Creatives', 'Sunday Run Club', 'Maya Nwosu', 'Twikky Studio']
  const results = [{ name: 'Lagos Creatives', type: 'Group', detail: '12.4k members · Design and culture' }, { name: 'Maya Nwosu', type: 'Person', detail: '@mayamakes · 7 mutual friends' }, { name: 'Twikky Studio', type: 'Page', detail: '3.8k followers · Product stories' }, { name: 'Sunday Run Club', type: 'Event', detail: 'This Sunday · Lekki park gate' }]
  const filtered = results.filter((result) => !query.trim() || `${result.name} ${result.type} ${result.detail}`.toLowerCase().includes(query.toLowerCase()))
  return <div className="single-column narrow-column"><div className="view-intro"><div><p className="eyebrow">Find your signal</p><h2>Search Twikky</h2><p className="muted">Explore people, groups, pages and conversations in your local preview space.</p></div></div><div className="search-box"><Search size={18} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search people, groups and pages" /></div><section className="search-section"><div className="card-heading"><span>Recent searches</span><button className="subtle-button">Clear</button></div><div className="search-chips">{recent.map((item) => <button key={item} onClick={() => setQuery(item)}><Search size={13} />{item}</button>)}</div></section><section className="search-section"><div className="card-heading"><span>{query ? 'Results' : 'Suggested for you'}</span><small className="seeded-label">sample results</small></div><div className="search-results">{filtered.map((result, index) => <button className="search-result" key={result.name} onClick={() => result.type === 'Group' ? navigate('groups') : result.type === 'Page' ? navigate('pages') : undefined}><Avatar initials={result.name.split(' ').map((part) => part[0]).join('').slice(0, 2)} tone={avatarPalette[index % avatarPalette.length]} size="md" /><span><strong>{result.name}</strong><small>{result.type} · {result.detail}</small></span><ChevronRight size={16} /></button>)}</div></section></div>
}

function UtilityView({ view, navigate }) {
  const content = {
    groups: { eyebrow: 'Find your people', title: 'Groups with a pulse.', copy: 'Gather around shared interests, neighbourhoods and the tiny obsessions that make a community feel alive.', icon: Users, cards: [{ name: 'Lagos Creatives', detail: '12.4k members · Design, culture and independent work', action: 'Join group' }, { name: 'Sunday Run Club', detail: '2.8k members · Friendly routes and weekly meetups', action: 'Join group' }, { name: 'Food & Stories', detail: '5.1k members · Recipes, memories and table talk', action: 'Join group' }, { name: 'Tech in Africa', detail: '8.7k members · Builders sharing what they are learning', action: 'Join group' }] },
    pages: { eyebrow: 'Follow what moves you', title: 'Pages worth a follow.', copy: 'A home for communities, creators and small brands building something thoughtful.', icon: LayoutGrid, cards: [{ name: 'Twikky Studio', detail: '3.8k followers · Product stories and community notes', action: 'Follow' }, { name: 'The Local Table', detail: '6.2k followers · Food, people and places in Lagos', action: 'Follow' }, { name: 'Everyday Lagos', detail: '14.7k followers · Small details from a big city', action: 'Follow' }, { name: 'Build Kindly', detail: '2.1k followers · Sustainable habits for creative teams', action: 'Follow' }] },
    events: { eyebrow: 'Make a plan', title: 'Events on your radar.', copy: 'See what is happening around your circle and save the moments you want to remember.', icon: Activity, cards: ['Saturday park walk', 'Open mic night', 'Creator coffee'] },
    saved: { eyebrow: 'Keep the good stuff', title: 'Saved posts.', copy: 'Your private shelf for ideas, stories and posts you want to come back to.', icon: Bookmark, cards: ['Three ways to make space', 'A slow Saturday', 'How to start a group'] },
    settings: { eyebrow: 'Make it yours', title: 'Settings.', copy: 'Control your account, notifications, privacy and the way Twikky feels on your devices.', icon: Settings, cards: ['Account preferences', 'Notifications', 'Privacy & safety'] },
    professional: { eyebrow: 'Build your signal', title: 'Professional mode.', copy: 'See the tools that will help you understand your audience and share with intention. Monetization is coming soon.', icon: BriefcaseBusiness, cards: ['Creator insights', 'Audience growth', 'Content tools'] }
  }[view]
  const Icon = content.icon
  return <div className="utility-page"><section className="utility-hero"><div className="utility-icon"><Icon size={27} /></div><p className="eyebrow">{content.eyebrow}</p><h2>{content.title}</h2><p>{content.copy}</p>{view === 'settings' && <button className="outline-button" onClick={() => navigate('profile')}><ShieldCheck size={16} /> Review profile</button>}</section>{(view === 'groups' || view === 'pages') && <div className="seeded-banner"><Sparkles size={15} /><span>Seeded preview spaces are clearly marked and can be replaced when real communities arrive.</span></div>}<div className="utility-cards">{content.cards.map((card, index) => { const item = typeof card === 'string' ? { name: card, detail: view === 'settings' ? 'Ready to configure when your account backend is connected.' : 'A thoughtfully designed space for your next conversation.', action: 'Open' } : card; return <article className="utility-card" key={item.name}><span>0{index + 1}</span><div><strong>{item.name}</strong><p>{item.detail}</p></div><button className="outline-button small-button">{item.action}</button><ChevronRight size={17} /></article> })}</div><div className="utility-note"><Sparkles size={17} /><span>These frontend spaces are ready for the next layer of Twikky.</span></div></div>
}
