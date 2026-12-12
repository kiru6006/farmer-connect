import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { ArrowLeft, ArrowRight, Camera, Film, ImagePlus, Trash2, UploadCloud } from 'lucide-react';
import type { PostMediaItem } from './postComposerConfig';

interface MediaUploaderProps {
  items: PostMediaItem[];
  onChange: (next: PostMediaItem[]) => void;
  lang: 'ta' | 'en';
}

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_VIDEO_BYTES = 25 * 1024 * 1024; // 25 MB
const ALLOWED_IMAGES = ['image/jpeg', 'image/png', 'image/webp'];
const ALLOWED_VIDEOS = ['video/mp4', 'video/webm'];

export function MediaUploader({ items, onChange, lang }: MediaUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [dragging, setDragging] = useState(false);

  const processFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setErrorMsg('');
    const files = Array.from(fileList);
    const validFiles: Array<{ file: File; kind: 'image' | 'video' }> = [];

    for (const file of files) {
      const isImg = ALLOWED_IMAGES.includes(file.type);
      const isVid = ALLOWED_VIDEOS.includes(file.type);
      if (!isImg && !isVid) {
        setErrorMsg(`Unsupported format (${file.name}). Use JPG, PNG, WEBP, MP4, or WEBM.`);
        continue;
      }
      if (isImg && file.size > MAX_IMAGE_BYTES) {
        setErrorMsg(`Image ${file.name} exceeds 5 MB limit.`);
        continue;
      }
      if (isVid && file.size > MAX_VIDEO_BYTES) {
        setErrorMsg(`Video ${file.name} exceeds 25 MB limit.`);
        continue;
      }
      validFiles.push({ file, kind: isImg ? 'image' : 'video' });
    }

    if (validFiles.length === 0) return;

    Promise.all(
      validFiles.map(
        ({ file, kind }) =>
          new Promise<PostMediaItem | null>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => {
              if (typeof reader.result !== 'string') {
                resolve(null);
                return;
              }
              resolve({
                id: `MED-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                kind,
                name: file.name,
                dataUrl: reader.result,
                sizeBytes: file.size,
                caption: '',
              });
            };
            reader.onerror = () => {
              setErrorMsg(`Could not read ${file.name}. Please try again.`);
              resolve(null);
            };
            reader.readAsDataURL(file);
          })
      )
    ).then((loaded) => {
      const nextItems = loaded.filter((x): x is PostMediaItem => x !== null);
      if (nextItems.length > 0) {
        onChange([...items, ...nextItems]);
      }
    });
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    processFiles(e.dataTransfer.files);
  };

  const moveItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [picked] = copy.splice(index, 1);
    copy.splice(target, 0, picked);
    onChange(copy);
  };

  const removeItem = (id: string) => {
    onChange(items.filter((x) => x.id !== id));
  };

  const updateCaption = (id: string, caption: string) => {
    onChange(items.map((x) => (x.id === id ? { ...x, caption } : x)));
  };

  return (
    <div className="space-y-2">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`rounded-xl border-2 border-dashed p-3 text-center transition-colors ${
          dragging ? 'border-rose-700 bg-rose-50' : 'border-slate-300 bg-slate-50/60'
        }`}
      >
        <UploadCloud className="mx-auto h-6 w-6 text-rose-800" />
        <p className="mt-1 text-xs font-bold text-slate-800">
          {lang === 'ta' ? 'புகைப்படம் அல்லது வீடியோ சேர்க்கவும்' : 'Add Photos or Videos'}
        </p>
        <p className="text-[11px] text-slate-500">
          JPG / PNG / WEBP (≤ 5 MB) · MP4 / WEBM (≤ 25 MB)
        </p>

        <div className="mt-2 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            <ImagePlus className="h-3.5 w-3.5 text-emerald-700" />
            {lang === 'ta' ? 'கோப்பு தேர்ந்தெடு' : 'Choose Files'}
          </button>
          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            <Camera className="h-3.5 w-3.5 text-rose-800" />
            {lang === 'ta' ? 'கேமரா படம்' : 'Take Photo'}
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            processFiles(e.target.files);
            e.target.value = '';
          }}
          className="hidden"
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            processFiles(e.target.files);
            e.target.value = '';
          }}
          className="hidden"
        />
      </div>

      {errorMsg && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-[11px] font-medium text-red-700">
          {errorMsg}
        </p>
      )}

      {items.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {items.map((item, idx) => (
            <div key={item.id} className="rounded-xl border border-slate-200 bg-white p-2 space-y-1.5">
              <div className="relative overflow-hidden rounded-lg bg-slate-100 h-28 flex items-center justify-center">
                {item.kind === 'image' ? (
                  <img src={item.dataUrl} alt={item.caption || item.name} className="h-full w-full object-cover" />
                ) : (
                  <video src={item.dataUrl} controls className="h-full w-full object-cover" />
                )}
                <span className="absolute left-1.5 top-1.5 rounded bg-slate-900/75 px-1.5 py-0.5 text-[10px] font-semibold text-white inline-flex items-center gap-1">
                  {item.kind === 'video' && <Film className="h-3 w-3" />}
                  #{idx + 1} · {(item.sizeBytes / 1024).toFixed(0)} KB
                </span>
              </div>
              <input
                value={item.caption}
                onChange={(e) => updateCaption(item.id, e.target.value)}
                placeholder={lang === 'ta' ? 'பட விளக்கம் (விருப்பம்)' : 'Short caption (optional)'}
                className="w-full rounded border border-slate-200 px-2 py-1 text-[11px]"
              />
              <div className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, -1)}
                    className="rounded border border-slate-200 p-1 hover:bg-slate-100 disabled:opacity-35 cursor-pointer"
                    title="Move left"
                  >
                    <ArrowLeft className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => moveItem(idx, 1)}
                    className="rounded border border-slate-200 p-1 hover:bg-slate-100 disabled:opacity-35 cursor-pointer"
                    title="Move right"
                  >
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" /> {lang === 'ta' ? 'நீக்கு' : 'Remove'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
