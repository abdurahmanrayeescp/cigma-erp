import { useEffect, useState } from 'react'
import {
  Plus, Trash2, Pencil, Check, X, Loader2, ExternalLink,
  Eye, EyeOff, FileText, Image as ImageIcon,
} from 'lucide-react'
import {
  galleryApi, newsApi, downloadsApi, resolveAssetUrl,
  type GalleryItem, type NewsItem, type DownloadItem,
} from '@/lib/api'
import FileUploadInput from '@/components/portal/FileUploadInput'
import toast from 'react-hot-toast'

const GALLERY_CATEGORIES = [
  'Annual Day', 'Graduation Ceremony', 'Sports Day', 'Classroom Activities',
  'Islamic Programs', 'Eid Celebrations', 'Quran Competitions', 'Seminars & Workshops',
  'Study Tours', 'Cultural Programs',
]

const NEWS_CATEGORIES = ['Admissions', 'Academic', 'Events', 'Islamic', 'Sports', 'General']

const DOWNLOAD_CATEGORIES = [
  'Admissions', 'Academic Calendar', 'Holiday List',
  'Circulars & Notices', 'Timetable', 'Syllabus', 'General',
]

const inputCls =
  'w-full text-sm rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-navy-950 dark:text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-maroon-500'
const labelCls = 'block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1'
const cardCls =
  'bg-white dark:bg-navy-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/5'

// ─── Gallery Tab ──────────────────────────────────────────────────────────
export function GalleryTab() {
  const [items, setItems] = useState<GalleryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [filterCat, setFilterCat] = useState('All')
  const [url, setUrl] = useState('')
  const [publicId, setPublicId] = useState('')
  const [caption, setCaption] = useState('')
  const [category, setCategory] = useState(GALLERY_CATEGORIES[0])
  const [saving, setSaving] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editCaption, setEditCaption] = useState('')
  const [editCategory, setEditCategory] = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const res = await galleryApi.list({ limit: 100 })
      setItems(res.data || [])
    } catch (err: any) {
      toast.error(err?.message || 'Failed to load gallery')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url.trim()) return toast.error('Please upload an image or paste an image URL')
    setSaving(true)
    try {
      await galleryApi.create({ url: url.trim(), publicId: publicId || undefined, caption: caption.trim(), category })
      toast.success('Photo added to gallery')
      setUrl('')
      setPublicId('')
      setCaption('')
      await load()
    } catch (err: any) {
      toast.error(err?.message || 'Failed to add photo')
    } finally {
      setSaving(false)
    }
  }

  const handleSaveEdit = async (id: string) => {
    try {
      await galleryApi.update(id, { caption: editCaption, category: editCategory })
      toast.success('Photo updated')
      setEditingId(null)
      await load()
    } catch (err: any) {
      toast.error(err?.message || 'Failed to update')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this gallery photo?')) return
    try {
      await galleryApi.remove(id)
      toast.success('Photo deleted')
      setItems((prev) => prev.filter((i) => i._id !== id))
    } catch (err: any) {
      toast.error(err?.message || 'Failed to delete')
    }
  }

  const filtered = filterCat === 'All' ? items : items.filter((i) => i.category === filterCat)

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className={cardCls + ' space-y-4'}>
        <h3 className="text-sm font-bold dark:text-white flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-maroon-600" />
          Upload New Gallery Photo
        </h3>
        <FileUploadInput
          label="Photo File or URL *"
          value={url}
          folder="gallery"
          type="image"
          onChange={(newUrl, meta) => {
            setUrl(newUrl)
            if (meta?.publicId) setPublicId(meta.publicId)
          }}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Caption / Title</label>
            <input value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="e.g., Annual Day 2026 Ceremony" className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Category *</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputCls}>
              {GALLERY_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="flex justify-end">
          <button disabled={saving} className="inline-flex items-center gap-2 bg-maroon-600 hover:bg-maroon-700 disabled:bg-maroon-400 text-white px-5 py-2.5 rounded-lg text-xs font-semibold">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            Add to Gallery
          </button>
        </div>
      </form>

      <div className={cardCls + ' space-y-4'}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-bold dark:text-white">Uploaded Photos ({filtered.length})</h3>
          <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)} className="text-xs rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-navy-950 dark:text-white px-3 py-1.5">
            <option value="All">All Categories</option>
            {GALLERY_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-maroon-600" /></div>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-10">No uploaded photos yet. Upload one above and it will immediately appear on the public Gallery page.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item) => {
              const imgSrc = resolveAssetUrl(item.url || item.imageUrl)
              const isEditing = editingId === item._id
              return (
                <div key={item._id} className="rounded-xl overflow-hidden border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-navy-950">
                  <div className="aspect-video bg-gray-200 dark:bg-white/5 overflow-hidden">
                    <img src={imgSrc} alt={item.caption || ''} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3 space-y-2">
                    {isEditing ? (
                      <>
                        <input value={editCaption} onChange={(e) => setEditCaption(e.target.value)} className={inputCls} placeholder="Caption" />
                        <select value={editCategory} onChange={(e) => setEditCategory(e.target.value)} className={inputCls}>
                          {GALLERY_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <div className="flex gap-2 justify-end">
                          <button onClick={() => setEditingId(null)} className="px-2.5 py-1 rounded text-xs border border-gray-300 dark:border-white/10 dark:text-gray-300"><X className="w-3.5 h-3.5" /></button>
                          <button onClick={() => handleSaveEdit(item._id)} className="px-2.5 py-1 rounded text-xs bg-emerald-600 text-white"><Check className="w-3.5 h-3.5" /></button>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="text-xs font-semibold dark:text-white truncate">{item.caption || 'Untitled Photo'}</p>
                        <p className="text-[11px] text-maroon-600 font-medium">{item.category}</p>
                        <div className="flex items-center justify-end gap-1 pt-1">
                          <button
                            onClick={() => { setEditingId(item._id); setEditCaption(item.caption || ''); setEditCategory(item.category) }}
                            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-200 dark:hover:bg-white/10"
                            title="Edit"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => handleDelete(item._id)} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10" title="Delete">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

// ─── News & Events Tab ────────────────────────────────────────────────────
export function NewsTab() {
  const [items, setItems] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState({
    title: '',
    body: '',
    category: 'General',
    imageUrl: '',
    pdfUrl: '',
    publishDate: new Date().toISOString().slice(0, 10),
    isPublished: true,
  })

  const load = async () => {
    setLoading(true)
    try {
      const res = await newsApi.adminList({ limit: 50 })
      setItems(res.data || [])
    } catch (err: any) {
      toast.error(err?.message || 'Failed to load news')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const resetForm = () => {
    setEditingId(null)
    setForm({
      title: '',
      body: '',
      category: 'General',
      imageUrl: '',
      pdfUrl: '',
      publishDate: new Date().toISOString().slice(0, 10),
      isPublished: true,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || !form.body.trim()) return toast.error('Title and body are required')
    setSaving(true)
    try {
      if (editingId) {
        await newsApi.update(editingId, form)
        toast.success('Article updated')
      } else {
        await newsApi.create(form)
        toast.success('Article created')
      }
      resetForm()
      await load()
    } catch (err: any) {
      toast.error(err?.message || 'Failed to save article')
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (item: NewsItem) => {
    setEditingId(item._id)
    setForm({
      title: item.title,
      body: item.body || item.content || '',
      category: item.category || 'General',
      imageUrl: item.imageUrl || '',
      pdfUrl: item.pdfUrl || '',
      publishDate: (item.publishDate || item.publishedAt || new Date().toISOString()).slice(0, 10),
      isPublished: item.isPublished,
    })
  }

  const handleTogglePublish = async (item: NewsItem) => {
    try {
      await newsApi.update(item._id, { isPublished: !item.isPublished })
      toast.success(item.isPublished ? 'Moved to drafts' : 'Published!')
      await load()
    } catch (err: any) {
      toast.error(err?.message || 'Failed to update status')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this article?')) return
    try {
      await newsApi.remove(id)
      toast.success('Article deleted')
      setItems((prev) => prev.filter((i) => i._id !== id))
    } catch (err: any) {
      toast.error(err?.message || 'Failed to delete')
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className={cardCls + ' space-y-4'}>
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold dark:text-white">{editingId ? 'Edit Article' : 'Create News / Event Article'}</h3>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-xs text-gray-500 hover:text-maroon-600">Cancel Edit</button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className={labelCls}>Title *</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g., Admissions Open 2026–27" className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputCls}>
              {NEWS_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className={labelCls}>Content / Body *</label>
          <textarea rows={4} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} placeholder="Write the announcement or event details..." className={inputCls} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FileUploadInput label="Cover Image (Optional)" value={form.imageUrl} folder="news" type="image" onChange={(url) => setForm({ ...form, imageUrl: url })} />
          <FileUploadInput label="PDF Attachment (Optional)" value={form.pdfUrl} folder="news" type="file" onChange={(url) => setForm({ ...form, pdfUrl: url })} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-gray-100 dark:border-white/5">
          <div className="flex items-center gap-4">
            <div>
              <label className={labelCls}>Publish Date</label>
              <input type="date" value={form.publishDate} onChange={(e) => setForm({ ...form, publishDate: e.target.value })} className="text-xs rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-navy-950 dark:text-white px-3 py-1.5" />
            </div>
            <label className="flex items-center gap-2 text-xs font-medium dark:text-gray-300 mt-4 cursor-pointer">
              <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} className="rounded text-maroon-600 focus:ring-maroon-500" />
              Publish immediately
            </label>
          </div>
          <button disabled={saving} className="inline-flex items-center gap-2 bg-maroon-600 hover:bg-maroon-700 disabled:bg-maroon-400 text-white px-5 py-2.5 rounded-lg text-xs font-semibold">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            {editingId ? 'Save Changes' : 'Publish Article'}
          </button>
        </div>
      </form>

      <div className={cardCls + ' space-y-3'}>
        <h3 className="text-sm font-bold dark:text-white">All Articles ({items.length})</h3>
        {loading ? (
          <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-maroon-600" /></div>
        ) : items.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">No articles yet. Create one above to display on the News & Events page.</p>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-white/5">
            {items.map((item) => (
              <div key={item._id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold dark:text-white">{item.title}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-maroon-600/10 text-maroon-600 font-semibold">{item.category}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${item.isPublished ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'}`}>
                      {item.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mt-0.5">{item.body || item.content}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => handleTogglePublish(item)} className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10" title={item.isPublished ? 'Unpublish' : 'Publish'}>
                    {item.isPublished ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button onClick={() => handleEdit(item)} className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10" title="Edit">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(item._id)} className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10" title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Downloads Tab ────────────────────────────────────────────────────────
export function DownloadsTab() {
  const [items, setItems] = useState<DownloadItem[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    title: '',
    category: DOWNLOAD_CATEGORIES[0],
    fileUrl: '',
    publicId: '',
    fileSize: '',
  })

  const load = async () => {
    setLoading(true)
    try {
      const res = await downloadsApi.adminList()
      setItems(res.data || [])
    } catch (err: any) {
      toast.error(err?.message || 'Failed to load downloads')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || !form.fileUrl.trim()) return toast.error('Title and file are required')
    setSaving(true)
    try {
      await downloadsApi.create(form)
      toast.success('Document added to Downloads')
      setForm({ title: '', category: DOWNLOAD_CATEGORIES[0], fileUrl: '', publicId: '', fileSize: '' })
      await load()
    } catch (err: any) {
      toast.error(err?.message || 'Failed to add document')
    } finally {
      setSaving(false)
    }
  }

  const handleToggle = async (item: DownloadItem) => {
    try {
      await downloadsApi.update(item._id, { isActive: item.isActive === false ? true : false })
      toast.success('Visibility updated')
      await load()
    } catch (err: any) {
      toast.error(err?.message || 'Failed to update')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this document?')) return
    try {
      await downloadsApi.remove(id)
      toast.success('Document deleted')
      setItems((prev) => prev.filter((i) => i._id !== id))
    } catch (err: any) {
      toast.error(err?.message || 'Failed to delete')
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className={cardCls + ' space-y-4'}>
        <h3 className="text-sm font-bold dark:text-white flex items-center gap-2">
          <FileText className="w-4 h-4 text-maroon-600" />
          Upload Document (PDF, Word, Excel)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className={labelCls}>Document Title *</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g., Academic Calendar 2026–27" className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Category *</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputCls}>
              {DOWNLOAD_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <FileUploadInput
          label="Document File or URL *"
          value={form.fileUrl}
          folder="downloads"
          type="file"
          onChange={(url, meta) => setForm((prev) => ({
            ...prev,
            fileUrl: url,
            publicId: meta?.publicId || prev.publicId,
            fileSize: meta?.fileSize || prev.fileSize,
          }))}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
          <div>
            <label className={labelCls}>File Size Label (auto-filled on upload)</label>
            <input value={form.fileSize} onChange={(e) => setForm({ ...form, fileSize: e.target.value })} placeholder="e.g., 245 KB" className={inputCls} />
          </div>
          <div className="flex justify-end">
            <button disabled={saving} className="inline-flex items-center gap-2 bg-maroon-600 hover:bg-maroon-700 disabled:bg-maroon-400 text-white px-5 py-2.5 rounded-lg text-xs font-semibold">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              Add Document
            </button>
          </div>
        </div>
      </form>

      <div className={cardCls + ' space-y-3'}>
        <h3 className="text-sm font-bold dark:text-white">Uploaded Documents ({items.length})</h3>
        {loading ? (
          <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-maroon-600" /></div>
        ) : items.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">No documents uploaded yet.</p>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-white/5">
            {items.map((item) => (
              <div key={item._id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold dark:text-white">{item.title}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-semibold">{item.category}</span>
                    {item.fileSize && <span className="text-[11px] text-gray-500">{item.fileSize}</span>}
                    {item.isActive === false && <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-200 text-gray-600 dark:bg-white/10 dark:text-gray-400">Hidden</span>}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <a href={resolveAssetUrl(item.fileUrl)} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10" title="Open file">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button onClick={() => handleToggle(item)} className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10" title={item.isActive === false ? 'Show' : 'Hide'}>
                    {item.isActive === false ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button onClick={() => handleDelete(item._id)} className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10" title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
