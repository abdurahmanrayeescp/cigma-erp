import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react'
import { siteConfigApi } from '@/lib/api'

export interface NavChildItem {
  id: string
  label: string
  href: string
  visible?: boolean
}

export interface NavLinkItem {
  id: string
  label: string
  href?: string
  visible?: boolean
  children?: NavChildItem[]
}

export interface SiteBranding {
  schoolName: string
  shortName: string
  subtitle: string
  tagline: string
  established: string
  boardName: string
  boardFullName: string
  logoUrl: string
  phone1: string
  phone2: string
  whatsapp: string
  email: string
  address: string
  pinCode: string
  instagramHandle: string
  instagramUrl: string
  mapEmbedUrl: string
  academicYear: string
  admissionsOpen: boolean
  footerDescription: string
}

export interface SiteConfig {
  branding: SiteBranding
  navLinks: NavLinkItem[]
  home: {
    heroBadge: string
    heroTitlePrefix: string
    heroTitleHighlight: string
    heroTitleMiddle: string
    heroTitleEnd: string
    heroDescription: string
    heroBannerImage?: string
    stats: Array<{ value: string; label: string }>
    principalQuote: string
    principalName: string
    principalTitle: string
    ctaLabel: string
    ctaTitle: string
    ctaSubtitle: string
  }
  about: {
    heroTitle: string
    heroSubtitle: string
    vision: string
    missionPoints: string[]
    timeline: Array<{ year: string; title: string; desc: string }>
  }
  school: {
    principalName: string
    principalRole: string
    principalPhotoUrl?: string
    principalMessage: string[]
    managementName: string
    managementRole: string
    managementPhotoUrl?: string
    managementMessage: string[]
    facilities: Array<{ icon: string; title: string; desc: string; color: string; imageUrl?: string }>
  }
  admissions: {
    notice: string
    brochureUrl?: string
    applicationFormUrl?: string
  }
  more: {
    officeHours: Array<{ day: string; time: string }>
    careerPositions: Array<{ type: string; roles: string[] }>
    faqs: Array<{ category: string; items: Array<{ q: string; a: string }> }>
  }
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  branding: {
    schoolName: 'Creative International Academy',
    shortName: 'CIGMA',
    subtitle: "Creative Int'l Academy",
    tagline: 'Live for Humanity',
    established: 'June 2018',
    boardName: 'NIOS',
    boardFullName: 'National Institute of Open Schooling (NIOS)',
    logoUrl: '/logo.png',
    phone1: '+91 97467 70422',
    phone2: '+91 91881 10422',
    whatsapp: '919746770422',
    email: 'creativekidskannur@gmail.com',
    address: 'Thana, Kannur, Kerala, India',
    pinCode: '670012',
    instagramHandle: '@creativeintl',
    instagramUrl: 'https://instagram.com/creativeintl',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3899.0!2d75.377!3d11.869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDUyJzA4LjQiTiA3NcKwMjInMzcuMiJF!5e0!3m2!1sen!2sin!4v1234567890',
    academicYear: '2025–26',
    admissionsOpen: true,
    footerDescription: 'Creative International Academy — nurturing knowledgeable, righteous, and confident individuals through academic excellence and Islamic values.',
  },
  navLinks: [
    { id: 'home', label: 'Home', href: '/', visible: true, children: [] },
    { id: 'about', label: 'About', href: '/about', visible: true, children: [] },
    {
      id: 'school',
      label: 'School',
      href: '',
      visible: true,
      children: [
        { id: 'principal-message', label: 'Principal Message', href: '/principal-message', visible: true },
        { id: 'management-message', label: 'Management Message', href: '/management-message', visible: true },
        { id: 'academics', label: 'Academics', href: '/academics', visible: true },
        { id: 'facilities', label: 'Facilities', href: '/facilities', visible: true },
      ],
    },
    { id: 'gallery', label: 'Gallery', href: '/gallery', visible: true, children: [] },
    { id: 'news-events', label: 'News & Events', href: '/news-events', visible: true, children: [] },
    { id: 'admissions', label: 'Admissions', href: '/admissions', visible: true, children: [] },
    {
      id: 'more',
      label: 'More',
      href: '',
      visible: true,
      children: [
        { id: 'career', label: 'Career', href: '/career', visible: true },
        { id: 'downloads', label: 'Downloads', href: '/downloads', visible: true },
        { id: 'faq', label: 'FAQ', href: '/faq', visible: true },
        { id: 'contact', label: 'Contact', href: '/contact', visible: true },
      ],
    },
  ],
  home: {
    heroBadge: 'Est. June 2018 · Thana, Kannur, Kerala',
    heroTitlePrefix: 'Where',
    heroTitleHighlight: 'Academic Excellence',
    heroTitleMiddle: 'Meets',
    heroTitleEnd: 'Islamic Values',
    heroDescription: 'Creative International Academy has been providing quality academic and Islamic education since June 2018. We nurture confident, knowledgeable, and morally responsible students through modern education integrated with the Al-Kayyisah Islamic Course.',
    heroBannerImage: '',
    stats: [
      { value: '500+', label: 'Students Enrolled' },
      { value: '7+', label: 'Years of Excellence' },
      { value: '12', label: 'Grade Levels' },
      { value: '100%', label: 'Dedicated Faculty' },
    ],
    principalQuote: 'Our mission is to raise a generation that is deeply rooted in faith, excels in knowledge, and serves humanity with compassion and courage.',
    principalName: 'Mr. Rayees Hashim Nyzami',
    principalTitle: 'Principal, CIGMA',
    ctaLabel: '📣 Admissions Open',
    ctaTitle: 'Begin Your Journey with CIGMA',
    ctaSubtitle: 'Join our community of learners where academic excellence meets Islamic values. Applications for the 2025–26 academic year are now open.',
  },
  about: {
    heroTitle: 'About CIGMA',
    heroSubtitle: 'A story of faith, knowledge, and a commitment to shaping the future generation.',
    vision: 'To become a leading Islamic educational institution that nurtures knowledgeable, righteous, and confident individuals — by integrating academic excellence with authentic Islamic teachings — preparing students to contribute positively to society and be a mercy to humanity.',
    missionPoints: [
      'Providing quality academic education aligned with NIOS standards',
      'Offering comprehensive Islamic learning through the Al-Kayyisah Course',
      "Developing moral character rooted in Qur'an and Sunnah",
      'Fostering discipline, leadership, and self-confidence',
      'Building a safe, inspiring, and inclusive learning environment',
      'Empowering students to contribute positively to society',
    ],
    timeline: [
      { year: '2018', title: 'Foundation', desc: 'Creative International Girls Madrassa Academy was established in Thana, Kannur, Kerala, with a vision of integrating quality education with authentic Islamic values.' },
      { year: '2019', title: 'NIOS Affiliation', desc: 'Received affiliation with the National Institute of Open Schooling (NIOS), enabling students to pursue recognized board examinations.' },
      { year: '2020', title: 'Al-Kayyisah Launch', desc: 'Introduced the Al-Kayyisah Islamic Course as a core curriculum component, integrating Islamic studies alongside regular academics.' },
      { year: '2022', title: 'Expansion', desc: "Extended the school's capacity with new classrooms, a library, and dedicated facilities for both academic and Islamic learning." },
      { year: '2024', title: 'Higher Secondary', desc: 'Launched Higher Secondary (Grade 11–12) program for girls, completing the full educational journey from Prep to Plus Two.' },
      { year: '2025', title: 'Today', desc: 'CIGMA continues to grow as a leading Islamic educational institution in Kerala, nurturing hundreds of students across all levels.' },
    ],
  },
  school: {
    principalName: 'Mr. Rayees Hashim Nyzami',
    principalRole: 'Principal — Creative International Girls Madrassa Academy',
    principalPhotoUrl: '',
    principalMessage: [],
    managementName: 'Mr. Rayees Hashim Nyzami',
    managementRole: 'Founder & Principal',
    managementPhotoUrl: '',
    managementMessage: [],
    facilities: [],
  },
  admissions: {
    notice: 'Applications for Academic Year 2025–26 are now open for Prep-1 to Higher Secondary.',
    brochureUrl: '',
    applicationFormUrl: '',
  },
  more: {
    officeHours: [
      { day: 'Monday – Friday', time: '9:00 AM – 4:00 PM' },
      { day: 'Saturday', time: '9:00 AM – 12:00 PM' },
      { day: 'Sunday', time: 'Closed' },
    ],
    careerPositions: [],
    faqs: [],
  },
}

interface SiteConfigContextValue {
  config: SiteConfig
  isLoading: boolean
  refreshConfig: () => Promise<void>
  setLocalConfig: (next: SiteConfig) => void
}

const SiteConfigContext = createContext<SiteConfigContextValue>({
  config: DEFAULT_SITE_CONFIG,
  isLoading: false,
  refreshConfig: async () => {},
  setLocalConfig: () => {},
})

export function SiteConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG)
  const [isLoading, setIsLoading] = useState(true)

  const refreshConfig = useCallback(async () => {
    try {
      const res = await siteConfigApi.get()
      if (res?.data) {
        setConfig({
          branding: { ...DEFAULT_SITE_CONFIG.branding, ...(res.data.branding || {}) },
          navLinks: Array.isArray(res.data.navLinks) && res.data.navLinks.length > 0 ? res.data.navLinks : DEFAULT_SITE_CONFIG.navLinks,
          home: { ...DEFAULT_SITE_CONFIG.home, ...(res.data.home || {}) },
          about: { ...DEFAULT_SITE_CONFIG.about, ...(res.data.about || {}) },
          school: { ...DEFAULT_SITE_CONFIG.school, ...(res.data.school || {}) },
          admissions: { ...DEFAULT_SITE_CONFIG.admissions, ...(res.data.admissions || {}) },
          more: { ...DEFAULT_SITE_CONFIG.more, ...(res.data.more || {}) },
        })
      }
    } catch {
      // Keep defaults gracefully if offline
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshConfig()
  }, [refreshConfig])

  return (
    <SiteConfigContext.Provider value={{ config, isLoading, refreshConfig, setLocalConfig: setConfig }}>
      {children}
    </SiteConfigContext.Provider>
  )
}

export function useSiteConfig() {
  return useContext(SiteConfigContext)
}
