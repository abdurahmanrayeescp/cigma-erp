import { useEffect, useState } from 'react'
import {
  Globe, Save, RotateCcw, Plus, Trash2, ArrowUp, ArrowDown,
  Eye, EyeOff, Menu, Home, School, Image as ImageIcon, Newspaper,
  Download, ClipboardList, HelpCircle, Loader2, ExternalLink,
} from 'lucide-react'
import { useSiteConfig, type SiteConfig, type NavLinkItem } from '@/context/SiteConfigContext'
import { siteConfigApi } from '@/lib/api'
import FileUploadInput from '@/components/portal/FileUploadInput'
import { GalleryTab, NewsTab, DownloadsTab } from '@/components/portal/website/MediaContentTabs'
import { InquiriesTab, ApplicationsTab } from '@/components/portal/website/SubmissionsTabs'
import toast from 'react-hot-toast'

type TabId =
  | 'branding'
  | 'navigation'
  | 'home-about'
  | 'school'
  | 'gallery'
  | 'news'
  | 'downloads'
  | 'admissions-more'
  | 'submissions'

const TABS: Array<{ id: TabId; label: string; icon: React.ElementType }> = [
  { id: 'branding', label: 'Branding & Settings', icon: Globe },
  { id: 'navigation', label: 'Navigation Menu', icon: Menu },
  { id: 'home-about', label: 'Home & About', icon: Home },
  { id: 'school', label: 'School Pages', icon: School },
  { id: 'gallery', label: 'Gallery Uploads', icon: ImageIcon },
  { id: 'news', label: 'News & Events', icon: Newspaper },
  { id: 'downloads', label: 'Downloads', icon: Download },
  { id: 'admissions-more', label: 'Admissions & More', icon: HelpCircle },
  { id: 'submissions', label: 'Inquiries & Jobs', icon: ClipboardList },
]

const inputCls =
  'w-full text-sm rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-navy-950 dark:text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-maroon-500'
const labelCls = 'block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1'
const cardCls =
  'bg-white dark:bg-navy-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/5 space-y-4'

export default function AdminWebsitePage() {
  const { config, setLocalConfig } = useSiteConfig()
  const [activeTab, setActiveTab] = useState<TabId>('branding')
  const [draft, setDraft] = useState<SiteConfig>(config)
  const [saving, setSaving] = useState(false)
  const [resetting, setResetting] = useState(false)
  const [subView, setSubView] = useState<'inquiries' | 'applications'>('inquiries')

  useEffect(() => {
    setDraft(config)
  }, [config])

  const saveConfig = async (sections?: Partial<SiteConfig>) => {
    setSaving(true)
    try {
      const payload = sections || {
        branding: draft.branding,
        navLinks: draft.navLinks,
        home: draft.home,
        about: draft.about,
        school: draft.school,
        admissions: draft.admissions,
        more: draft.more,
      }
      const res = await siteConfigApi.update(payload)
      if (res?.data) {
        setLocalConfig(res.data)
        setDraft(res.data)
      }
      toast.success('Website changes saved and live!')
    } catch (err: any) {
      toast.error(err?.message || 'Failed to save changes')
    } finally {
      setSaving(false)
    }
  }

  const handleReset = async () => {
    if (!confirm('Reset all website text, navigation, and settings back to defaults? (Uploaded Gallery, News, and Downloads will NOT be deleted.)')) return
    setResetting(true)
    try {
      const res = await siteConfigApi.reset()
      if (res?.data) {
        setLocalConfig(res.data)
        setDraft(res.data)
      }
      toast.success('Reset to defaults')
    } catch (err: any) {
      toast.error(err?.message || 'Reset failed')
    } finally {
      setResetting(false)
    }
  }

  // Helpers for nav editing
  const updateNavLink = (idx: number, patch: Partial<NavLinkItem>) => {
    setDraft((prev) => {
      const next = [...prev.navLinks]
      next[idx] = { ...next[idx], ...patch }
      return { ...prev, navLinks: next }
    })
  }

  const moveNavLink = (idx: number, dir: -1 | 1) => {
    setDraft((prev) => {
      const next = [...prev.navLinks]
      const target = idx + dir
      if (target < 0 || target >= next.length) return prev
      const [item] = next.splice(idx, 1)
      next.splice(target, 0, item)
      return { ...prev, navLinks: next }
    })
  }

  const addNavLink = (isDropdown: boolean) => {
    const newItem: NavLinkItem = {
      id: `link-${Date.now()}`,
      label: isDropdown ? 'New Dropdown' : 'New Page',
      href: isDropdown ? '' : '/',
      visible: true,
      children: isDropdown ? [{ id: `sub-${Date.now()}`, label: 'Sub Link', href: '/about', visible: true }] : [],
    }
    setDraft((prev) => ({ ...prev, navLinks: [...prev.navLinks, newItem] }))
  }

  const showSaveBar = !['gallery', 'news', 'downloads', 'submissions'].includes(activeTab)

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold dark:text-white flex items-center gap-2">
            <Globe className="w-6 h-6 text-maroon-600" />
            Website Manager
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Edit navigation links, page content, upload photos & documents, and manage public site settings.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-gray-300 dark:border-white/10 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/5"
          >
            <ExternalLink className="w-3.5 h-3.5" /> View Live Site
          </a>
          {showSaveBar && (
            <>
              <button
                onClick={handleReset}
                disabled={resetting}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-gray-300 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button
                onClick={() => saveConfig()}
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-maroon-600 hover:bg-maroon-700 disabled:bg-maroon-400 text-white shadow-sm"
              >
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                Save Changes
              </button>
            </>
          )}
        </div>
      </div>

      {/* Tab Bar */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-gray-200 dark:border-white/10">
        {TABS.map((tab) => {
          const Icon = tab.icon
          const active = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                active
                  ? 'bg-maroon-600 text-white shadow-sm'
                  : 'bg-white dark:bg-navy-900 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10 hover:border-maroon-500/40'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* ── TAB: BRANDING & SETTINGS ── */}
      {activeTab === 'branding' && (
        <div className="space-y-6">
          <div className={cardCls}>
            <h3 className="text-sm font-bold dark:text-white">School Identity & Logo</h3>
            <FileUploadInput
              label="Website Logo"
              value={draft.branding.logoUrl}
              folder="branding"
              type="image"
              onChange={(url) => setDraft({ ...draft, branding: { ...draft.branding, logoUrl: url } })}
              helperText="Upload a PNG/JPG/SVG logo or keep /logo.png"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className={labelCls}>School Full Name</label>
                <input value={draft.branding.schoolName} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, schoolName: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Short Name (Navbar)</label>
                <input value={draft.branding.shortName} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, shortName: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Subtitle (Navbar)</label>
                <input value={draft.branding.subtitle} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, subtitle: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Tagline</label>
                <input value={draft.branding.tagline} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, tagline: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Established</label>
                <input value={draft.branding.established} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, established: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Academic Year</label>
                <input value={draft.branding.academicYear} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, academicYear: e.target.value } })} className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Footer Description</label>
              <textarea rows={2} value={draft.branding.footerDescription} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, footerDescription: e.target.value } })} className={inputCls} />
            </div>
            <label className="flex items-center gap-3 text-xs font-semibold dark:text-gray-200 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={draft.branding.admissionsOpen}
                onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, admissionsOpen: e.target.checked } })}
                className="rounded text-maroon-600 focus:ring-maroon-500"
              />
              Admissions Open Banner Enabled
            </label>
          </div>

          <div className={cardCls}>
            <h3 className="text-sm font-bold dark:text-white">Contact Info, Board & Social Links</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className={labelCls}>Phone 1</label>
                <input value={draft.branding.phone1} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, phone1: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Phone 2</label>
                <input value={draft.branding.phone2} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, phone2: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>WhatsApp Number (digits only)</label>
                <input value={draft.branding.whatsapp} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, whatsapp: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Email</label>
                <input value={draft.branding.email} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, email: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Address</label>
                <input value={draft.branding.address} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, address: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Pin Code</label>
                <input value={draft.branding.pinCode} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, pinCode: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Instagram Handle</label>
                <input value={draft.branding.instagramHandle} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, instagramHandle: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Instagram URL</label>
                <input value={draft.branding.instagramUrl} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, instagramUrl: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Board Short Name</label>
                <input value={draft.branding.boardName} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, boardName: e.target.value } })} className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Board Full Name</label>
              <input value={draft.branding.boardFullName} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, boardFullName: e.target.value } })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Google Maps Embed URL</label>
              <input value={draft.branding.mapEmbedUrl} onChange={(e) => setDraft({ ...draft, branding: { ...draft.branding, mapEmbedUrl: e.target.value } })} className={inputCls} />
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: NAVIGATION MENU ── */}
      {activeTab === 'navigation' && (
        <div className={cardCls}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold dark:text-white">Header Navigation Bar</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Rename, reorder, hide, or add links and dropdown items (Home, About, School, Gallery, News & Events, Admissions, More).
              </p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => addNavLink(false)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-100 dark:bg-white/10 dark:text-white hover:bg-gray-200">
                <Plus className="w-3.5 h-3.5" /> Add Link
              </button>
              <button onClick={() => addNavLink(true)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-maroon-600/10 text-maroon-600 hover:bg-maroon-600/20">
                <Plus className="w-3.5 h-3.5" /> Add Dropdown
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {draft.navLinks.map((link, idx) => (
              <div key={link.id || idx} className="rounded-xl border border-gray-200 dark:border-white/10 p-4 bg-gray-50/70 dark:bg-navy-950/60 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    value={link.label}
                    onChange={(e) => updateNavLink(idx, { label: e.target.value })}
                    className="flex-1 min-w-[140px] text-sm font-semibold rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-navy-900 dark:text-white px-3 py-1.5"
                    placeholder="Label"
                  />
                  {(!link.children || link.children.length === 0) && (
                    <input
                      value={link.href || ''}
                      onChange={(e) => updateNavLink(idx, { href: e.target.value })}
                      className="flex-1 min-w-[160px] text-xs rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-navy-900 dark:text-white px-3 py-2"
                      placeholder="/path"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => updateNavLink(idx, { visible: link.visible === false ? true : false })}
                    className={`p-2 rounded-lg border ${link.visible === false ? 'border-amber-300 text-amber-600 bg-amber-50 dark:bg-amber-500/10' : 'border-gray-200 dark:border-white/10 text-emerald-600'}`}
                    title={link.visible === false ? 'Hidden — click to show' : 'Visible — click to hide'}
                  >
                    {link.visible === false ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button type="button" onClick={() => moveNavLink(idx, -1)} className="p-2 rounded-lg border border-gray-200 dark:border-white/10 text-gray-500 hover:bg-gray-200 dark:hover:bg-white/10" title="Move left/up">
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button type="button" onClick={() => moveNavLink(idx, 1)} className="p-2 rounded-lg border border-gray-200 dark:border-white/10 text-gray-500 hover:bg-gray-200 dark:hover:bg-white/10" title="Move right/down">
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraft((prev) => ({ ...prev, navLinks: prev.navLinks.filter((_, i) => i !== idx) }))}
                    className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Dropdown children */}
                {link.children && link.children.length > 0 && (
                  <div className="pl-4 border-l-2 border-maroon-500/30 space-y-2">
                    <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Dropdown Items</p>
                    {link.children.map((child, cIdx) => (
                      <div key={child.id || cIdx} className="flex flex-wrap items-center gap-2">
                        <input
                          value={child.label}
                          onChange={(e) => {
                            const nextChildren = [...(link.children || [])]
                            nextChildren[cIdx] = { ...child, label: e.target.value }
                            updateNavLink(idx, { children: nextChildren })
                          }}
                          className="flex-1 min-w-[140px] text-xs rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-navy-900 dark:text-white px-3 py-1.5"
                          placeholder="Child label"
                        />
                        <input
                          value={child.href}
                          onChange={(e) => {
                            const nextChildren = [...(link.children || [])]
                            nextChildren[cIdx] = { ...child, href: e.target.value }
                            updateNavLink(idx, { children: nextChildren })
                          }}
                          className="flex-1 min-w-[160px] text-xs rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-navy-900 dark:text-white px-3 py-1.5"
                          placeholder="/route"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const nextChildren = [...(link.children || [])]
                            nextChildren[cIdx] = { ...child, visible: child.visible === false ? true : false }
                            updateNavLink(idx, { children: nextChildren })
                          }}
                          className={`p-1.5 rounded-lg border ${child.visible === false ? 'border-amber-300 text-amber-600' : 'border-gray-200 dark:border-white/10 text-emerald-600'}`}
                        >
                          {child.visible === false ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const nextChildren = (link.children || []).filter((_, i) => i !== cIdx)
                            updateNavLink(idx, { children: nextChildren })
                          }}
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        const nextChildren = [...(link.children || []), { id: `sub-${Date.now()}`, label: 'New Item', href: '/about', visible: true }]
                        updateNavLink(idx, { children: nextChildren })
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-maroon-600 hover:underline pt-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Dropdown Item
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── TAB: HOME & ABOUT ── */}
      {activeTab === 'home-about' && (
        <div className="space-y-6">
          <div className={cardCls}>
            <h3 className="text-sm font-bold dark:text-white">Home Hero Section</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Hero Badge</label>
                <input value={draft.home.heroBadge} onChange={(e) => setDraft({ ...draft, home: { ...draft.home, heroBadge: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Title Highlight (maroon gradient)</label>
                <input value={draft.home.heroTitleHighlight} onChange={(e) => setDraft({ ...draft, home: { ...draft.home, heroTitleHighlight: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Title Prefix</label>
                <input value={draft.home.heroTitlePrefix} onChange={(e) => setDraft({ ...draft, home: { ...draft.home, heroTitlePrefix: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Title Ending</label>
                <input value={draft.home.heroTitleEnd} onChange={(e) => setDraft({ ...draft, home: { ...draft.home, heroTitleEnd: e.target.value } })} className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Hero Description</label>
              <textarea rows={3} value={draft.home.heroDescription} onChange={(e) => setDraft({ ...draft, home: { ...draft.home, heroDescription: e.target.value } })} className={inputCls} />
            </div>
            <FileUploadInput
              label="Optional Hero Background Banner Image"
              value={draft.home.heroBannerImage || ''}
              folder="home"
              type="image"
              onChange={(url) => setDraft({ ...draft, home: { ...draft.home, heroBannerImage: url } })}
            />
          </div>

          <div className={cardCls}>
            <h3 className="text-sm font-bold dark:text-white">Home Stats Bar</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {draft.home.stats.map((st, idx) => (
                <div key={idx} className="p-3 rounded-xl border border-gray-200 dark:border-white/10 space-y-2">
                  <input
                    value={st.value}
                    onChange={(e) => {
                      const stats = [...draft.home.stats]
                      stats[idx] = { ...st, value: e.target.value }
                      setDraft({ ...draft, home: { ...draft.home, stats } })
                    }}
                    className={inputCls}
                    placeholder="500+"
                  />
                  <input
                    value={st.label}
                    onChange={(e) => {
                      const stats = [...draft.home.stats]
                      stats[idx] = { ...st, label: e.target.value }
                      setDraft({ ...draft, home: { ...draft.home, stats } })
                    }}
                    className={inputCls}
                    placeholder="Label"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className={cardCls}>
            <h3 className="text-sm font-bold dark:text-white">Principal Preview & Admissions CTA (Home Page)</h3>
            <div>
              <label className={labelCls}>Principal Quote</label>
              <textarea rows={2} value={draft.home.principalQuote} onChange={(e) => setDraft({ ...draft, home: { ...draft.home, principalQuote: e.target.value } })} className={inputCls} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className={labelCls}>CTA Label</label>
                <input value={draft.home.ctaLabel} onChange={(e) => setDraft({ ...draft, home: { ...draft.home, ctaLabel: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>CTA Title</label>
                <input value={draft.home.ctaTitle} onChange={(e) => setDraft({ ...draft, home: { ...draft.home, ctaTitle: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>CTA Subtitle</label>
                <input value={draft.home.ctaSubtitle} onChange={(e) => setDraft({ ...draft, home: { ...draft.home, ctaSubtitle: e.target.value } })} className={inputCls} />
              </div>
            </div>
          </div>

          <div className={cardCls}>
            <h3 className="text-sm font-bold dark:text-white">About Page — Vision & Mission</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Hero Title</label>
                <input value={draft.about.heroTitle} onChange={(e) => setDraft({ ...draft, about: { ...draft.about, heroTitle: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Hero Subtitle</label>
                <input value={draft.about.heroSubtitle} onChange={(e) => setDraft({ ...draft, about: { ...draft.about, heroSubtitle: e.target.value } })} className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Vision Statement</label>
              <textarea rows={3} value={draft.about.vision} onChange={(e) => setDraft({ ...draft, about: { ...draft.about, vision: e.target.value } })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Mission Points (one per line)</label>
              <textarea
                rows={5}
                value={draft.about.missionPoints.join('\n')}
                onChange={(e) => setDraft({ ...draft, about: { ...draft.about, missionPoints: e.target.value.split('\n').filter(Boolean) } })}
                className={inputCls}
              />
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: SCHOOL PAGES ── */}
      {activeTab === 'school' && (
        <div className="space-y-6">
          <div className={cardCls}>
            <h3 className="text-sm font-bold dark:text-white">Principal's Message</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Principal Name</label>
                <input value={draft.school.principalName} onChange={(e) => setDraft({ ...draft, school: { ...draft.school, principalName: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Principal Role / Title</label>
                <input value={draft.school.principalRole} onChange={(e) => setDraft({ ...draft, school: { ...draft.school, principalRole: e.target.value } })} className={inputCls} />
              </div>
            </div>
            <FileUploadInput
              label="Principal Photo"
              value={draft.school.principalPhotoUrl || ''}
              folder="school"
              type="image"
              onChange={(url) => setDraft({ ...draft, school: { ...draft.school, principalPhotoUrl: url } })}
            />
            <div>
              <label className={labelCls}>Message Paragraphs (separate paragraphs with blank line)</label>
              <textarea
                rows={6}
                value={(draft.school.principalMessage || []).join('\n\n')}
                onChange={(e) => setDraft({
                  ...draft,
                  school: { ...draft.school, principalMessage: e.target.value.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) },
                })}
                className={inputCls}
              />
            </div>
          </div>

          <div className={cardCls}>
            <h3 className="text-sm font-bold dark:text-white">Management Message</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Name</label>
                <input value={draft.school.managementName} onChange={(e) => setDraft({ ...draft, school: { ...draft.school, managementName: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Role / Title</label>
                <input value={draft.school.managementRole} onChange={(e) => setDraft({ ...draft, school: { ...draft.school, managementRole: e.target.value } })} className={inputCls} />
              </div>
            </div>
            <FileUploadInput
              label="Management Photo"
              value={draft.school.managementPhotoUrl || ''}
              folder="school"
              type="image"
              onChange={(url) => setDraft({ ...draft, school: { ...draft.school, managementPhotoUrl: url } })}
            />
            <div>
              <label className={labelCls}>Message Paragraphs (separate paragraphs with blank line)</label>
              <textarea
                rows={6}
                value={(draft.school.managementMessage || []).join('\n\n')}
                onChange={(e) => setDraft({
                  ...draft,
                  school: { ...draft.school, managementMessage: e.target.value.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) },
                })}
                className={inputCls}
              />
            </div>
          </div>

          <div className={cardCls}>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold dark:text-white">Facilities ({draft.school.facilities.length})</h3>
              <button
                type="button"
                onClick={() => setDraft({
                  ...draft,
                  school: {
                    ...draft.school,
                    facilities: [...draft.school.facilities, { icon: '🏫', title: 'New Facility', desc: 'Description', color: 'from-blue-400 to-indigo-500', imageUrl: '' }],
                  },
                })}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-maroon-600/10 text-maroon-600 hover:bg-maroon-600/20"
              >
                <Plus className="w-3.5 h-3.5" /> Add Facility
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {draft.school.facilities.map((fac, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-gray-200 dark:border-white/10 space-y-2.5 bg-gray-50/50 dark:bg-navy-950/50">
                  <div className="flex items-center gap-2">
                    <input
                      value={fac.icon}
                      onChange={(e) => {
                        const facilities = [...draft.school.facilities]
                        facilities[idx] = { ...fac, icon: e.target.value }
                        setDraft({ ...draft, school: { ...draft.school, facilities } })
                      }}
                      className="w-14 text-center text-lg rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-navy-900 px-2 py-1"
                    />
                    <input
                      value={fac.title}
                      onChange={(e) => {
                        const facilities = [...draft.school.facilities]
                        facilities[idx] = { ...fac, title: e.target.value }
                        setDraft({ ...draft, school: { ...draft.school, facilities } })
                      }}
                      className={inputCls}
                      placeholder="Title"
                    />
                    <button
                      type="button"
                      onClick={() => setDraft({
                        ...draft,
                        school: { ...draft.school, facilities: draft.school.facilities.filter((_, i) => i !== idx) },
                      })}
                      className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={fac.desc}
                    onChange={(e) => {
                      const facilities = [...draft.school.facilities]
                      facilities[idx] = { ...fac, desc: e.target.value }
                      setDraft({ ...draft, school: { ...draft.school, facilities } })
                    }}
                    className={inputCls}
                    placeholder="Description"
                  />
                  <FileUploadInput
                    label="Optional Facility Image"
                    value={fac.imageUrl || ''}
                    folder="facilities"
                    type="image"
                    onChange={(url) => {
                      const facilities = [...draft.school.facilities]
                      facilities[idx] = { ...fac, imageUrl: url }
                      setDraft({ ...draft, school: { ...draft.school, facilities } })
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: GALLERY ── */}
      {activeTab === 'gallery' && <GalleryTab />}

      {/* ── TAB: NEWS & EVENTS ── */}
      {activeTab === 'news' && <NewsTab />}

      {/* ── TAB: DOWNLOADS ── */}
      {activeTab === 'downloads' && <DownloadsTab />}

      {/* ── TAB: ADMISSIONS & MORE ── */}
      {activeTab === 'admissions-more' && (
        <div className="space-y-6">
          <div className={cardCls}>
            <h3 className="text-sm font-bold dark:text-white">Admissions Settings & Uploads</h3>
            <div>
              <label className={labelCls}>Admission Notice Text</label>
              <textarea rows={2} value={draft.admissions.notice} onChange={(e) => setDraft({ ...draft, admissions: { ...draft.admissions, notice: e.target.value } })} className={inputCls} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FileUploadInput
                label="Prospectus / Brochure PDF"
                value={draft.admissions.brochureUrl || ''}
                folder="admissions"
                type="file"
                onChange={(url) => setDraft({ ...draft, admissions: { ...draft.admissions, brochureUrl: url } })}
              />
              <FileUploadInput
                label="Downloadable Application Form PDF"
                value={draft.admissions.applicationFormUrl || ''}
                folder="admissions"
                type="file"
                onChange={(url) => setDraft({ ...draft, admissions: { ...draft.admissions, applicationFormUrl: url } })}
              />
            </div>
          </div>

          <div className={cardCls}>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold dark:text-white">Contact Office Hours</h3>
              <button
                type="button"
                onClick={() => setDraft({
                  ...draft,
                  more: { ...draft.more, officeHours: [...draft.more.officeHours, { day: 'New Day', time: '9:00 AM – 4:00 PM' }] },
                })}
                className="inline-flex items-center gap-1 text-xs font-semibold text-maroon-600 hover:underline"
              >
                <Plus className="w-3.5 h-3.5" /> Add Row
              </button>
            </div>
            <div className="space-y-2">
              {draft.more.officeHours.map((row, idx) => (
                <div key={idx} className="flex gap-2 items-center">
                  <input
                    value={row.day}
                    onChange={(e) => {
                      const officeHours = [...draft.more.officeHours]
                      officeHours[idx] = { ...row, day: e.target.value }
                      setDraft({ ...draft, more: { ...draft.more, officeHours } })
                    }}
                    className={inputCls}
                  />
                  <input
                    value={row.time}
                    onChange={(e) => {
                      const officeHours = [...draft.more.officeHours]
                      officeHours[idx] = { ...row, time: e.target.value }
                      setDraft({ ...draft, more: { ...draft.more, officeHours } })
                    }}
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() => setDraft({
                      ...draft,
                      more: { ...draft.more, officeHours: draft.more.officeHours.filter((_, i) => i !== idx) },
                    })}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className={cardCls}>
            <h3 className="text-sm font-bold dark:text-white">Career Open Positions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {draft.more.careerPositions.map((dept, idx) => (
                <div key={idx} className="space-y-2">
                  <input
                    value={dept.type}
                    onChange={(e) => {
                      const careerPositions = [...draft.more.careerPositions]
                      careerPositions[idx] = { ...dept, type: e.target.value }
                      setDraft({ ...draft, more: { ...draft.more, careerPositions } })
                    }}
                    className={inputCls + ' font-semibold'}
                  />
                  <label className={labelCls}>Roles (one per line)</label>
                  <textarea
                    rows={6}
                    value={dept.roles.join('\n')}
                    onChange={(e) => {
                      const careerPositions = [...draft.more.careerPositions]
                      careerPositions[idx] = { ...dept, roles: e.target.value.split('\n').filter(Boolean) }
                      setDraft({ ...draft, more: { ...draft.more, careerPositions } })
                    }}
                    className={inputCls}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className={cardCls}>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold dark:text-white">FAQ Categories ({draft.more.faqs.length})</h3>
              <button
                type="button"
                onClick={() => setDraft({
                  ...draft,
                  more: { ...draft.more, faqs: [...draft.more.faqs, { category: 'New Category', items: [{ q: 'Question?', a: 'Answer.' }] }] },
                })}
                className="inline-flex items-center gap-1 text-xs font-semibold text-maroon-600 hover:underline"
              >
                <Plus className="w-3.5 h-3.5" /> Add Category
              </button>
            </div>
            <div className="space-y-4">
              {draft.more.faqs.map((cat, cIdx) => (
                <div key={cIdx} className="p-4 rounded-xl border border-gray-200 dark:border-white/10 space-y-3 bg-gray-50/50 dark:bg-navy-950/50">
                  <div className="flex items-center gap-2">
                    <input
                      value={cat.category}
                      onChange={(e) => {
                        const faqs = [...draft.more.faqs]
                        faqs[cIdx] = { ...cat, category: e.target.value }
                        setDraft({ ...draft, more: { ...draft.more, faqs } })
                      }}
                      className={inputCls + ' font-semibold'}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const faqs = [...draft.more.faqs]
                        faqs[cIdx] = { ...cat, items: [...cat.items, { q: '', a: '' }] }
                        setDraft({ ...draft, more: { ...draft.more, faqs } })
                      }}
                      className="px-3 py-2 rounded-lg text-xs font-semibold bg-maroon-600/10 text-maroon-600 shrink-0"
                    >
                      + Q&A
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraft({
                        ...draft,
                        more: { ...draft.more, faqs: draft.more.faqs.filter((_, i) => i !== cIdx) },
                      })}
                      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {cat.items.map((item, qIdx) => (
                      <div key={qIdx} className="grid grid-cols-1 md:grid-cols-2 gap-2 items-start">
                        <input
                          value={item.q}
                          onChange={(e) => {
                            const faqs = [...draft.more.faqs]
                            const items = [...cat.items]
                            items[qIdx] = { ...item, q: e.target.value }
                            faqs[cIdx] = { ...cat, items }
                            setDraft({ ...draft, more: { ...draft.more, faqs } })
                          }}
                          className={inputCls}
                          placeholder="Question"
                        />
                        <div className="flex gap-2">
                          <input
                            value={item.a}
                            onChange={(e) => {
                              const faqs = [...draft.more.faqs]
                              const items = [...cat.items]
                              items[qIdx] = { ...item, a: e.target.value }
                              faqs[cIdx] = { ...cat, items }
                              setDraft({ ...draft, more: { ...draft.more, faqs } })
                            }}
                            className={inputCls}
                            placeholder="Answer"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const faqs = [...draft.more.faqs]
                              faqs[cIdx] = { ...cat, items: cat.items.filter((_, i) => i !== qIdx) }
                              setDraft({ ...draft, more: { ...draft.more, faqs } })
                            }}
                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: SUBMISSIONS ── */}
      {activeTab === 'submissions' && (
        <div className="space-y-4">
          <div className="flex gap-2">
            <button
              onClick={() => setSubView('inquiries')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold ${subView === 'inquiries' ? 'bg-maroon-600 text-white' : 'bg-white dark:bg-navy-900 dark:text-gray-300 border border-gray-200 dark:border-white/10'}`}
            >
              Admission & Contact Inquiries
            </button>
            <button
              onClick={() => setSubView('applications')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold ${subView === 'applications' ? 'bg-maroon-600 text-white' : 'bg-white dark:bg-navy-900 dark:text-gray-300 border border-gray-200 dark:border-white/10'}`}
            >
              Career Applications
            </button>
          </div>
          {subView === 'inquiries' ? <InquiriesTab /> : <ApplicationsTab />}
        </div>
      )}
    </div>
  )
}
