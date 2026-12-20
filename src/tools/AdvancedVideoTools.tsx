import { Camera, Download, Monitor, RotateCcw, Square, Trash2, Upload, Video, VolumeX } from 'lucide-react';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { ErrorAlert, MediaResultPanel, ProcessingProgress } from '../components/ProcessingStatus';
import { VideoDropzone } from '../components/VideoDropzone';
import { extractGifFramesWithFfmpeg, FfmpegProgressInfo, runFfmpegJob, triggerDownload } from '../utils/ffmpegEngine';
import { formatBytes, formatDuration, getFileExtension, stripExtension } from '../utils/videoHelpers';

// 11. Video Muter (Lossless FFmpeg -c:v copy -an)
export function VideoMuterTool() {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState<FfmpegProgressInfo | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ url: string; fileName: string; size: number } | null>(null);

  const reset = () => {
    if (result?.url) URL.revokeObjectURL(result.url);
    setFile(null);
    setResult(null);
    setError(null);
    setProgress(null);
  };

  const handleMute = async () => {
    if (!file) return;
    setIsProcessing(true);
    setError(null);
    try {
      const ext = getFileExtension(file.name);
      const outExt = ['mp4', 'mov', 'webm', 'mkv'].includes(ext) ? ext : 'mp4';
      const outputFileName = `${stripExtension(file.name)}-muted.${outExt}`;
      const res = await runFfmpegJob({
        inputs: [{ name: `input.${outExt}`, file }],
        args: ['-i', `input.${outExt}`, '-c:v', 'copy', '-an', outputFileName],
        outputFileName,
        outputMimeType: file.type || `video/${outExt}`,
        onProgress: setProgress,
      });
      setResult({ url: res.url, fileName: res.outputName, size: res.size });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to mute video.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <VideoDropzone
          onFilesSelected={(files) => setFile(files[0])}
          supportedFormats={['MP4', 'MOV', 'WebM', 'MKV']}
          maxFileSizeMB={300}
          label="Drop a video clip to strip its audio track losslessly"
        />
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] p-4">
            <div className="min-w-0">
              <p className="font-semibold text-sm text-[#101B3D] dark:text-white truncate">{file.name}</p>
              <p className="font-mono text-xs text-[#5B688A] dark:text-[#9AB0D1]">{formatBytes(file.size)}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={handleMute} disabled={isProcessing} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9333EA] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer disabled:opacity-60">
                <VolumeX className="h-4 w-4" /> Mute Video
              </button>
              <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] px-4 py-2.5 text-sm font-medium text-[#101B3D] dark:text-white cursor-pointer">
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
            </div>
          </div>
          <ProcessingProgress progress={progress} isProcessing={isProcessing} />
          <ErrorAlert error={error} />
          {result && (
            <MediaResultPanel
              url={result.url}
              fileName={result.fileName}
              outputSize={result.size}
              originalSize={file.size}
              mediaType="video"
              onReset={reset}
              extraMeta="Audio removed (stream copy)"
            />
          )}
        </div>
      )}
    </div>
  );
}

// 12. Audio & Video Duration Checker
export function AudioVideoDurationCheckerTool() {
  const [rows, setRows] = useState<{ name: string; type: string; size: number; duration: number }[]>([]);

  const readDuration = (file: File) =>
    new Promise<number>((resolve) => {
      const url = URL.createObjectURL(file);
      const isAudio = file.type.startsWith('audio/');
      const el = document.createElement(isAudio ? 'audio' : 'video');
      el.preload = 'metadata';
      const done = (val: number) => {
        URL.revokeObjectURL(url);
        resolve(Number.isFinite(val) ? val : 0);
      };
      el.onloadedmetadata = () => done(el.duration);
      el.onerror = () => done(0);
      el.src = url;
    });

  const onSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const added = await Promise.all(
      files.map(async (f) => ({
        name: f.name,
        type: f.type || 'media',
        size: f.size,
        duration: await readDuration(f),
      }))
    );
    setRows((p) => [...p, ...added]);
    e.target.value = '';
  };

  const totalSec = rows.reduce((s, r) => s + r.duration, 0);
  const avgSec = rows.length ? totalSec / rows.length : 0;

  return (
    <div className="space-y-5">
      <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#C7D2FE] dark:border-[#243B5E] bg-[#F1F7FC] dark:bg-[#0B1638] px-6 py-9 text-center cursor-pointer hover:border-[#06B6D4]">
        <input type="file" multiple accept="video/*,audio/*" onChange={onSelect} className="hidden" />
        <Upload className="h-7 w-7 text-[#06B6D4] mb-2" />
        <span className="text-sm font-bold text-[#101B3D] dark:text-white">Drop multiple audio or video files to check durations</span>
      </label>

      {rows.length > 0 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-[#F1F7FC] dark:bg-[#071A2D] p-4 border border-[#D4E2F2] dark:border-[#1E3456]">
              <p className="text-xs text-[#5B688A] dark:text-[#9AB0D1]">Files Checked</p>
              <p className="font-mono text-2xl font-bold text-[#101B3D] dark:text-white tabular-nums">{rows.length}</p>
            </div>
            <div className="rounded-xl bg-[#F1F7FC] dark:bg-[#071A2D] p-4 border border-[#D4E2F2] dark:border-[#1E3456]">
              <p className="text-xs text-[#5B688A] dark:text-[#9AB0D1]">Combined Runtime</p>
              <p className="font-mono text-2xl font-bold text-[#9333EA] dark:text-[#22D3EE] tabular-nums">{formatDuration(totalSec)}</p>
            </div>
            <div className="rounded-xl bg-[#F1F7FC] dark:bg-[#071A2D] p-4 border border-[#D4E2F2] dark:border-[#1E3456]">
              <p className="text-xs text-[#5B688A] dark:text-[#9AB0D1]">Average Length</p>
              <p className="font-mono text-2xl font-bold text-[#0EA5E9] tabular-nums">{formatDuration(avgSec)}</p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#D4E2F2] dark:border-[#1E3456]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#F1F7FC] dark:bg-[#071A2D] text-[#5B688A] dark:text-[#9AB0D1]">
                <tr><th className="px-4 py-2.5">File</th><th className="px-4 py-2.5">Duration</th><th className="px-4 py-2.5">Size</th></tr>
              </thead>
              <tbody className="divide-y divide-[#E6EEF7] dark:divide-[#1E3456] font-mono tabular-nums text-[#101B3D] dark:text-white">
                {rows.map((r, i) => (
                  <tr key={`${r.name}-${i}`}>
                    <td className="px-4 py-2.5 font-sans max-w-[260px] truncate">{r.name}</td>
                    <td className="px-4 py-2.5">{formatDuration(r.duration, true)}</td>
                    <td className="px-4 py-2.5">{formatBytes(r.size)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button type="button" onClick={() => setRows([])} className="inline-flex items-center gap-1.5 rounded-xl border border-[#F43F5E]/40 px-4 py-2 text-xs font-semibold text-[#E11D48] dark:text-[#FDA4AF] cursor-pointer">
            <Trash2 className="h-3.5 w-3.5" /> Clear List
          </button>
        </div>
      )}
    </div>
  );
}

// 13. Video Effects & Filters Adjuster
export function VideoEffectsAdjusterTool() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [brightness, setBrightness] = useState(0); // -0.5 to 0.5
  const [contrast, setContrast] = useState(1); // 0.5 to 1.8
  const [saturation, setSaturation] = useState(1); // 0 to 2
  const [progress, setProgress] = useState<FfmpegProgressInfo | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ url: string; fileName: string; size: number } | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (result?.url) URL.revokeObjectURL(result.url);
    };
  }, [previewUrl, result]);

  const handleSelect = (files: File[]) => {
    const f = files[0];
    setFile(f);
    setPreviewUrl(URL.createObjectURL(f));
    setResult(null);
    setError(null);
  };

  const cssFilter = `brightness(${(1 + brightness).toFixed(2)}) contrast(${contrast.toFixed(2)}) saturate(${saturation.toFixed(2)})`;

  const saveSnapshot = () => {
    const v = videoRef.current;
    if (!v || !v.videoWidth) return;
    const c = document.createElement('canvas');
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.filter = cssFilter;
    ctx.drawImage(v, 0, 0, c.width, c.height);
    const url = c.toDataURL('image/png');
    triggerDownload(url, `${stripExtension(file?.name || 'frame')}-filtered.png`);
  };

  const exportFilteredVideo = async () => {
    if (!file) return;
    setIsProcessing(true);
    setError(null);
    try {
      const outputFileName = `${stripExtension(file.name)}-filtered.mp4`;
      const vf = `eq=brightness=${brightness.toFixed(2)}:contrast=${contrast.toFixed(2)}:saturation=${saturation.toFixed(2)}`;
      const res = await runFfmpegJob({
        inputs: [{ name: 'input.mp4', file }],
        args: ['-i', 'input.mp4', '-vf', vf, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24', '-c:a', 'copy', '-movflags', '+faststart', outputFileName],
        outputFileName,
        outputMimeType: 'video/mp4',
        onProgress: setProgress,
      });
      setResult({ url: res.url, fileName: res.outputName, size: res.size });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to apply video filters.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <VideoDropzone
          onFilesSelected={handleSelect}
          supportedFormats={['MP4', 'MOV', 'WebM']}
          maxFileSizeMB={200}
          label="Drop a video to adjust brightness, contrast, and saturation"
        />
      ) : (
        <div className="space-y-5">
          <div className="rounded-2xl overflow-hidden bg-[#071A2D] border border-[#1E3456]">
            {previewUrl && (
              <video ref={videoRef} src={previewUrl} controls playsInline style={{ filter: cssFilter }} className="w-full max-h-[380px] object-contain mx-auto" />
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Reset', b: 0, c: 1, s: 1 },
              { label: 'Bright Pop', b: 0.12, c: 1.12, s: 1.2 },
              { label: 'Cinema Contrast', b: -0.04, c: 1.25, s: 1.05 },
              { label: 'Black & White', b: 0, c: 1.18, s: 0 },
              { label: 'Vivid Creator', b: 0.05, c: 1.1, s: 1.4 },
            ].map((p) => (
              <button key={p.label} type="button" onClick={() => { setBrightness(p.b); setContrast(p.c); setSaturation(p.s); }} className="rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] px-3 py-1.5 text-xs font-semibold text-[#101B3D] dark:text-white cursor-pointer">
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="space-y-1.5">
              <span className="text-xs font-semibold text-[#101B3D] dark:text-white font-mono">Brightness ({brightness.toFixed(2)})</span>
              <input type="range" min={-0.5} max={0.5} step={0.02} value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="w-full rvb-slider" />
            </label>
            <label className="space-y-1.5">
              <span className="text-xs font-semibold text-[#101B3D] dark:text-white font-mono">Contrast ({contrast.toFixed(2)})</span>
              <input type="range" min={0.5} max={1.8} step={0.02} value={contrast} onChange={(e) => setContrast(Number(e.target.value))} className="w-full rvb-slider" />
            </label>
            <label className="space-y-1.5">
              <span className="text-xs font-semibold text-[#101B3D] dark:text-white font-mono">Saturation ({saturation.toFixed(2)})</span>
              <input type="range" min={0} max={2} step={0.05} value={saturation} onChange={(e) => setSaturation(Number(e.target.value))} className="w-full rvb-slider" />
            </label>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button type="button" onClick={exportFilteredVideo} disabled={isProcessing} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9333EA] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer disabled:opacity-60">
              Export Filtered MP4
            </button>
            <button type="button" onClick={saveSnapshot} className="inline-flex items-center gap-2 rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] px-4 py-2.5 text-sm font-semibold text-[#101B3D] dark:text-white cursor-pointer">
              <Download className="h-4 w-4" /> Save Frame PNG
            </button>
            <button type="button" onClick={() => { setFile(null); setPreviewUrl(null); setResult(null); }} className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] px-4 py-2.5 text-sm font-medium text-[#101B3D] dark:text-white cursor-pointer">
              <RotateCcw className="h-4 w-4" /> New File
            </button>
          </div>

          <ProcessingProgress progress={progress} isProcessing={isProcessing} />
          <ErrorAlert error={error} />
          {result && (
            <MediaResultPanel url={result.url} fileName={result.fileName} outputSize={result.size} originalSize={file.size} mediaType="video" onReset={() => setResult(null)} />
          )}
        </div>
      )}
    </div>
  );
}

// 14. Online Screen Recorder (Real getDisplayMedia + MediaRecorder)
export function ScreenRecorderTool() {
  const [recording, setRecording] = useState(false);
  const [includeMic, setIncludeMic] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState(0);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);

  const stop = () => {
    recorderRef.current?.stop();
    streamRef.current?.getTracks().forEach((t) => t.stop());
    if (timerRef.current) window.clearInterval(timerRef.current);
    setRecording(false);
  };

  useEffect(() => () => { if (timerRef.current) window.clearInterval(timerRef.current); streamRef.current?.getTracks().forEach((t) => t.stop()); }, []);

  const start = async () => {
    setError(null);
    if (!navigator.mediaDevices?.getDisplayMedia) {
      setError('Screen recording is not supported on this browser/device. Try desktop Chrome, Edge, Firefox, or Safari.');
      return;
    }
    try {
      const displayStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      let combined = displayStream;
      if (includeMic) {
        try {
          const mic = await navigator.mediaDevices.getUserMedia({ audio: true });
          combined = new MediaStream([...displayStream.getTracks(), ...mic.getAudioTracks()]);
        } catch {
          // continue without mic if denied
        }
      }
      streamRef.current = combined;
      const chunks: Blob[] = [];
      const mr = new MediaRecorder(combined, { mimeType: MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : 'video/webm' });
      recorderRef.current = mr;
      mr.ondataavailable = (ev) => { if (ev.data.size > 0) chunks.push(ev.data); };
      mr.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        if (resultUrl) URL.revokeObjectURL(resultUrl);
        setResultUrl(URL.createObjectURL(blob));
        setResultSize(blob.size);
      };
      displayStream.getVideoTracks()[0].onended = () => { if (mr.state !== 'inactive') stop(); };
      setElapsed(0);
      mr.start();
      setRecording(true);
      timerRef.current = window.setInterval(() => setElapsed((s) => s + 1), 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Screen capture permission was cancelled.');
    }
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] p-6 text-center space-y-4">
        <Monitor className="h-10 w-10 mx-auto text-[#F43F5E]" />
        <p className="font-mono text-2xl font-bold text-[#101B3D] dark:text-white tabular-nums">{formatDuration(elapsed)}</p>
        <label className="inline-flex items-center gap-2 text-xs font-medium text-[#5B688A] dark:text-[#9AB0D1] cursor-pointer">
          <input type="checkbox" checked={includeMic} onChange={(e) => setIncludeMic(e.target.checked)} disabled={recording} />
          Include microphone audio
        </label>
        <div className="flex justify-center gap-3">
          {!recording ? (
            <button type="button" onClick={start} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F43F5E] to-[#9333EA] px-6 py-3 text-sm font-semibold text-white cursor-pointer">
              <Video className="h-4 w-4" /> Start Screen Recording
            </button>
          ) : (
            <button type="button" onClick={stop} className="inline-flex items-center gap-2 rounded-xl bg-[#E11D48] px-6 py-3 text-sm font-semibold text-white cursor-pointer">
              <Square className="h-4 w-4 fill-current" /> Stop Recording
            </button>
          )}
        </div>
      </div>
      <ErrorAlert error={error} />
      {resultUrl && (
        <MediaResultPanel url={resultUrl} fileName="rajvideobox-screen-recording.webm" outputSize={resultSize} mediaType="video" onReset={() => setResultUrl(null)} />
      )}
    </div>
  );
}

// 15. Online Webcam Recorder (Real getUserMedia + MediaRecorder)
export function WebcamRecorderTool() {
  const previewRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<number | null>(null);
  const [ready, setReady] = useState(false);
  const [recording, setRecording] = useState(false);
  const [mirror, setMirror] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState(0);

  useEffect(() => () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
  }, []);

  const enableCamera = async () => {
    setError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setError('Camera capture is not supported in this browser.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (previewRef.current) previewRef.current.srcObject = stream;
      setReady(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Camera permission was denied.');
    }
  };

  const startRec = () => {
    if (!streamRef.current) return;
    const chunks: Blob[] = [];
    const mr = new MediaRecorder(streamRef.current);
    recorderRef.current = mr;
    mr.ondataavailable = (ev) => { if (ev.data.size > 0) chunks.push(ev.data); };
    mr.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      setResultUrl(URL.createObjectURL(blob));
      setResultSize(blob.size);
    };
    setElapsed(0);
    mr.start();
    setRecording(true);
    timerRef.current = window.setInterval(() => setElapsed((s) => s + 1), 1000);
  };

  const stopRec = () => {
    recorderRef.current?.stop();
    if (timerRef.current) window.clearInterval(timerRef.current);
    setRecording(false);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl overflow-hidden bg-[#071A2D] border border-[#1E3456] aspect-video max-h-[380px] flex items-center justify-center relative">
        <video ref={previewRef} autoPlay muted playsInline className={`w-full h-full object-cover ${mirror ? 'scale-x-[-1]' : ''} ${ready ? 'block' : 'hidden'}`} />
        {!ready && (
          <div className="text-center space-y-3 p-6">
            <Camera className="h-10 w-10 mx-auto text-[#06B6D4]" />
            <button type="button" onClick={enableCamera} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9333EA] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer">
              Enable Camera
            </button>
          </div>
        )}
      </div>
      {ready && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-[#5B688A] dark:text-[#9AB0D1] cursor-pointer">
            <input type="checkbox" checked={mirror} onChange={(e) => setMirror(e.target.checked)} />
            Mirror preview
          </label>
          <span className="font-mono text-sm font-bold text-[#101B3D] dark:text-white tabular-nums">{formatDuration(elapsed)}</span>
          {!recording ? (
            <button type="button" onClick={startRec} className="inline-flex items-center gap-2 rounded-xl bg-[#F43F5E] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer">Record</button>
          ) : (
            <button type="button" onClick={stopRec} className="inline-flex items-center gap-2 rounded-xl bg-[#E11D48] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer">
              <Square className="h-4 w-4 fill-current" /> Stop
            </button>
          )}
        </div>
      )}
      <ErrorAlert error={error} />
      {resultUrl && (
        <MediaResultPanel url={resultUrl} fileName="rajvideobox-webcam.webm" outputSize={resultSize} mediaType="video" onReset={() => setResultUrl(null)} />
      )}
    </div>
  );
}

// 16. GIF Resizer
export function GifResizerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [width, setWidth] = useState(480);
  const [fps, setFps] = useState(12);
  const [progress, setProgress] = useState<FfmpegProgressInfo | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ url: string; fileName: string; size: number } | null>(null);

  const onSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) { setFile(f); setResult(null); setError(null); }
  };

  const handleResize = async () => {
    if (!file) return;
    setIsProcessing(true);
    setError(null);
    try {
      const outputFileName = `${stripExtension(file.name)}-${width}px.gif`;
      const vf = `fps=${fps},scale=${width}:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse`;
      const res = await runFfmpegJob({
        inputs: [{ name: 'input.gif', file }],
        args: ['-i', 'input.gif', '-vf', vf, '-loop', '0', outputFileName],
        outputFileName,
        outputMimeType: 'image/gif',
        onProgress: setProgress,
      });
      setResult({ url: res.url, fileName: res.outputName, size: res.size });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resize GIF.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-5">
      {!file ? (
        <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#C7D2FE] dark:border-[#243B5E] bg-[#F1F7FC] dark:bg-[#0B1638] px-6 py-10 text-center cursor-pointer hover:border-[#9333EA]">
          <input type="file" accept=".gif,image/gif" onChange={onSelect} className="hidden" />
          <Upload className="h-8 w-8 text-[#9333EA] mb-2" />
          <span className="text-sm font-bold text-[#101B3D] dark:text-white">Upload an animated GIF to resize and optimize</span>
        </label>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5">
              <span className="text-xs font-semibold text-[#101B3D] dark:text-white font-mono">Target Width: {width} px</span>
              <input type="range" min={200} max={720} step={20} value={width} onChange={(e) => setWidth(Number(e.target.value))} className="w-full rvb-slider" />
            </label>
            <label className="space-y-1.5">
              <span className="text-xs font-semibold text-[#101B3D] dark:text-white font-mono">Frame Rate: {fps} fps</span>
              <input type="range" min={6} max={20} step={1} value={fps} onChange={(e) => setFps(Number(e.target.value))} className="w-full rvb-slider" />
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={handleResize} disabled={isProcessing} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9333EA] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer disabled:opacity-60">Resize GIF</button>
            <button type="button" onClick={() => { setFile(null); setResult(null); }} className="rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] px-4 py-2.5 text-sm text-[#101B3D] dark:text-white cursor-pointer">Reset</button>
          </div>
          <ProcessingProgress progress={progress} isProcessing={isProcessing} />
          <ErrorAlert error={error} />
          {result && (
            <MediaResultPanel url={result.url} fileName={result.fileName} outputSize={result.size} originalSize={file.size} mediaType="image" onReset={() => setResult(null)} />
          )}
        </div>
      )}
    </div>
  );
}

// 17. GIF Frame Extractor
export function GifFrameExtractorTool() {
  const [file, setFile] = useState<File | null>(null);
  const [maxFrames, setMaxFrames] = useState(12);
  const [progress, setProgress] = useState<FfmpegProgressInfo | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [frames, setFrames] = useState<{ index: number; url: string; size: number; fileName: string }[]>([]);

  const handleExtract = async () => {
    if (!file) return;
    setIsProcessing(true);
    setError(null);
    frames.forEach((f) => URL.revokeObjectURL(f.url));
    setFrames([]);
    try {
      const out = await extractGifFramesWithFfmpeg({ file, maxFrames, onProgress: setProgress });
      setFrames(out);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to extract GIF frames.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-5">
      {!file ? (
        <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#C7D2FE] dark:border-[#243B5E] bg-[#F1F7FC] dark:bg-[#0B1638] px-6 py-10 text-center cursor-pointer hover:border-[#9333EA]">
          <input type="file" accept=".gif,image/gif" onChange={(e) => { const f = e.target.files?.[0]; if (f) setFile(f); }} className="hidden" />
          <Upload className="h-8 w-8 text-[#0EA5E9] mb-2" />
          <span className="text-sm font-bold text-[#101B3D] dark:text-white">Upload an animated GIF to extract PNG frames</span>
        </label>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="text-xs font-semibold text-[#101B3D] dark:text-white flex items-center gap-2">
              Max frames:
              <input type="number" min={1} max={24} value={maxFrames} onChange={(e) => setMaxFrames(Math.min(24, Math.max(1, Number(e.target.value) || 12)))} className="w-20 rounded-lg border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] px-2 py-1 font-mono" />
            </label>
            <div className="flex gap-2">
              <button type="button" onClick={handleExtract} disabled={isProcessing} className="rounded-xl bg-gradient-to-r from-[#9333EA] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer disabled:opacity-60">Extract PNG Frames</button>
              <button type="button" onClick={() => { frames.forEach((f) => URL.revokeObjectURL(f.url)); setFrames([]); setFile(null); }} className="rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] px-4 py-2.5 text-sm text-[#101B3D] dark:text-white cursor-pointer">Reset</button>
            </div>
          </div>
          <ProcessingProgress progress={progress} isProcessing={isProcessing} />
          <ErrorAlert error={error} />
          {frames.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {frames.map((frame) => (
                <div key={frame.index} className="rounded-xl border border-[#D4E2F2] dark:border-[#1E3456] bg-[#F1F7FC] dark:bg-[#071A2D] p-2 space-y-2">
                  <img src={frame.url} alt={`Frame ${frame.index}`} className="w-full h-28 object-contain rounded-lg bg-[#071A2D]" />
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#5B688A] dark:text-[#9AB0D1]">#{frame.index} · {formatBytes(frame.size, 0)}</span>
                    <button type="button" onClick={() => triggerDownload(frame.url, frame.fileName)} className="text-[#9333EA] dark:text-[#22D3EE] hover:underline cursor-pointer">Save</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
