export const endpoints = {
  auth: {
    users: '/users',
    googleProfile: '/googleProfile',
  },
  events: {
    root: '/events',
  },
  teams: {
    root: '/teams',
  },
  profiles: {
    userProfiles: '/userProfiles',
  },
  chat: {
    messages: '/chatMessages',
  },
} as const
