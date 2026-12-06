import {
  ArrowDown,
  ArrowUp,
  Crop,
  FlipHorizontal2,
  FlipVertical2,
  Gauge,
  Layers,
  RotateCcw,
  RotateCw,
  Scissors,
  Slice,
  Trash2,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ErrorAlert, MediaResultPanel, ProcessingProgress } from '../components/ProcessingStatus';
import { VideoDropzone } from '../components/VideoDropzone';
import { FfmpegProgressInfo, runFfmpegJob } from '../utils/ffmpegEngine';
import {
  formatBytes,
  formatDuration,
  getFileExtension,
  makeEven,
  probeVideoFile,
  stripExtension,
  VideoProbeInfo,
} from '../utils/videoHelpers';

function useSingleEditorState() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [probe, setProbe] = useState<VideoProbeInfo | null>(null);
  const [output, setOutput] = useState<{ url: string; fileName: string; size: number } | null>(null);
  const [progress, setProgress] = useState<FfmpegProgressInfo | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  useEffect(() => {
    return () => {
      if (output?.url) URL.revokeObjectURL(output.url);
    };
  }, [output]);

  const selectFile = async (files: File[]) => {
    const selected = files[0];
    if (!selected) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (output?.url) URL.revokeObjectURL(output.url);

    setFile(selected);
    setOutput(null);
    setError(null);
    setProgress(null);
    setPreviewUrl(URL.createObjectURL(selected));

    try {
      setProbe(await probeVideoFile(selected));
    } catch {
      setProbe(null);
    }
  };

  const reset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (output?.url) URL.revokeObjectURL(output.url);
    setFile(null);
    setPreviewUrl(null);
    setProbe(null);
    setOutput(null);
    setError(null);
    setProgress(null);
    setIsProcessing(false);
  };

  return {
    file,
    previewUrl,
    probe,
    output,
    setOutput,
    progress,
    setProgress,
    isProcessing,
    setIsProcessing,
    error,
    setError,
    selectFile,
    reset,
  };
}

// 11. Video Trimmer
export function VideoTrimmerTool() {
  const state = useSingleEditorState();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [startSec, setStartSec] = useState(0);
  const [endSec, setEndSec] = useState(10);
  const [mode, setMode] = useState<'accurate' | 'fast'>('accurate');

  const duration = state.probe?.duration || 0;

  useEffect(() => {
    if (duration > 0) {
      setStartSec(0);
      setEndSec(Number(duration.toFixed(1)));
    }
  }, [duration]);

  const handleTrim = async () => {
    if (!state.file) return;
    if (endSec <= startSec) {
      state.setError('End time must be greater than start time.');
      return;
    }

    state.setIsProcessing(true);
    state.setError(null);
    if (state.output?.url) {
      URL.revokeObjectURL(state.output.url);
      state.setOutput(null);
    }

    const ext = getFileExtension(state.file.name);
    const inputName = `input.${ext}`;
    const outputName = `${stripExtension(state.file.name)}-trimmed.mp4`;

    const args =
      mode === 'fast'
        ? ['-ss', String(startSec), '-to', String(endSec), '-i', inputName, '-c', 'copy', '-movflags', '+faststart', outputName]
        : [
            '-ss',
            String(startSec),
            '-to',
            String(endSec),
            '-i',
            inputName,
            '-c:v',
            'libx264',
            '-crf',
            '23',
            '-preset',
            'veryfast',
            '-pix_fmt',
            'yuv420p',
            '-c:a',
            'aac',
            '-b:a',
            '128k',
            '-movflags',
            '+faststart',
            outputName,
          ];

    try {
      const res = await runFfmpegJob({
        inputs: [{ name: inputName, file: state.file }],
        args,
        outputFileName: outputName,
        outputMimeType: 'video/mp4',
        onProgress: state.setProgress,
      });
      state.setOutput({ url: res.url, fileName: outputName, size: res.size });
    } catch (err) {
      state.setError(err instanceof Error ? err.message : 'Trimming failed.');
    } finally {
      state.setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {!state.file ? (
        <VideoDropzone
          onFilesSelected={state.selectFile}
          supportedFormats={['MP4', 'MOV', 'WebM', 'MKV']}
          maxFileSizeMB={300}
        />
      ) : (
        <div className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#100D1B]">
            {state.previewUrl && (
              <video
                ref={videoRef}
                src={state.previewUrl}
                controls
                playsInline
                className="mx-auto max-h-[360px] w-full object-contain"
              />
            )}
          </div>

          <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
              <span>Start: {formatDuration(startSec, true)}</span>
              <span className="font-semibold text-[#7C3AED] dark:text-[#C084FC]">
                Selected Clip: {formatDuration(Math.max(0, endSec - startSec), true)}
              </span>
              <span>End: {formatDuration(endSec, true)}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <label htmlFor="trim-start" className="font-semibold text-[#171426] dark:text-[#F4F2FA]">
                    Start Point (sec)
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      if (videoRef.current) setStartSec(Number(videoRef.current.currentTime.toFixed(1)));
                    }}
                    className="text-[#7C3AED] dark:text-[#C084FC] hover:underline cursor-pointer"
                  >
                    Use player time
                  </button>
                </div>
                <input
                  id="trim-start"
                  type="range"
                  min={0}
                  max={Math.max(0.5, duration)}
                  step={0.1}
                  value={startSec}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setStartSec(Math.min(v, Math.max(0, endSec - 0.2)));
                    if (videoRef.current) videoRef.current.currentTime = v;
                  }}
                  className="rvb-slider w-full"
                />
                <input
                  type="number"
                  min={0}
                  max={Math.max(0, endSec - 0.1)}
                  step={0.1}
                  value={startSec}
                  onChange={(e) => setStartSec(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-2 w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] px-3 py-2 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <label htmlFor="trim-end" className="font-semibold text-[#171426] dark:text-[#F4F2FA]">
                    End Point (sec)
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      if (videoRef.current) setEndSec(Number(videoRef.current.currentTime.toFixed(1)));
                    }}
                    className="text-[#7C3AED] dark:text-[#C084FC] hover:underline cursor-pointer"
                  >
                    Use player time
                  </button>
                </div>
                <input
                  id="trim-end"
                  type="range"
                  min={0}
                  max={Math.max(0.5, duration)}
                  step={0.1}
                  value={endSec}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setEndSec(Math.max(v, startSec + 0.2));
                    if (videoRef.current) videoRef.current.currentTime = v;
                  }}
                  className="rvb-slider w-full"
                />
                <input
                  type="number"
                  min={startSec + 0.1}
                  max={duration || 3600}
                  step={0.1}
                  value={endSec}
                  onChange={(e) => setEndSec(Math.max(startSec + 0.1, Number(e.target.value) || 0))}
                  className="mt-2 w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] px-3 py-2 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setMode('accurate')}
                className={`rounded-xl border px-3.5 py-2.5 text-left text-xs cursor-pointer ${
                  mode === 'accurate'
                    ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20'
                    : 'border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428]'
                }`}
              >
                <span className="block font-semibold text-sm text-[#171426] dark:text-[#F4F2FA]">
                  Frame-Accurate Trim
                </span>
                <span className="text-[#77738A] dark:text-[#A7A2BD]">Exact timestamps, re-encoded cleanly</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('fast')}
                className={`rounded-xl border px-3.5 py-2.5 text-left text-xs cursor-pointer ${
                  mode === 'fast'
                    ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20'
                    : 'border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428]'
                }`}
              >
                <span className="block font-semibold text-sm text-[#171426] dark:text-[#F4F2FA]">
                  Fast Stream Copy
                </span>
                <span className="text-[#77738A] dark:text-[#A7A2BD]">Instant lossless cut on keyframes</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={handleTrim}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.5)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              <Scissors className="h-4 w-4" />
              {state.isProcessing ? 'Trimming…' : 'Trim Video'}
            </button>
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={state.reset}
              className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>

          <ProcessingProgress progress={state.progress} isProcessing={state.isProcessing} />
          <ErrorAlert error={state.error} />

          {state.output && (
            <MediaResultPanel
              url={state.output.url}
              fileName={state.output.fileName}
              outputSize={state.output.size}
              originalSize={state.file.size}
              mediaType="video"
              onReset={state.reset}
              extraMeta={`${formatDuration(startSec, true)} → ${formatDuration(endSec, true)}`}
            />
          )}
        </div>
      )}
    </div>
  );
}

// 12. Video Cutter (Remove Middle Segment or Extract Clip)
export function VideoCutterTool() {
  const state = useSingleEditorState();
  const [cutMode, setCutMode] = useState<'remove-middle' | 'keep-segment'>('remove-middle');
  const [cutStart, setCutStart] = useState(2);
  const [cutEnd, setCutEnd] = useState(5);
  const [muteAudio, setMuteAudio] = useState(false);

  const duration = state.probe?.duration || 0;

  useEffect(() => {
    if (duration > 0) {
      setCutStart(Number((duration * 0.25).toFixed(1)));
      setCutEnd(Number((duration * 0.6).toFixed(1)));
    }
  }, [duration]);

  const handleCut = async () => {
    if (!state.file) return;
    if (cutEnd <= cutStart) {
      state.setError('Cut End must be greater than Cut Start.');
      return;
    }

    state.setIsProcessing(true);
    state.setError(null);
    if (state.output?.url) {
      URL.revokeObjectURL(state.output.url);
      state.setOutput(null);
    }

    const ext = getFileExtension(state.file.name);
    const inputName = `input.${ext}`;
    const outputName = `${stripExtension(state.file.name)}-cut.mp4`;

    let args: string[] = [];

    if (cutMode === 'keep-segment') {
      args = [
        '-ss',
        String(cutStart),
        '-to',
        String(cutEnd),
        '-i',
        inputName,
        '-c:v',
        'libx264',
        '-crf',
        '23',
        '-preset',
        'veryfast',
        '-pix_fmt',
        'yuv420p',
        ...(muteAudio ? ['-an'] : ['-c:a', 'aac', '-b:a', '128k']),
        '-movflags',
        '+faststart',
        outputName,
      ];
    } else {
      // Remove middle segment [cutStart, cutEnd] and concatenate [0, cutStart] + [cutEnd, end]
      const filterComplex = muteAudio
        ? `[0:v]trim=0:${cutStart},setpts=PTS-STARTPTS[v0];[0:v]trim=${cutEnd},setpts=PTS-STARTPTS[v1];[v0][v1]concat=n=2:v=1:a=0[outv]`
        : `[0:v]trim=0:${cutStart},setpts=PTS-STARTPTS[v0];[0:a]atrim=0:${cutStart},asetpts=PTS-STARTPTS[a0];[0:v]trim=${cutEnd},setpts=PTS-STARTPTS[v1];[0:a]atrim=${cutEnd},asetpts=PTS-STARTPTS[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[outv][outa]`;

      args = [
        '-i',
        inputName,
        '-filter_complex',
        filterComplex,
        '-map',
        '[outv]',
        ...(muteAudio ? [] : ['-map', '[outa]', '-c:a', 'aac', '-b:a', '128k']),
        '-c:v',
        'libx264',
        '-crf',
        '23',
        '-preset',
        'veryfast',
        '-pix_fmt',
        'yuv420p',
        '-movflags',
        '+faststart',
        outputName,
      ];
    }

    try {
      const res = await runFfmpegJob({
        inputs: [{ name: inputName, file: state.file }],
        args,
        outputFileName: outputName,
        outputMimeType: 'video/mp4',
        onProgress: state.setProgress,
      });
      state.setOutput({ url: res.url, fileName: outputName, size: res.size });
    } catch (err) {
      state.setError(
        err instanceof Error
          ? `${err.message} (Tip: If your video has no audio track, check "Output silent video" above.)`
          : 'Cutting failed.'
      );
    } finally {
      state.setIsProcessing(false);
    }
  };

  const leftPct = duration > 0 ? Math.min(100, (cutStart / duration) * 100) : 25;
  const widthPct = duration > 0 ? Math.min(100 - leftPct, ((cutEnd - cutStart) / duration) * 100) : 35;

  return (
    <div className="space-y-6">
      {!state.file ? (
        <VideoDropzone
          onFilesSelected={state.selectFile}
          supportedFormats={['MP4', 'MOV', 'WebM', 'MKV']}
          maxFileSizeMB={300}
        />
      ) : (
        <div className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#100D1B]">
            {state.previewUrl && (
              <video
                src={state.previewUrl}
                controls
                playsInline
                className="mx-auto max-h-[340px] w-full object-contain"
              />
            )}
          </div>

          <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setCutMode('remove-middle')}
                className={`rounded-xl border p-3.5 text-left cursor-pointer ${
                  cutMode === 'remove-middle'
                    ? 'border-[#F43F5E] bg-[#F43F5E]/10 dark:bg-[#F43F5E]/15'
                    : 'border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428]'
                }`}
              >
                <span className="block text-sm font-bold text-[#171426] dark:text-[#F4F2FA]">
                  Remove Middle Segment
                </span>
                <span className="text-xs text-[#77738A] dark:text-[#A7A2BD]">
                  Deletes the marked range and joins the remaining parts seamlessly
                </span>
              </button>
              <button
                type="button"
                onClick={() => setCutMode('keep-segment')}
                className={`rounded-xl border p-3.5 text-left cursor-pointer ${
                  cutMode === 'keep-segment'
                    ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20'
                    : 'border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428]'
                }`}
              >
                <span className="block text-sm font-bold text-[#171426] dark:text-[#F4F2FA]">
                  Keep Marked Segment Only
                </span>
                <span className="text-xs text-[#77738A] dark:text-[#A7A2BD]">
                  Extracts only the highlighted window as a standalone clip
                </span>
              </button>
            </div>

            {/* Visual Timeline Bar */}
            <div>
              <div className="h-5 w-full rounded-lg overflow-hidden relative bg-[#7C3AED]/20 dark:bg-[#7C3AED]/25 border border-[#EAE7F2] dark:border-[#2B2542]">
                <div
                  className={`absolute top-0 bottom-0 ${
                    cutMode === 'remove-middle' ? 'bg-[#F43F5E]/75' : 'bg-[#7C3AED]'
                  }`}
                  style={{ left: `${leftPct}%`, width: `${Math.max(2, widthPct)}%` }}
                />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                <span>00:00.0</span>
                <span>
                  {cutMode === 'remove-middle' ? 'Removed' : 'Kept'}: {formatDuration(cutStart, true)} –{' '}
                  {formatDuration(cutEnd, true)}
                </span>
                <span>{formatDuration(duration, true)}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cut-s" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                  Cut Start (seconds)
                </label>
                <input
                  id="cut-s"
                  type="number"
                  min={0}
                  max={Math.max(0, cutEnd - 0.1)}
                  step={0.1}
                  value={cutStart}
                  onChange={(e) => setCutStart(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
                />
              </div>
              <div>
                <label htmlFor="cut-e" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                  Cut End (seconds)
                </label>
                <input
                  id="cut-e"
                  type="number"
                  min={cutStart + 0.1}
                  max={duration || 3600}
                  step={0.1}
                  value={cutEnd}
                  onChange={(e) => setCutEnd(Math.max(cutStart + 0.1, Number(e.target.value) || 0))}
                  className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-2.5 text-sm text-[#171426] dark:text-[#F4F2FA] cursor-pointer">
              <input
                type="checkbox"
                checked={muteAudio}
                onChange={(e) => setMuteAudio(e.target.checked)}
                className="h-4 w-4 accent-[#7C3AED]"
              />
              <span>Output silent video (enable if your source clip has no audio track)</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={handleCut}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.45)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              <Slice className="h-4 w-4" />
              {state.isProcessing ? 'Cutting Video…' : 'Cut Video'}
            </button>
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={state.reset}
              className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>

          <ProcessingProgress progress={state.progress} isProcessing={state.isProcessing} />
          <ErrorAlert error={state.error} />

          {state.output && (
            <MediaResultPanel
              url={state.output.url}
              fileName={state.output.fileName}
              outputSize={state.output.size}
              originalSize={state.file.size}
              mediaType="video"
              onReset={state.reset}
            />
          )}
        </div>
      )}
    </div>
  );
}

// 13. Video Merger
export function VideoMergerTool() {
  const [clips, setClips] = useState<File[]>([]);
  const [canvas, setCanvas] = useState<'1280x720' | '1920x1080' | '1080x1920'>('1280x720');
  const [muteAudio, setMuteAudio] = useState(false);
  const [progress, setProgress] = useState<FfmpegProgressInfo | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<{ url: string; fileName: string; size: number } | null>(null);

  useEffect(() => {
    return () => {
      if (output?.url) URL.revokeObjectURL(output.url);
    };
  }, [output]);

  const handleAddFiles = (incoming: File[]) => {
    setError(null);
    setClips((prev) => [...prev, ...incoming].slice(0, 6));
  };

  const moveClip = (idx: number, dir: -1 | 1) => {
    setClips((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(target, 0, item);
      return copy;
    });
  };

  const removeClip = (idx: number) => {
    setClips((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleReset = () => {
    if (output?.url) URL.revokeObjectURL(output.url);
    setClips([]);
    setOutput(null);
    setError(null);
    setProgress(null);
  };

  const handleMerge = async () => {
    if (clips.length < 2) {
      setError('Please add at least 2 video clips to merge.');
      return;
    }

    setIsProcessing(true);
    setError(null);
    if (output?.url) {
      URL.revokeObjectURL(output.url);
      setOutput(null);
    }

    const [w, h] = canvas.split('x');
    const inputs = clips.map((file, i) => ({
      name: `clip_${i}.${getFileExtension(file.name)}`,
      file,
    }));

    const args: string[] = [];
    inputs.forEach((inp) => args.push('-i', inp.name));

    const filterParts: string[] = [];
    const concatStreams: string[] = [];

    inputs.forEach((_, i) => {
      filterParts.push(
        `[${i}:v]scale=${w}:${h}:force_original_aspect_ratio=decrease,pad=${w}:${h}:(ow-iw)/2:(oh-ih)/2:black,setsar=1,fps=30,format=yuv420p[v${i}]`
      );
      if (muteAudio) {
        concatStreams.push(`[v${i}]`);
      } else {
        filterParts.push(`[${i}:a]aresample=44100,aformat=channel_layouts=stereo[a${i}]`);
        concatStreams.push(`[v${i}][a${i}]`);
      }
    });

    const concatFilter = muteAudio
      ? `${concatStreams.join('')}concat=n=${inputs.length}:v=1:a=0[outv]`
      : `${concatStreams.join('')}concat=n=${inputs.length}:v=1:a=1[outv][outa]`;

    const outputName = `merged-${clips.length}-clips.mp4`;

    args.push(
      '-filter_complex',
      `${filterParts.join(';')};${concatFilter}`,
      '-map',
      '[outv]',
      ...(muteAudio ? [] : ['-map', '[outa]', '-c:a', 'aac', '-b:a', '128k']),
      '-c:v',
      'libx264',
      '-crf',
      '24',
      '-preset',
      'veryfast',
      '-movflags',
      '+faststart',
      outputName
    );

    try {
      const res = await runFfmpegJob({
        inputs,
        args,
        outputFileName: outputName,
        outputMimeType: 'video/mp4',
        onProgress: setProgress,
      });
      setOutput({ url: res.url, fileName: outputName, size: res.size });
    } catch (err) {
      setError(
        err instanceof Error
          ? `${err.message} (Tip: If any clip is silent without an audio track, enable "Mute output audio" before merging.)`
          : 'Merging failed.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <VideoDropzone
        multiple
        onFilesSelected={handleAddFiles}
        supportedFormats={['MP4', 'MOV', 'WebM', 'MKV']}
        maxFileSizeMB={300}
        disabled={isProcessing || clips.length >= 6}
        label={
          clips.length === 0
            ? 'Drop 2 to 6 video clips here to merge in order'
            : `Add more clips (${clips.length}/6 queued)`
        }
      />

      {clips.length > 0 && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] divide-y divide-[#EAE7F2] dark:divide-[#2B2542]">
            {clips.map((clip, idx) => (
              <div key={`${clip.name}-${idx}`} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs font-bold text-[#7C3AED] dark:text-[#C084FC] w-6 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] truncate">
                      {clip.name}
                    </p>
                    <p className="font-mono text-xs text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                      {formatBytes(clip.size)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0 || isProcessing}
                    onClick={() => moveClip(idx, -1)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] disabled:opacity-40 cursor-pointer"
                    aria-label="Move clip up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === clips.length - 1 || isProcessing}
                    onClick={() => moveClip(idx, 1)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] disabled:opacity-40 cursor-pointer"
                    aria-label="Move clip down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => removeClip(idx)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#EAE7F2] dark:border-[#2B2542] bg-white dark:bg-[#181428] text-[#F43F5E] cursor-pointer"
                    aria-label="Remove clip"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="merge-res" className="block text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1.5">
                Unified Output Resolution
              </label>
              <select
                id="merge-res"
                value={canvas}
                disabled={isProcessing}
                onChange={(e) => setCanvas(e.target.value as typeof canvas)}
                className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
              >
                <option value="1280x720">1280 × 720 (HD 16:9 — Fast)</option>
                <option value="1920x1080">1920 × 1080 (Full HD 16:9)</option>
                <option value="1080x1920">1080 × 1920 (Vertical 9:16)</option>
              </select>
            </div>
            <div className="flex items-end">
              <label className="flex w-full items-center gap-3 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3.5 py-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={muteAudio}
                  onChange={(e) => setMuteAudio(e.target.checked)}
                  className="h-4 w-4 accent-[#7C3AED]"
                />
                <span className="text-sm text-[#171426] dark:text-[#F4F2FA]">
                  Mute output audio (safe for silent clips)
                </span>
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={isProcessing || clips.length < 2}
              onClick={handleMerge}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.5)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              <Layers className="h-4 w-4" />
              {isProcessing ? 'Merging Clips…' : `Merge ${clips.length} Videos`}
            </button>
            <button
              type="button"
              disabled={isProcessing}
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Clear Queue
            </button>
          </div>
        </div>
      )}

      <ProcessingProgress progress={progress} isProcessing={isProcessing} />
      <ErrorAlert error={error} />

      {output && (
        <MediaResultPanel
          url={output.url}
          fileName={output.fileName}
          outputSize={output.size}
          mediaType="video"
          onReset={handleReset}
          extraMeta={`${clips.length} clips · ${canvas}`}
        />
      )}
    </div>
  );
}

// 14. Video Cropper
export function VideoCropperTool() {
  const state = useSingleEditorState();
  const [cropX, setCropX] = useState(0);
  const [cropY, setCropY] = useState(0);
  const [cropW, setCropW] = useState(640);
  const [cropH, setCropH] = useState(360);

  const srcW = state.probe?.width || 1280;
  const srcH = state.probe?.height || 720;

  useEffect(() => {
    if (state.probe && state.probe.width > 0 && state.probe.height > 0) {
      setCropX(0);
      setCropY(0);
      setCropW(makeEven(state.probe.width));
      setCropH(makeEven(state.probe.height));
    }
  }, [state.probe]);

  const applyRatioPreset = (ratioW: number, ratioH: number) => {
    const targetRatio = ratioW / ratioH;
    const sourceRatio = srcW / srcH;
    let w = srcW;
    let h = srcH;
    if (sourceRatio > targetRatio) {
      h = srcH;
      w = Math.round(srcH * targetRatio);
    } else {
      w = srcW;
      h = Math.round(srcW / targetRatio);
    }
    w = makeEven(Math.min(w, srcW));
    h = makeEven(Math.min(h, srcH));
    setCropW(w);
    setCropH(h);
    setCropX(Math.max(0, Math.floor((srcW - w) / 2)));
    setCropY(Math.max(0, Math.floor((srcH - h) / 2)));
  };

  const handleCrop = async () => {
    if (!state.file) return;
    const safeW = makeEven(Math.min(cropW, srcW));
    const safeH = makeEven(Math.min(cropH, srcH));
    const safeX = Math.max(0, Math.min(cropX, srcW - safeW));
    const safeY = Math.max(0, Math.min(cropY, srcH - safeH));

    state.setIsProcessing(true);
    state.setError(null);
    if (state.output?.url) {
      URL.revokeObjectURL(state.output.url);
      state.setOutput(null);
    }

    const ext = getFileExtension(state.file.name);
    const inputName = `input.${ext}`;
    const outputName = `${stripExtension(state.file.name)}-cropped-${safeW}x${safeH}.mp4`;

    try {
      const res = await runFfmpegJob({
        inputs: [{ name: inputName, file: state.file }],
        args: [
          '-i',
          inputName,
          '-vf',
          `crop=${safeW}:${safeH}:${safeX}:${safeY}`,
          '-c:v',
          'libx264',
          '-crf',
          '23',
          '-preset',
          'veryfast',
          '-pix_fmt',
          'yuv420p',
          '-c:a',
          'aac',
          '-b:a',
          '128k',
          '-movflags',
          '+faststart',
          outputName,
        ],
        outputFileName: outputName,
        outputMimeType: 'video/mp4',
        onProgress: state.setProgress,
      });
      state.setOutput({ url: res.url, fileName: outputName, size: res.size });
    } catch (err) {
      state.setError(err instanceof Error ? err.message : 'Cropping failed.');
    } finally {
      state.setIsProcessing(false);
    }
  };

  const leftPct = (cropX / srcW) * 100;
  const topPct = (cropY / srcH) * 100;
  const widthPct = (cropW / srcW) * 100;
  const heightPct = (cropH / srcH) * 100;

  return (
    <div className="space-y-6">
      {!state.file ? (
        <VideoDropzone
          onFilesSelected={state.selectFile}
          supportedFormats={['MP4', 'MOV', 'WebM', 'MKV']}
          maxFileSizeMB={300}
        />
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="relative overflow-hidden rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#100D1B]">
                {state.previewUrl && (
                  <div className="relative w-full" style={{ aspectRatio: `${srcW} / ${srcH}` }}>
                    <video
                      src={state.previewUrl}
                      controls
                      playsInline
                      className="h-full w-full object-contain"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute border-2 border-[#FACC15] shadow-[0_0_0_9999px_rgba(16,13,27,0.52)]"
                      style={{
                        left: `${leftPct}%`,
                        top: `${topPct}%`,
                        width: `${widthPct}%`,
                        height: `${heightPct}%`,
                      }}
                    />
                  </div>
                )}
              </div>
              <p className="text-xs font-mono text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                Source: {srcW} × {srcH} · Active Crop: {makeEven(cropW)} × {makeEven(cropH)} at ({cropX}, {cropY})
              </p>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div>
                <p className="text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2">
                  Aspect Ratio Presets
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'Full Frame', w: srcW, h: srcH },
                    { label: '16:9', w: 16, h: 9 },
                    { label: '9:16', w: 9, h: 16 },
                    { label: '1:1', w: 1, h: 1 },
                    { label: '4:5', w: 4, h: 5 },
                    { label: '4:3', w: 4, h: 3 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => applyRatioPreset(preset.w, preset.h)}
                      className="rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3 py-2 text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] hover:border-[#7C3AED] cursor-pointer"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="crop-w" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1">
                    Width (px)
                  </label>
                  <input
                    id="crop-w"
                    type="number"
                    min={64}
                    max={srcW}
                    step={2}
                    value={cropW}
                    onChange={(e) => {
                      const val = Math.max(64, Math.min(srcW, Number(e.target.value) || 64));
                      setCropW(val);
                      setCropX((x) => Math.min(x, srcW - val));
                    }}
                    className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3 py-2 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
                  />
                </div>
                <div>
                  <label htmlFor="crop-h" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1">
                    Height (px)
                  </label>
                  <input
                    id="crop-h"
                    type="number"
                    min={64}
                    max={srcH}
                    step={2}
                    value={cropH}
                    onChange={(e) => {
                      const val = Math.max(64, Math.min(srcH, Number(e.target.value) || 64));
                      setCropH(val);
                      setCropY((y) => Math.min(y, srcH - val));
                    }}
                    className="w-full rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] px-3 py-2 font-mono text-sm text-[#171426] dark:text-[#F4F2FA]"
                  />
                </div>
                <div>
                  <label htmlFor="crop-x" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1">
                    Offset X (px)
                  </label>
                  <input
                    id="crop-x"
                    type="range"
                    min={0}
                    max={Math.max(0, srcW - cropW)}
                    value={cropX}
                    onChange={(e) => setCropX(Number(e.target.value))}
                    className="rvb-slider w-full mt-2"
                  />
                </div>
                <div>
                  <label htmlFor="crop-y" className="block text-xs font-semibold text-[#171426] dark:text-[#F4F2FA] mb-1">
                    Offset Y (px)
                  </label>
                  <input
                    id="crop-y"
                    type="range"
                    min={0}
                    max={Math.max(0, srcH - cropH)}
                    value={cropY}
                    onChange={(e) => setCropY(Number(e.target.value))}
                    className="rvb-slider w-full mt-2"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  disabled={state.isProcessing}
                  onClick={handleCrop}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.5)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                >
                  <Crop className="h-4 w-4" />
                  {state.isProcessing ? 'Cropping Video…' : 'Crop Video'}
                </button>
                <button
                  type="button"
                  disabled={state.isProcessing}
                  onClick={state.reset}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </button>
              </div>
            </div>
          </div>

          <ProcessingProgress progress={state.progress} isProcessing={state.isProcessing} />
          <ErrorAlert error={state.error} />

          {state.output && (
            <MediaResultPanel
              url={state.output.url}
              fileName={state.output.fileName}
              outputSize={state.output.size}
              originalSize={state.file.size}
              mediaType="video"
              onReset={state.reset}
              extraMeta={`${makeEven(cropW)}×${makeEven(cropH)}`}
            />
          )}
        </div>
      )}
    </div>
  );
}

// 15. Video Rotator
export function VideoRotatorTool() {
  const state = useSingleEditorState();
  const [rotation, setRotation] = useState<0 | 90 | 180 | 270>(90);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);

  const handleRotate = async () => {
    if (!state.file) return;
    if (rotation === 0 && !flipH && !flipV) {
      state.setError('Select a rotation angle or flip direction before applying.');
      return;
    }

    state.setIsProcessing(true);
    state.setError(null);
    if (state.output?.url) {
      URL.revokeObjectURL(state.output.url);
      state.setOutput(null);
    }

    const ext = getFileExtension(state.file.name);
    const inputName = `input.${ext}`;
    const outputName = `${stripExtension(state.file.name)}-rotated.mp4`;

    const filters: string[] = [];
    if (rotation === 90) filters.push('transpose=1');
    if (rotation === 180) filters.push('transpose=1,transpose=1');
    if (rotation === 270) filters.push('transpose=2');
    if (flipH) filters.push('hflip');
    if (flipV) filters.push('vflip');

    try {
      const res = await runFfmpegJob({
        inputs: [{ name: inputName, file: state.file }],
        args: [
          '-i',
          inputName,
          '-vf',
          filters.join(','),
          '-c:v',
          'libx264',
          '-crf',
          '23',
          '-preset',
          'veryfast',
          '-pix_fmt',
          'yuv420p',
          '-c:a',
          'copy',
          '-movflags',
          '+faststart',
          outputName,
        ],
        outputFileName: outputName,
        outputMimeType: 'video/mp4',
        onProgress: state.setProgress,
      });
      state.setOutput({ url: res.url, fileName: outputName, size: res.size });
    } catch (err) {
      state.setError(err instanceof Error ? err.message : 'Rotation failed.');
    } finally {
      state.setIsProcessing(false);
    }
  };

  const transformCss = `rotate(${rotation}deg) scaleX(${flipH ? -1 : 1}) scaleY(${flipV ? -1 : 1})`;

  return (
    <div className="space-y-6">
      {!state.file ? (
        <VideoDropzone
          onFilesSelected={state.selectFile}
          supportedFormats={['MP4', 'MOV', 'WebM', 'MKV']}
          maxFileSizeMB={300}
        />
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#100D1B] p-6 flex items-center justify-center min-h-[300px]">
              {state.previewUrl && (
                <video
                  src={state.previewUrl}
                  controls
                  playsInline
                  style={{ transform: transformCss }}
                  className="max-h-[240px] max-w-full rounded-lg transition-transform duration-200"
                />
              )}
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div>
                <p className="text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2">
                  Rotation Angle
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {([0, 90, 180, 270] as const).map((deg) => (
                    <button
                      key={deg}
                      type="button"
                      onClick={() => setRotation(deg)}
                      className={`rounded-xl border py-2.5 font-mono text-sm font-bold cursor-pointer ${
                        rotation === deg
                          ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 text-[#7C3AED] dark:text-[#C084FC]'
                          : 'border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] text-[#171426] dark:text-[#F4F2FA]'
                      }`}
                    >
                      {deg}°
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2">
                  Mirror / Flip
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFlipH((v) => !v)}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-medium cursor-pointer ${
                      flipH
                        ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 text-[#7C3AED] dark:text-[#C084FC]'
                        : 'border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] text-[#171426] dark:text-[#F4F2FA]'
                    }`}
                  >
                    <FlipHorizontal2 className="h-4 w-4" />
                    Flip Horizontal
                  </button>
                  <button
                    type="button"
                    onClick={() => setFlipV((v) => !v)}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-medium cursor-pointer ${
                      flipV
                        ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 text-[#7C3AED] dark:text-[#C084FC]'
                        : 'border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] text-[#171426] dark:text-[#F4F2FA]'
                    }`}
                  >
                    <FlipVertical2 className="h-4 w-4" />
                    Flip Vertical
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  disabled={state.isProcessing}
                  onClick={handleRotate}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.5)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                >
                  <RotateCw className="h-4 w-4" />
                  {state.isProcessing ? 'Applying Rotation…' : 'Apply Rotation'}
                </button>
                <button
                  type="button"
                  disabled={state.isProcessing}
                  onClick={state.reset}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </button>
              </div>
            </div>
          </div>

          <ProcessingProgress progress={state.progress} isProcessing={state.isProcessing} />
          <ErrorAlert error={state.error} />

          {state.output && (
            <MediaResultPanel
              url={state.output.url}
              fileName={state.output.fileName}
              outputSize={state.output.size}
              originalSize={state.file.size}
              mediaType="video"
              onReset={state.reset}
              extraMeta={`Rotated ${rotation}°${flipH ? ' · Flip H' : ''}${flipV ? ' · Flip V' : ''}`}
            />
          )}
        </div>
      )}
    </div>
  );
}

// 16. Video Speed Changer
export function VideoSpeedChangerTool() {
  const state = useSingleEditorState();
  const [speed, setSpeed] = useState(1.5);
  const [muteAudio, setMuteAudio] = useState(false);

  const buildAtempoChain = (s: number): string => {
    if (s === 0.25) return 'atempo=0.5,atempo=0.5';
    if (s === 3) return 'atempo=2.0,atempo=1.5';
    if (s === 4) return 'atempo=2.0,atempo=2.0';
    return `atempo=${s}`;
  };

  const handleSpeed = async () => {
    if (!state.file) return;
    state.setIsProcessing(true);
    state.setError(null);
    if (state.output?.url) {
      URL.revokeObjectURL(state.output.url);
      state.setOutput(null);
    }

    const ext = getFileExtension(state.file.name);
    const inputName = `input.${ext}`;
    const outputName = `${stripExtension(state.file.name)}-${speed}x.mp4`;
    const ptsExpr = (1 / speed).toFixed(4);

    const args = [
      '-i',
      inputName,
      '-filter:v',
      `setpts=${ptsExpr}*PTS`,
      ...(muteAudio ? ['-an'] : ['-filter:a', buildAtempoChain(speed), '-c:a', 'aac', '-b:a', '128k']),
      '-c:v',
      'libx264',
      '-crf',
      '23',
      '-preset',
      'veryfast',
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      outputName,
    ];

    try {
      const res = await runFfmpegJob({
        inputs: [{ name: inputName, file: state.file }],
        args,
        outputFileName: outputName,
        outputMimeType: 'video/mp4',
        onProgress: state.setProgress,
      });
      state.setOutput({ url: res.url, fileName: outputName, size: res.size });
    } catch (err) {
      state.setError(
        err instanceof Error
          ? `${err.message} (Tip: If your video has no audio track, check "Mute audio" before exporting.)`
          : 'Speed adjustment failed.'
      );
    } finally {
      state.setIsProcessing(false);
    }
  };

  const newDuration = state.probe?.duration ? state.probe.duration / speed : null;

  return (
    <div className="space-y-6">
      {!state.file ? (
        <VideoDropzone
          onFilesSelected={state.selectFile}
          supportedFormats={['MP4', 'MOV', 'WebM', 'MKV']}
          maxFileSizeMB={250}
        />
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
            <div>
              <p className="font-semibold text-[#171426] dark:text-[#F4F2FA]">{state.file.name}</p>
              <p className="font-mono text-xs text-[#77738A] dark:text-[#A7A2BD] tabular-nums">
                Original: {state.probe ? formatDuration(state.probe.duration, true) : formatBytes(state.file.size)}
                {newDuration !== null && (
                  <>
                    {' → '}
                    <span className="font-semibold text-[#7C3AED] dark:text-[#C084FC]">
                      New Duration: {formatDuration(newDuration, true)} ({speed}×)
                    </span>
                  </>
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={state.reset}
              className="text-xs font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline cursor-pointer self-start sm:self-auto"
            >
              Change file
            </button>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#171426] dark:text-[#F4F2FA] mb-2.5">
              Playback Speed Multiplier
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {[0.25, 0.5, 0.75, 1.25, 1.5, 2, 3, 4].map((val) => (
                <button
                  key={val}
                  type="button"
                  disabled={state.isProcessing}
                  onClick={() => setSpeed(val)}
                  className={`rounded-xl border py-2.5 font-mono text-sm font-bold cursor-pointer ${
                    speed === val
                      ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 text-[#7C3AED] dark:text-[#C084FC]'
                      : 'border-[#EAE7F2] dark:border-[#2B2542] bg-[#FAF9FF] dark:bg-[#141022] text-[#171426] dark:text-[#F4F2FA]'
                  }`}
                >
                  {val}×
                </button>
              ))}
            </div>
          </div>

          <label className="inline-flex items-center gap-2.5 text-sm text-[#171426] dark:text-[#F4F2FA] cursor-pointer">
            <input
              type="checkbox"
              checked={muteAudio}
              onChange={(e) => setMuteAudio(e.target.checked)}
              className="h-4 w-4 accent-[#7C3AED]"
            />
            <span>Mute audio (recommended for silent timelapses or silent source videos)</span>
          </label>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={handleSpeed}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(124,58,237,0.5)] hover:opacity-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              <Gauge className="h-4 w-4" />
              {state.isProcessing ? 'Adjusting Speed…' : `Export at ${speed}× Speed`}
            </button>
            <button
              type="button"
              disabled={state.isProcessing}
              onClick={state.reset}
              className="inline-flex items-center gap-2 rounded-xl border border-[#EAE7F2] dark:border-[#2B2542] px-4 py-3 text-sm font-medium text-[#171426] dark:text-[#F4F2FA] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>

          <ProcessingProgress progress={state.progress} isProcessing={state.isProcessing} />
          <ErrorAlert error={state.error} />

          {state.output && (
            <MediaResultPanel
              url={state.output.url}
              fileName={state.output.fileName}
              outputSize={state.output.size}
              originalSize={state.file.size}
              mediaType="video"
              onReset={state.reset}
              extraMeta={`${speed}× Speed`}
            />
          )}
        </div>
      )}
    </div>
  );
}
