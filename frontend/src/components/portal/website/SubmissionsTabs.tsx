import { useEffect, useState } from 'react'
import { Loader2, Trash2, ExternalLink } from 'lucide-react'
import { inquiriesApi, applicationsApi, resolveAssetUrl } from '@/lib/api'
import toast from 'react-hot-toast'

const cardCls = 'bg-white dark:bg-navy-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/5'

export function InquiriesTab() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    try {
      const res = await inquiriesApi.list({ limit: 100 })
      setItems(res.data || [])
    } catch (err: any) {
      toast.error(err?.message || 'Failed to load inquiries')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const updateStatus = async (id: string, status: string) => {
    try {
      await inquiriesApi.update(id, { status })
      setItems((prev) => prev.map((i) => (i._id === id ? { ...i, status } : i)))
      toast.success('Inquiry status updated')
    } catch (err: any) {
      toast.error(err?.message || 'Update failed')
    }
  }

  const remove = async (id: string) => {
    if (!confirm('Delete this inquiry?')) return
    try {
      await inquiriesApi.remove(id)
      setItems((prev) => prev.filter((i) => i._id !== id))
      toast.success('Inquiry deleted')
    } catch (err: any) {
      toast.error(err?.message || 'Delete failed')
    }
  }

  return (
    <div className={cardCls + ' space-y-4'}>
      <h3 className="text-sm font-bold dark:text-white">Admission & Contact Inquiries ({items.length})</h3>
      {loading ? (
        <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-maroon-600" /></div>
      ) : items.length === 0 ? (
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">No inquiries submitted yet.</p>
      ) : (
        <div className="divide-y divide-gray-100 dark:divide-white/5">
          {items.map((inq) => (
            <div key={inq._id} className="py-4 flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold dark:text-white">{inq.name}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-maroon-600/10 text-maroon-600 font-semibold uppercase">{inq.type}</span>
                  {inq.grade && <span className="text-[11px] text-gray-500">Grade: {inq.grade}</span>}
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{inq.phone} {inq.email ? `· ${inq.email}` : ''}</p>
                {inq.subject && <p className="text-xs font-medium dark:text-gray-300">{inq.subject}</p>}
                {inq.message && <p className="text-xs text-gray-600 dark:text-gray-400">{inq.message}</p>}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={inq.status}
                  onChange={(e) => updateStatus(inq._id, e.target.value)}
                  className="text-xs rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-navy-950 dark:text-white px-2.5 py-1.5"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="resolved">Resolved</option>
                </select>
                <button onClick={() => remove(inq._id)} className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10" title="Delete">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export function ApplicationsTab() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    try {
      const res = await applicationsApi.list({ limit: 100 })
      setItems(res.data || [])
    } catch (err: any) {
      toast.error(err?.message || 'Failed to load applications')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const updateStatus = async (id: string, status: string) => {
    try {
      await applicationsApi.updateStatus(id, status)
      setItems((prev) => prev.map((i) => (i._id === id ? { ...i, status } : i)))
      toast.success('Application status updated')
    } catch (err: any) {
      toast.error(err?.message || 'Update failed')
    }
  }

  const remove = async (id: string) => {
    if (!confirm('Delete this application?')) return
    try {
      await applicationsApi.remove(id)
      setItems((prev) => prev.filter((i) => i._id !== id))
      toast.success('Application deleted')
    } catch (err: any) {
      toast.error(err?.message || 'Delete failed')
    }
  }

  return (
    <div className={cardCls + ' space-y-4'}>
      <h3 className="text-sm font-bold dark:text-white">Career Job Applications ({items.length})</h3>
      {loading ? (
        <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-maroon-600" /></div>
      ) : items.length === 0 ? (
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">No job applications received yet.</p>
      ) : (
        <div className="divide-y divide-gray-100 dark:divide-white/5">
          {items.map((app) => (
            <div key={app._id} className="py-4 flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold dark:text-white">{app.name}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-semibold">{app.position}</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{app.phone} · {app.email}</p>
                <p className="text-xs text-gray-600 dark:text-gray-300">{app.qualification} · {app.experience}</p>
                {app.coverLetter && <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">{app.coverLetter}</p>}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {app.cvUrl && (
                  <a href={resolveAssetUrl(app.cvUrl)} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-maroon-600 hover:bg-maroon-50 dark:hover:bg-maroon-500/10" title="View CV">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <select
                  value={app.status}
                  onChange={(e) => updateStatus(app._id, e.target.value)}
                  className="text-xs rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-navy-950 dark:text-white px-2.5 py-1.5"
                >
                  <option value="received">Received</option>
                  <option value="reviewed">Reviewed</option>
                  <option value="shortlisted">Shortlisted</option>
                  <option value="rejected">Rejected</option>
                  <option value="hired">Hired</option>
                </select>
                <button onClick={() => remove(app._id)} className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10" title="Delete">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
