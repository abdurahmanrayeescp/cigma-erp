import express from 'express'
import { SiteConfig } from '../models/index.js'
import { protect } from '../middleware/auth.js'
import { adminOnly } from '../middleware/authorize.js'

const router = express.Router()

export const DEFAULT_SITE_CONFIG = {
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
    principalMessage: [
      'Assalamu Alaikum wa Rahmatullahi wa Barakatuh,',
      'It is with immense gratitude to Allah (SWT) and deep pride that I welcome you to Creative International Girls Madrassa Academy (CIGMA). Since our establishment in June 2018, we have been steadfast in our commitment to nurturing young minds that are not only academically accomplished but also deeply rooted in Islamic faith and character.',
      "At CIGMA, we believe that true education is a harmony of the mind, heart, and soul. Our academic programs, aligned with the National Institute of Open Schooling (NIOS), provide students with the knowledge and skills they need to excel in the modern world. Simultaneously, our Al-Kayyisah Islamic Course ensures that students are grounded in the authentic teachings of the Qur'an and Sunnah — guiding them towards righteousness, integrity, and purpose.",
      "We welcome boys up to Grade 7 and girls all the way through Higher Secondary (Plus Two) — because we are committed to providing every student with a complete, quality education that prepares them for life's challenges with both wisdom and faith.",
      'To our students: you are the reason we are here. Approach every lesson with curiosity, every challenge with patience, and every day with gratitude to Allah. Strive not just for grades, but for character. Be not just knowledgeable, but wise. Be not just successful, but righteous.',
      'To our parents: your trust in us is a sacred responsibility we carry with honor. We pledge to be your partners in raising the next generation of compassionate, knowledgeable, and morally responsible leaders.',
      'May Allah bless our students, our teachers, our families, and our entire school community. May He guide us all on the path of knowledge, righteousness, and service to humanity.',
    ],
    managementName: 'Mr. Rayees Hashim Nyzami',
    managementRole: 'Founder & Principal',
    managementPhotoUrl: '',
    managementMessage: [
      'In the name of Allah, the Most Gracious, the Most Merciful.',
      'When I founded Creative International Girls Madrassa Academy in 2018, I had one vision: to create a place where the next generation could grow — not merely as scholars or professionals, but as complete human beings, anchored in faith, driven by knowledge, and devoted to serving humanity.',
      'The world needs leaders who are not just skilled, but righteous. It needs individuals who carry their knowledge with humility and their success with gratitude. That is precisely what CIGMA was built to produce.',
      'We integrate world-class academics with authentic Islamic education through our Al-Kayyisah Course — because we believe that no education is complete without both Deen and Dunya. Boys are welcomed until Grade 7, and girls are guided through their entire journey up to Higher Secondary — because every student deserves the opportunity to reach their full potential.',
      'To every student who walks through our doors: you carry the hopes of your family and the trust of Allah. Learn, grow, serve, and never forget — your education is not just for you, but for the humanity you will one day serve.',
      'May Allah accept our efforts and make CIGMA a source of light, knowledge, and goodness for generations to come.',
    ],
    facilities: [
      { icon: '🏫', title: 'Modern Classrooms', desc: 'Well-ventilated, spacious classrooms equipped with modern teaching aids and comfortable seating designed for optimal learning.', color: 'from-blue-400 to-indigo-500', imageUrl: '' },
      { icon: '📚', title: 'Library', desc: 'A well-stocked library with academic textbooks, reference books, Islamic literature, and reading materials for all age groups.', color: 'from-emerald-400 to-forest-500', imageUrl: '' },
      { icon: '💻', title: 'Computer Lab', desc: 'A dedicated computer laboratory enabling digital literacy and technology education as part of modern academic preparation.', color: 'from-violet-400 to-purple-500', imageUrl: '' },
      { icon: '🕌', title: 'Prayer Hall (Musalla)', desc: 'A dedicated prayer space for daily Salah, ensuring students practice their faith as part of their school routine.', color: 'from-maroon-500 to-amber-500', imageUrl: '' },
      { icon: '🏃', title: 'Sports Grounds', desc: 'Outdoor activity space for physical education, sports events, and recreational activities promoting health and teamwork.', color: 'from-orange-400 to-red-500', imageUrl: '' },
      { icon: '🔬', title: 'Science Lab', desc: 'Equipped laboratory facilities supporting practical science education with hands-on experiments for middle and high school students.', color: 'from-cyan-400 to-blue-500', imageUrl: '' },
      { icon: '🎨', title: 'Art Room', desc: "A creative space for art, craft, and cultural activities, nurturing students' creativity and artistic expression.", color: 'from-pink-400 to-rose-500', imageUrl: '' },
      { icon: '🚌', title: 'Safe Campus', desc: 'A secure, monitored campus environment with controlled access ensuring the safety and well-being of all students.', color: 'from-forest-400 to-green-500', imageUrl: '' },
    ],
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
    careerPositions: [
      { type: 'Teaching', roles: ['Islamic Studies Teacher', 'English Teacher', 'Mathematics Teacher', 'Science Teacher', 'Social Studies Teacher', 'Malayalam Teacher', 'Hindi Teacher', 'Computer Teacher', 'Art & Craft Teacher', 'Physical Education Teacher'] },
      { type: 'Non-Teaching', roles: ['Administrative Officer', 'Office Assistant', 'Librarian', 'Lab Technician', 'Security Staff', 'Peon / Support Staff'] },
    ],
    faqs: [
      {
        category: 'Admissions',
        items: [
          { q: 'What grades does CIGMA offer?', a: 'CIGMA offers education from Prep-1 through Higher Secondary (Grade 11–12). Boys are admitted up to Grade 7, and girls are admitted up to Higher Secondary (Plus Two).' },
          { q: 'When do admissions open?', a: 'Admissions typically open in March–April for the new academic year starting June. Please check our News & Events page or contact us for the latest schedule.' },
          { q: 'What documents are required for admission?', a: "You will need the student's birth certificate, previous school records (Transfer Certificate if applicable), passport-size photographs, and Aadhar card of student and parent/guardian." },
          { q: 'Is there an admission test?', a: 'Depending on the grade level, there may be a basic assessment or interaction. Please contact us for grade-specific admission requirements.' },
        ],
      },
      {
        category: 'Academics',
        items: [
          { q: 'Which board is CIGMA affiliated with?', a: "CIGMA is affiliated with the National Institute of Open Schooling (NIOS) — one of India's most reputed open schooling systems, recognized nationwide." },
          { q: 'What is the Al-Kayyisah Islamic Course?', a: "The Al-Kayyisah Islamic Course is our comprehensive Islamic curriculum taught alongside regular academics. It covers Quranic studies, Tajweed, Hadith, Islamic history, and character development based on the Qur'an and Sunnah." },
          { q: 'Is Islamic education compulsory?', a: 'Yes, the Al-Kayyisah Islamic Course is an integral part of our curriculum. It runs alongside regular academic subjects and is designed to complement, not interfere with, academic learning.' },
          { q: 'What subjects are offered at the Higher Secondary level?', a: 'Higher Secondary programs follow NIOS curriculum. Please contact us or visit our Academics page for the current subject combination options available.' },
        ],
      },
      {
        category: 'Islamic Course',
        items: [
          { q: 'Do I need prior Islamic knowledge to join?', a: 'No prior knowledge is required. The Al-Kayyisah course is structured for all levels, starting from basic Islamic fundamentals.' },
          { q: 'Is there a certificate for the Islamic course?', a: 'Yes, students who complete the Al-Kayyisah Islamic Course receive a certificate from CIGMA upon successful completion.' },
        ],
      },
      {
        category: 'Fees',
        items: [
          { q: 'What are the school fees?', a: 'Fee structures vary by grade level. Please contact our office at +91 97467 70422 or email us at creativekidskannur@gmail.com for the current fee schedule.' },
          { q: 'Are there any scholarships or fee concessions?', a: 'CIGMA believes education should be accessible. We evaluate concession requests on a case-by-case basis. Please contact the office to discuss your situation.' },
        ],
      },
      {
        category: 'General',
        items: [
          { q: 'Where is CIGMA located?', a: 'CIGMA is located in Thana, Kannur, Kerala, India. You can reach us at +91 97467 70422 or +91 91881 10422.' },
          { q: 'What are the school hours?', a: 'Please contact our office for the current timetable and school hours, as schedules may vary by grade and academic calendar.' },
          { q: 'Is CIGMA a girls-only school?', a: 'CIGMA accepts both boys and girls. Boys are admitted from Prep-1 up to Grade 7, and girls are admitted all the way through Higher Secondary (Plus Two).' },
        ],
      },
    ],
  },
}

function mergeConfig(doc) {
  if (!doc) return DEFAULT_SITE_CONFIG
  return {
    branding: { ...DEFAULT_SITE_CONFIG.branding, ...(doc.branding || {}) },
    navLinks: Array.isArray(doc.navLinks) && doc.navLinks.length > 0 ? doc.navLinks : DEFAULT_SITE_CONFIG.navLinks,
    home: { ...DEFAULT_SITE_CONFIG.home, ...(doc.home || {}) },
    about: { ...DEFAULT_SITE_CONFIG.about, ...(doc.about || {}) },
    school: { ...DEFAULT_SITE_CONFIG.school, ...(doc.school || {}) },
    admissions: { ...DEFAULT_SITE_CONFIG.admissions, ...(doc.admissions || {}) },
    more: { ...DEFAULT_SITE_CONFIG.more, ...(doc.more || {}) },
    updatedAt: doc.updatedAt,
  }
}

// GET /api/site-config — public
router.get('/', async (_req, res) => {
  try {
    const doc = await SiteConfig.findOne({ key: 'main' }).lean()
    res.json({ success: true, data: mergeConfig(doc) })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

// PUT /api/site-config — admin: update any section(s)
router.put('/', protect, adminOnly, async (req, res) => {
  try {
    const { branding, navLinks, home, about, school, admissions, more } = req.body
    const existing = await SiteConfig.findOne({ key: 'main' }).lean()
    const current = mergeConfig(existing)

    const next = {
      key: 'main',
      branding: branding !== undefined ? { ...current.branding, ...branding } : current.branding,
      navLinks: Array.isArray(navLinks) ? navLinks : current.navLinks,
      home: home !== undefined ? { ...current.home, ...home } : current.home,
      about: about !== undefined ? { ...current.about, ...about } : current.about,
      school: school !== undefined ? { ...current.school, ...school } : current.school,
      admissions: admissions !== undefined ? { ...current.admissions, ...admissions } : current.admissions,
      more: more !== undefined ? { ...current.more, ...more } : current.more,
      updatedBy: req.user.id,
    }

    const updated = await SiteConfig.findOneAndUpdate(
      { key: 'main' },
      { $set: next },
      { upsert: true, new: true, lean: true }
    )

    res.json({ success: true, message: 'Website settings saved successfully', data: mergeConfig(updated) })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

// POST /api/site-config/reset — admin: reset to defaults
router.post('/reset', protect, adminOnly, async (req, res) => {
  try {
    const updated = await SiteConfig.findOneAndUpdate(
      { key: 'main' },
      { $set: { ...DEFAULT_SITE_CONFIG, key: 'main', updatedBy: req.user.id } },
      { upsert: true, new: true, lean: true }
    )
    res.json({ success: true, message: 'Website settings reset to defaults', data: mergeConfig(updated) })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

export default router
