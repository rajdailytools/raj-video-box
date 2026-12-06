import { AlertCircle, CheckCircle2, Download, Loader2, RotateCcw } from 'lucide-react';
import { FfmpegProgressInfo, triggerDownload } from '../utils/ffmpegEngine';
import { formatBytes } from '../utils/videoHelpers';

interface ProgressBannerProps {
  progress: FfmpegProgressInfo | null;
  isProcessing: boolean;
}

export function ProcessingProgress({ progress, isProcessing }: ProgressBannerProps) {
  if (!isProcessing || !progress) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-2xl border border-[#7C3AED]/25 bg-[#7C3AED]/[0.05] dark:bg-[#7C3AED]/12 p-5 space-y-3"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-[#171426] dark:text-[#F4F2FA]">
          <Loader2 className="h-4 w-4 animate-spin text-[#7C3AED] dark:text-[#A855F7] shrink-0" />
          <span>{progress.message}</span>
        </div>
        <span className="font-mono text-sm font-semibold tabular-nums text-[#7C3AED] dark:text-[#C084FC]">
          {progress.percent}%
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-[#EAE7F2] dark:bg-[#2B2542]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#F43F5E] transition-all duration-200"
          style={{ width: `${Math.max(4, progress.percent)}%` }}
        />
      </div>
      <p className="text-xs text-[#77738A] dark:text-[#A7A2BD]">
        Keep this tab open while WebAssembly finishes encoding locally on your CPU.
      </p>
    </div>
  );
}

interface ErrorAlertProps {
  error: string | null;
}

export function ErrorAlert({ error }: ErrorAlertProps) {
  if (!error) return null;
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-2xl border border-[#F43F5E]/40 bg-[#F43F5E]/8 dark:bg-[#F43F5E]/12 px-4 py-3.5 text-sm text-[#BE123C] dark:text-[#FDA4AF]"
    >
      <AlertCircle className="h-5 w-5 mt-0.5 shrink-0" />
      <div className="space-y-1">
        <p className="font-semibold">Processing could not be completed</p>
        <p className="leading-relaxed opacity-90">{error}</p>
      </div>
    </div>
  );
}

interface MediaResultPanelProps {
  url: string;
  fileName: string;
  outputSize: number;
  originalSize?: number;
  mediaType: 'video' | 'audio' | 'image' | 'download-only';
  onReset: () => void;
  extraMeta?: string;
}

export function MediaResultPanel({
  url,
  fileName,
  outputSize,
  originalSize,
  mediaType,
  onReset,
  extraMeta,
}: MediaResultPanelProps) {
  const deltaPercent =
    originalSize && originalSize > 0
      ? Math.round(((originalSize - outputSize) / originalSize) * 100)
      : null;

  return (
    <div className="rounded-2xl border border-[#7C3AED]/30 bg-white dark:bg-[#181428] p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div>
            <h3 className="text-base font-bold text-[#171426] dark:text-[#F4F2FA]">
              Output Ready
            </h3>
            <p className="text-xs font-mono text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
              {fileName} · {formatBytes(outputSize)}
              {deltaPercent !== null && (
                <>
                  {' · '}
                  {deltaPercent > 0
                    ? `${deltaPercent}% smaller than original`
                    : deltaPercent < 0
                      ? `${Math.abs(deltaPercent)}% larger than original`
                      : 'Same size as original'}
                </>
              )}
              {extraMeta ? ` · ${extraMeta}` : ''}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => triggerDownload(url, fileName)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(124,58,237,0.45)] hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4" />
            Download Output
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#201B34] px-4 py-2.5 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED]/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>
      </div>

      {mediaType === 'video' && (
        <div className="overflow-hidden rounded-xl bg-[#100D1B] border border-[#EAE7F2] dark:border-[#2B2542]">
          <video
            src={url}
            controls
            playsInline
            className="mx-auto max-h-[420px] w-full object-contain"
          />
        </div>
      )}

      {mediaType === 'audio' && (
        <div className="rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-4">
          <audio src={url} controls className="w-full" />
        </div>
      )}

      {mediaType === 'image' && (
        <div className="overflow-hidden rounded-xl bg-[#100D1B] border border-[#EAE7F2] dark:border-[#2B2542] p-3 flex justify-center">
          <img
            src={url}
            alt={`Preview of ${fileName}`}
            className="max-h-[420px] w-auto rounded-lg object-contain"
          />
        </div>
      )}

      {mediaType === 'download-only' && (
        <p className="text-sm text-[#77738A] dark:text-[#A7A2BD]">
          Your browser does not natively preview this container format inline, but the converted file
          is complete and ready to download using the button above.
        </p>
      )}
    </div>
  );
}
