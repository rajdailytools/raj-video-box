import { AlertCircle, ShieldCheck, Upload } from 'lucide-react';
import { useRef, useState, type DragEvent, type ChangeEvent } from 'react';
import { validateVideoFile } from '../utils/videoHelpers';

interface VideoDropzoneProps {
  onFilesSelected: (files: File[]) => void;
  multiple?: boolean;
  supportedFormats?: string[];
  maxFileSizeMB?: number;
  disabled?: boolean;
  label?: string;
}

export function VideoDropzone({
  onFilesSelected,
  multiple = false,
  supportedFormats = ['MP4', 'MOV', 'WebM', 'MKV', 'AVI'],
  maxFileSizeMB = 300,
  disabled = false,
  label,
}: VideoDropzoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const acceptString = [
    'video/*',
    ...supportedFormats.map((f) => `.${f.toLowerCase()}`),
  ].join(',');

  const processList = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setErrorMsg(null);
    const files = Array.from(fileList);
    const valid: File[] = [];

    for (const file of files) {
      const err = validateVideoFile(file, supportedFormats, maxFileSizeMB);
      if (err) {
        setErrorMsg(err);
        return;
      }
      valid.push(file);
    }

    if (valid.length > 0) {
      onFilesSelected(multiple ? valid : [valid[0]]);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    if (disabled) return;
    processList(e.dataTransfer.files);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    processList(e.target.files);
    // Reset value so re-selecting the same file works
    e.target.value = '';
  };

  return (
    <div className="space-y-3">
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        aria-label={label || 'Upload video file'}
        className={`group relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
          disabled
            ? 'opacity-60 cursor-not-allowed border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022]'
            : dragging
              ? 'border-[#7C3AED] bg-[#7C3AED]/8 dark:bg-[#7C3AED]/15 scale-[1.005]'
              : 'border-[#D7D1E8] dark:border-[#362E52] bg-[#FAF9FF]/70 dark:bg-[#141022]/80 hover:border-[#7C3AED]/65 dark:hover:border-[#A855F7]/70 hover:bg-[#7C3AED]/[0.03]'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={acceptString}
          multiple={multiple}
          disabled={disabled}
          onChange={handleChange}
          className="hidden"
        />

        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] via-[#A855F7] to-[#F43F5E] text-white shadow-[0_10px_24px_-8px_rgba(124,58,237,0.45)] transition-transform duration-200 group-hover:scale-105">
          <Upload className="h-6 w-6" />
        </div>

        <p className="text-base font-semibold text-[#171426] dark:text-[#F4F2FA]">
          {label || (multiple ? 'Drop video clips here or click to browse' : 'Drop your video here or click to browse')}
        </p>
        <p className="mt-1.5 text-sm text-[#77738A] dark:text-[#A7A2BD]">
          Supports{' '}
          <span className="font-mono text-[#171426] dark:text-[#F4F2FA]">
            {supportedFormats.join(', ')}
          </span>{' '}
          · Browser safety limit{' '}
          <span className="font-mono text-[#171426] dark:text-[#F4F2FA]">{maxFileSizeMB} MB</span>
        </p>

        <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-[#77738A] dark:text-[#A7A2BD]">
          <ShieldCheck className="h-4 w-4 text-[#7C3AED] dark:text-[#A855F7] shrink-0" />
          <span>100% browser-based processing — your private video never leaves your device.</span>
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-[#F43F5E]/35 bg-[#F43F5E]/8 dark:bg-[#F43F5E]/12 px-4 py-3 text-sm text-[#BE123C] dark:text-[#FDA4AF]"
        >
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
}
