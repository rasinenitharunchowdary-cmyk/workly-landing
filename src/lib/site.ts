export type SiteKey = 'workly' | 'violet' | 'bite'
export type SiteTheme = 'mint' | 'violet' | 'coral'

export type SiteConfig = {
  key: SiteKey
  brand: string
  theme: SiteTheme
  seoDescription: string
  auth: {
    loginTitle: string
    loginDescription: string
    signUpTitle: string
    signUpDescription: string
    quote: string
    quoteAttribution: string
    firstCardLabel: string
    firstCardValue: string
    secondCardLabel: string
    secondCardValue: string
  }
}

export const sites: Record<SiteKey, SiteConfig> = {
  workly: {
    key: 'workly',
    brand: 'Workly',
    theme: 'mint',
    seoDescription: 'Workly is a thoughtful job board for people looking for a kinder next step.',
    auth: {
      loginTitle: 'Welcome back to your next good thing.',
      loginDescription: 'Log in to keep your role matches, saved teams, and career momentum close.',
      signUpTitle: 'Make your next move feel right.',
      signUpDescription: 'Create your Workly profile and let thoughtful opportunities find you.',
      quote: 'The right role is more than a title. It is room to grow.',
      quoteAttribution: 'The Workly note to self',
      firstCardLabel: 'New role match',
      firstCardValue: 'Product Designer',
      secondCardLabel: 'Profile signal',
      secondCardValue: 'You are glowing',
    },
  },
  violet: {
    key: 'violet',
    brand: 'Violet',
    theme: 'violet',
    seoDescription: 'Violet is a beautifully simple digital money experience for real life.',
    auth: {
      loginTitle: 'Your money, with more calm.',
      loginDescription: 'Log in to see the spaces, habits, and good moves you are building with Violet.',
      signUpTitle: 'Start your calmer money story.',
      signUpDescription: 'Open your Violet account and make every next step feel a little clearer.',
      quote: 'Good money habits begin with a view that feels like yours.',
      quoteAttribution: 'The Violet note to self',
      firstCardLabel: 'This month',
      firstCardValue: 'A little clearer',
      secondCardLabel: 'Good move',
      secondCardValue: 'Keep going',
    },
  },
  bite: {
    key: 'bite',
    brand: 'Bite',
    theme: 'coral',
    seoDescription: 'Bite helps you find your next favourite meal from local places you will love.',
    auth: {
      loginTitle: 'Your next good meal is close.',
      loginDescription: 'Log in to pick up your saved cravings, local favourites, and easy reorders.',
      signUpTitle: 'Bring your favourites closer.',
      signUpDescription: 'Create your Bite account for the neighbourhood dishes that make your day better.',
      quote: 'The best orders are the ones that feel like they already know you.',
      quoteAttribution: 'The Bite note to self',
      firstCardLabel: 'Tonight’s favourite',
      firstCardValue: 'A comfort classic',
      secondCardLabel: 'Delivery mood',
      secondCardValue: 'Warm and easy',
    },
  },
}

const rawVariant = import.meta.env.VITE_SITE_VARIANT?.trim().toLowerCase()

export const standaloneSite = rawVariant && rawVariant in sites ? sites[rawVariant as SiteKey] : undefined
export const isStandaloneSite = Boolean(standaloneSite)

export const authSite = standaloneSite ?? sites.violet
