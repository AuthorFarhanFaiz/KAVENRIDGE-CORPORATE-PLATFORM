import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Globe,
  Mail,
} from 'lucide-react';
import {BrandMark} from '../components/BrandMark';
import {XLogoIcon, YouTubeLogoIcon} from '../components/PlatformIcons';
import {SeoHead} from '../components/SeoHead';
import {OFFICIAL_CORPORATE} from '../data/kavenridgeData';

const VIDEO_STREAM_PATH = '/watch/KAVENRIDGE-CORPORATE-FILM-1080P.mp4';
const VIDEO_FILENAME = 'KAVENRIDGE-CORPORATE-FILM-1080P.mp4';
const CHUNK_BYTES = 4 * 1024 * 1024;

interface DownloadProgress {
  loaded: number;
  total: number;
}

export const CorporateFilmPage: React.FC = () => {
  const [playerMode, setPlayerMode] = useState<'youtube' | 'archive'>('youtube');
  const [downloading, setDownloading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [progress, setProgress] = useState<DownloadProgress | null>(null);
  const [archiveError, setArchiveError] = useState(false);
  const autoTriggeredRef = useRef(false);

  const handleChunkedDownload = useCallback(async () => {
    if (downloading) return;
    setDownloading(true);
    setCompleted(false);
    setErrorMsg(null);
    setProgress(null);

    try {
      const probeRes = await fetch(VIDEO_STREAM_PATH, {
        headers: {Range: 'bytes=0-0'},
        cache: 'no-store',
      });

      const contentType = probeRes.headers.get('content-type') || '';
      if (!probeRes.ok || !contentType.includes('video/mp4')) {
        throw new Error(
          'Full HD archive stream is available from the active Node preview server; watch online via YouTube or X above.'
        );
      }

      let totalSize = 0;
      const contentRange = probeRes.headers.get('content-range');
      if (contentRange) {
        const match = /\/(\d+)$/.exec(contentRange);
        if (match) {
          totalSize = Number.parseInt(match[1], 10);
        }
      }

      if (!totalSize || Number.isNaN(totalSize)) {
        const len = probeRes.headers.get('content-length');
        if (len && probeRes.status === 200) {
          const fullBlob = await probeRes.blob();
          const url = URL.createObjectURL(fullBlob);
          const a = document.createElement('a');
          a.href = url;
          a.download = VIDEO_FILENAME;
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
          setCompleted(true);
          return;
        }
        throw new Error('Unable to determine MP4 stream size from server response.');
      }

      setProgress({loaded: 0, total: totalSize});
      const chunks: BlobPart[] = [];
      let offset = 0;

      while (offset < totalSize) {
        const end = Math.min(offset + CHUNK_BYTES - 1, totalSize - 1);
        const chunkRes = await fetch(VIDEO_STREAM_PATH, {
          headers: {Range: `bytes=${offset}-${end}`},
          cache: 'no-store',
        });

        const chunkType = chunkRes.headers.get('content-type') || '';
        if (
          (chunkRes.status !== 206 && chunkRes.status !== 200) ||
          !chunkType.includes('video/mp4')
        ) {
          throw new Error(`Stream interrupted at byte ${offset} (HTTP ${chunkRes.status}).`);
        }

        const buffer = await chunkRes.arrayBuffer();
        chunks.push(buffer);
        offset += buffer.byteLength;
        setProgress({loaded: offset, total: totalSize});
      }

      const finalBlob = new Blob(chunks, {type: 'video/mp4'});
      const blobUrl = URL.createObjectURL(finalBlob);
      const anchor = document.createElement('a');
      anchor.href = blobUrl;
      anchor.download = VIDEO_FILENAME;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
      setCompleted(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to download corporate film MP4.');
    } finally {
      setDownloading(false);
    }
  }, [downloading]);

  useEffect(() => {
    if (autoTriggeredRef.current) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autodownload') === '1') {
      autoTriggeredRef.current = true;
      void handleChunkedDownload();
    }
  }, [handleChunkedDownload]);

  const pct =
    progress && progress.total > 0
      ? Math.min(100, Math.round((progress.loaded / progress.total) * 100))
      : 0;
  const loadedMb = progress ? (progress.loaded / (1024 * 1024)).toFixed(1) : '0.0';
  const totalMb = progress ? (progress.total / (1024 * 1024)).toFixed(1) : '64.1';

  return (
    <>
      <SeoHead
        title={`Our Official Corporate Film — ${OFFICIAL_CORPORATE.companyName}`}
        description={`Official corporate presentation and verified YouTube and X channels for ${OFFICIAL_CORPORATE.companyName}. ${OFFICIAL_CORPORATE.tagline}`}
        path="/corporate-film"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: `${OFFICIAL_CORPORATE.companyName} — Official Corporate Film`,
          description: `${OFFICIAL_CORPORATE.tagline} International corporate introduction film.`,
          embedUrl: `https://www.youtube.com/embed/${OFFICIAL_CORPORATE.youtubeVideoId}`,
          url: OFFICIAL_CORPORATE.youtubeShortUrl,
          publisher: {
            '@type': 'Organization',
            name: OFFICIAL_CORPORATE.companyName,
            url: OFFICIAL_CORPORATE.websiteUrl,
          },
        }}
      />

      {/* Page Header */}
      <section className="bg-[#071321] text-white py-16 lg:py-24 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-6">
          <BrandMark size="md" showSubword />

          <div className="max-w-3xl space-y-4 pt-2">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
              Official Corporate Media Presentation
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-white">
              Our Official Corporate Film
            </h1>
            <p className="text-sm sm:text-base text-[#C4CBD3] leading-relaxed">
              {OFFICIAL_CORPORATE.companyName} — {OFFICIAL_CORPORATE.tagline}. Published
              across our official YouTube and X channels to introduce our engineering, energy,
              automation, and infrastructure vision.
            </p>
          </div>
        </div>
      </section>

      {/* Primary Embedded Video Player & Mode Switch */}
      <section className="py-16 lg:py-20 bg-[#0B1B2B] text-white border-b border-[#C4CBD3]/15">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8995A3]">
                Featured Presentation
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                {OFFICIAL_CORPORATE.companyName}
              </h2>
            </div>

            <div className="inline-flex border border-[#C4CBD3]/25 bg-[#071321] p-1">
              <button
                type="button"
                onClick={() => setPlayerMode('youtube')}
                className={`px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap kr-transition cursor-pointer ${
                  playerMode === 'youtube'
                    ? 'bg-white text-[#071321]'
                    : 'text-[#C4CBD3] hover:text-white'
                }`}
              >
                YouTube Player
              </button>
              <button
                type="button"
                onClick={() => {
                  setArchiveError(false);
                  setPlayerMode('archive');
                }}
                className={`px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap kr-transition cursor-pointer ${
                  playerMode === 'archive'
                    ? 'bg-white text-[#071321]'
                    : 'text-[#C4CBD3] hover:text-white'
                }`}
              >
                1080p MP4 Master
              </button>
            </div>
          </div>

          <div className="bg-[#071321] border border-[#C4CBD3]/20 p-2 sm:p-3">
            {playerMode === 'youtube' ? (
              <div className="aspect-video w-full bg-black overflow-hidden">
                <iframe
                  src={`https://www.youtube.com/embed/${OFFICIAL_CORPORATE.youtubeVideoId}?rel=0`}
                  title="KAVENRIDGE GROUP OF INDUSTRIES — Official Corporate Film"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            ) : archiveError ? (
              <div className="aspect-video flex flex-col items-center justify-center p-8 text-center space-y-4 bg-[#071321]">
                <AlertCircle className="w-8 h-8 text-[#C4CBD3]" aria-hidden="true" />
                <p className="text-sm text-[#C4CBD3] max-w-lg">
                  Direct MP4 master playback is served from the application origin; use the
                  YouTube Player or open the official publication links below.
                </p>
                <button
                  type="button"
                  onClick={() => setPlayerMode('youtube')}
                  className="px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-white text-[#071321] hover:bg-[#C4CBD3] kr-transition cursor-pointer"
                >
                  Switch to YouTube Player
                </button>
              </div>
            ) : (
              <video
                controls
                playsInline
                preload="metadata"
                className="w-full aspect-video bg-black"
                src={VIDEO_STREAM_PATH}
                onError={() => setArchiveError(true)}
              >
                Your browser does not support HTML5 MP4 playback.
              </video>
            )}
          </div>

          {/* Primary Platform Action Strip */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={OFFICIAL_CORPORATE.youtubeShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3.5 text-sm font-semibold whitespace-nowrap bg-white text-[#071321] hover:bg-[#C4CBD3] kr-transition"
            >
              <YouTubeLogoIcon className="w-4 h-4 shrink-0" />
              <span>Watch on YouTube</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={OFFICIAL_CORPORATE.xVideoPostUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3.5 text-sm font-semibold whitespace-nowrap border border-[#C4CBD3]/40 text-white hover:bg-white/10 kr-transition"
            >
              <XLogoIcon className="w-4 h-4 shrink-0" />
              <span>View Official X Post</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={OFFICIAL_CORPORATE.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3.5 text-sm font-medium whitespace-nowrap border border-[#C4CBD3]/25 text-[#C4CBD3] hover:text-white hover:border-[#C4CBD3]/50 kr-transition"
            >
              <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Visit Official Website</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Official Digital Channels Directory */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#525F6E] dark:text-[#8995A3]">
              Official Digital Presence
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1B2B] dark:text-white">
              Published Channels &amp; Direct Links
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <a
              href={OFFICIAL_CORPORATE.youtubeShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 hover:border-[#0B1B2B]/50 dark:hover:border-[#C4CBD3]/45 kr-transition flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[#0B1B2B] dark:text-white">
                  <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                    <YouTubeLogoIcon className="w-5 h-5" />
                    <span>YouTube</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100 kr-transition" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0B1B2B] dark:text-white">
                  Official YouTube Short
                </h3>
                <p className="text-sm text-[#525F6E] dark:text-[#8995A3]">
                  Watch the published corporate film release on YouTube Shorts.
                </p>
              </div>
              <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3] truncate">
                youtube.com/shorts/2jBQbgywVec
              </p>
            </a>

            <a
              href={OFFICIAL_CORPORATE.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 hover:border-[#0B1B2B]/50 dark:hover:border-[#C4CBD3]/45 kr-transition flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[#0B1B2B] dark:text-white">
                  <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                    <YouTubeLogoIcon className="w-5 h-5" />
                    <span>YouTube</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100 kr-transition" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0B1B2B] dark:text-white">
                  Official YouTube Channel
                </h3>
                <p className="text-sm text-[#525F6E] dark:text-[#8995A3]">
                  Subscribe to {OFFICIAL_CORPORATE.youtubeHandle} for corporate films and updates.
                </p>
              </div>
              <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3] truncate">
                youtube.com/@kavenridge_group
              </p>
            </a>

            <a
              href={OFFICIAL_CORPORATE.xVideoPostUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 hover:border-[#0B1B2B]/50 dark:hover:border-[#C4CBD3]/45 kr-transition flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[#0B1B2B] dark:text-white">
                  <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                    <XLogoIcon className="w-4 h-4" />
                    <span>X</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100 kr-transition" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0B1B2B] dark:text-white">
                  Official X Video Post
                </h3>
                <p className="text-sm text-[#525F6E] dark:text-[#8995A3]">
                  View our official corporate film announcement published on X.
                </p>
              </div>
              <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3] truncate">
                x.com/KavenridgeGroup/status/...
              </p>
            </a>

            <a
              href={OFFICIAL_CORPORATE.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 hover:border-[#0B1B2B]/50 dark:hover:border-[#C4CBD3]/45 kr-transition flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[#0B1B2B] dark:text-white">
                  <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                    <XLogoIcon className="w-4 h-4" />
                    <span>X</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100 kr-transition" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0B1B2B] dark:text-white">
                  Follow on X
                </h3>
                <p className="text-sm text-[#525F6E] dark:text-[#8995A3]">
                  Official corporate updates from {OFFICIAL_CORPORATE.xHandle}.
                </p>
              </div>
              <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3] truncate">
                x.com/KavenridgeGroup
              </p>
            </a>

            <a
              href={OFFICIAL_CORPORATE.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 hover:border-[#0B1B2B]/50 dark:hover:border-[#C4CBD3]/45 kr-transition flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[#0B1B2B] dark:text-white">
                  <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                    <Globe className="w-4 h-4" aria-hidden="true" />
                    <span>Official Website</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100 kr-transition" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0B1B2B] dark:text-white">
                  Visit Official Website
                </h3>
                <p className="text-sm text-[#525F6E] dark:text-[#8995A3]">
                  Access KAVENRIDGE corporate information, divisions, and enquiries.
                </p>
              </div>
              <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3] truncate">
                https://kavenridge.site
              </p>
            </a>

            <a
              href={`mailto:${OFFICIAL_CORPORATE.email}`}
              className="group p-6 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 hover:border-[#0B1B2B]/50 dark:hover:border-[#C4CBD3]/45 kr-transition flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[#0B1B2B] dark:text-white">
                  <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Business Email</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100 kr-transition" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0B1B2B] dark:text-white">
                  Contact Business Team
                </h3>
                <p className="text-sm text-[#525F6E] dark:text-[#8995A3]">
                  Direct corporate desk for partnerships, engineering, and investment dialogue.
                </p>
              </div>
              <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3] truncate">
                {OFFICIAL_CORPORATE.email}
              </p>
            </a>
          </div>

          {/* 1080p MP4 Master Archive Download Bar */}
          <div className="border border-[#DCE2E8] dark:border-[#C4CBD3]/15 bg-[#F4F6F8] dark:bg-[#0B1B2B] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono-tech text-xs uppercase tracking-wider text-[#525F6E] dark:text-[#8995A3]">
                Full HD Broadcast Master · {VIDEO_FILENAME}
              </p>
              <p className="text-sm text-[#1C2632] dark:text-[#C4CBD3]">
                1920×1080 · 30 FPS · H.264 High@L4.1 · AAC 48 kHz Stereo · 180s · 64.1 MiB
              </p>
              {progress && (
                <div className="pt-1 space-y-1">
                  <div className="w-full h-1.5 bg-[#DCE2E8] dark:bg-[#1C2632] overflow-hidden">
                    <div
                      className="h-full bg-[#0B1B2B] dark:bg-white transition-all duration-150"
                      style={{width: `${pct}%`}}
                    />
                  </div>
                  <p className="text-xs font-mono-tech text-[#525F6E] dark:text-[#C4CBD3]">
                    {downloading
                      ? `Downloading ${loadedMb} / ${totalMb} MiB (${pct}%)`
                      : `Verified ${totalMb} MiB (${pct}%)`}
                  </p>
                </div>
              )}
              {completed && (
                <p className="inline-flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 pt-1">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>1080p MP4 saved to your device.</span>
                </p>
              )}
              {errorMsg && (
                <p className="inline-flex items-center gap-2 text-xs text-amber-800 dark:text-amber-300 pt-1">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleChunkedDownload}
              disabled={downloading}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold whitespace-nowrap bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3] disabled:opacity-60 kr-transition cursor-pointer shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{downloading ? `Downloading (${pct}%)` : 'Download 1080p MP4'}</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
