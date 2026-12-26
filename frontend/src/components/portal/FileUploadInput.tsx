import { useRef, useState } from 'react'
import { Upload, Loader2, X, FileText, Image as ImageIcon } from 'lucide-react'
import { uploadApi, resolveAssetUrl, type UploadedFile } from '@/lib/api'
import toast from 'react-hot-toast'

interface FileUploadInputProps {
  label: string
  value: string
  onChange: (url: string, meta?: UploadedFile) => void
  accept?: string
  folder?: string
  type?: 'image' | 'file' | 'any'
  placeholder?: string
  helperText?: string
}

export default function FileUploadInput({
  label,
  value,
  onChange,
  accept,
  folder = 'general',
  type = 'image',
  placeholder = 'https://... or upload a file',
  helperText,
}: FileUploadInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)

  const resolvedAccept =
    accept || (type === 'image' ? 'image/*' : type === 'file' ? '.pdf,.doc,.docx,.xls,.xlsx,.txt' : 'image/*,.pdf,.doc,.docx,.xls,.xlsx')

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    setUploading(true)
    try {
      const res = await uploadApi.upload(file, folder)
      onChange(res.data.url, res.data)
      toast.success(`Uploaded ${file.name}`)
    } catch (err: any) {
      toast.error(err?.message || 'Upload failed')
    } finally {
      setUploading(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  const isImageUrl = value && (type === 'image' || /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(value))

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300">{label}</label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 text-sm rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-navy-950 dark:text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-maroon-500"
        />
        <input
          ref={inputRef}
          type="file"
          accept={resolvedAccept}
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-maroon-600 hover:bg-maroon-700 disabled:bg-maroon-400 text-white text-xs font-semibold transition-colors shrink-0"
        >
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          {uploading ? 'Uploading...' : 'Upload'}
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            title="Clear"
            className="inline-flex items-center justify-center p-2 rounded-lg border border-gray-200 dark:border-white/10 text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      {helperText && <p className="text-[11px] text-gray-500 dark:text-gray-400">{helperText}</p>}
      {value && (
        <div className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10">
          {isImageUrl ? (
            <img
              src={resolveAssetUrl(value)}
              alt="Preview"
              className="w-14 h-14 rounded-lg object-cover border border-gray-200 dark:border-white/10 bg-white dark:bg-navy-900 shrink-0"
            />
          ) : (
            <div className="w-10 h-10 rounded-lg bg-maroon-600/10 text-maroon-600 flex items-center justify-center shrink-0">
              {type === 'image' ? <ImageIcon className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-gray-700 dark:text-gray-200 truncate">{value}</p>
            <a
              href={resolveAssetUrl(value)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-maroon-600 hover:underline"
            >
              Open preview
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
