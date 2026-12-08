import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  MessageSquareQuote,
  ListMusic,
  Volume2,
  VolumeX,
  Upload,
  ExternalLink,
  Disc3,
  MoreHorizontal,
} from 'lucide-react';
import { FAVORITE_SONGS } from './hobbiesData';

function formatTime(secs) {
  if (!Number.isFinite(secs) || secs < 0) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function parseLrc(raw) {
  const lines = [];
  const regex = /\[(\d{1,2}):(\d{2}(?:\.\d{1,3})?)\]\s*(.+)/;
  for (const row of raw.split(/\r?\n/)) {
    const match = row.match(regex);
    if (match) {
      const time = Number(match[1]) * 60 + Number(match[2]);
      const text = match[3].trim();
      if (text) lines.push({ time, text });
    }
  }
  return lines.sort((a, b) => a.time - b.time);
}

export default function MusicPlayerModal() {
  const audioRef = useRef(null);
  const fileInputRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [trackMeta, setTrackMeta] = useState({});
  const [loadingPreviews, setLoadingPreviews] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [activeDrawer, setActiveDrawer] = useState(null); // 'lyrics' | 'queue' | null
  const [customLrc, setCustomLrc] = useState({});
  const [showLrcInput, setShowLrcInput] = useState(false);
  const [lrcDraft, setLrcDraft] = useState('');
  const [isCompact, setIsCompact] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 600
  );

  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth < 600);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Preload official iTunes previews & artwork for ALL favorite songs so cover-flow cards render real covers immediately
  useEffect(() => {
    let cancelled = false;
    setLoadingPreviews(true);

    Promise.all(
      FAVORITE_SONGS.map(async (item) => {
        try {
          const res = await fetch(
            `https://itunes.apple.com/search?term=${encodeURIComponent(
              item.itunesQuery
            )}&entity=song&limit=5`
          );
          const data = await res.json();
          const results = data?.results || [];
          const match =
            results.find((r) => r.previewUrl && !/lofi|jhankar|slowed|reverb/i.test(r.trackName || '')) ||
            results.find((r) => r.previewUrl);
          return [
            item.id,
            {
              checked: true,
              previewUrl: match?.previewUrl || '',
              artworkUrl: match?.artworkUrl100
                ? match.artworkUrl100.replace('100x100bb', '600x600bb')
                : '',
            },
          ];
        } catch {
          return [item.id, { checked: true, previewUrl: '', artworkUrl: '' }];
        }
      })
    ).then((entries) => {
      if (cancelled) return;
      setTrackMeta((prev) => {
        const next = { ...prev };
        for (const [id, info] of entries) {
          next[id] = { ...(next[id] || {}), ...info };
        }
        return next;
      });
      setLoadingPreviews(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const song = FAVORITE_SONGS[activeIndex];
  const meta = trackMeta[song.id] || {};
  const audioSrc = meta.localUrl || meta.previewUrl || '';
  const artworkUrl = meta.artworkUrl || '';
  const syncedLines = customLrc[song.id] || [];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.load();
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setErrorMsg('');
  }, [activeIndex, audioSrc]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
    }
  }, [muted]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || !audioSrc) {
      setErrorMsg('No preview audio found — tap the Queue icon to upload your audio or open Spotify.');
      setActiveDrawer('queue');
      return;
    }
    try {
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        await audio.play();
        setPlaying(true);
        setErrorMsg('');
      }
    } catch {
      setPlaying(false);
      setErrorMsg('Playback blocked or unavailable — load your own audio or open Spotify / YT Music.');
    }
  };

  const handleSeek = (e) => {
    const val = Number(e.target.value);
    if (!audioRef.current || !duration) return;
    audioRef.current.currentTime = val;
    setCurrentTime(val);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + FAVORITE_SONGS.length) % FAVORITE_SONGS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % FAVORITE_SONGS.length);
  };

  const handleLocalFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setTrackMeta((prev) => ({
      ...prev,
      [song.id]: {
        ...(prev[song.id] || {}),
        localUrl: objectUrl,
        localName: file.name,
      },
    }));
    setErrorMsg('');
  };

  const saveCustomLrc = () => {
    const parsed = parseLrc(lrcDraft);
    setCustomLrc((prev) => ({ ...prev, [song.id]: parsed }));
    setShowLrcInput(false);
  };

  let activeLyricIdx = -1;
  for (let i = 0; i < syncedLines.length; i++) {
    if (currentTime >= syncedLines[i].time) activeLyricIdx = i;
  }

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="hobby-detail-body">
      <audio
        ref={audioRef}
        src={audioSrc || undefined}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={() => setPlaying(false)}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        hidden
        onChange={handleLocalFile}
      />

      <div className="cf-music-stage">
        {/* 3D COVER-FLOW CAROUSEL */}
        <div className="cf-carousel">
          {FAVORITE_SONGS.map((item, idx) => {
            const total = FAVORITE_SONGS.length;
            let offset = idx - activeIndex;
            if (total > 2) {
              if (offset > total / 2) offset -= total;
              else if (offset < -total / 2) offset += total;
            }
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const itemMeta = trackMeta[item.id] || {};
            const xOffset = offset * (isCompact ? 82 : 114);
            const cardScale = isCenter ? 1 : Math.max(0.7, 1 - absOffset * 0.14);

            return (
              <motion.button
                key={item.id}
                type="button"
                className={`cf-card ${isCenter ? 'is-active' : ''}`}
                style={{ zIndex: 10 - absOffset }}
                initial={false}
                animate={{
                  x: xOffset,
                  scale: cardScale,
                  rotateY: isCenter ? 0 : Math.max(-24, Math.min(24, offset * -12)),
                  opacity: absOffset > 2 ? 0 : Math.max(0.72, 1 - absOffset * 0.1),
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                whileHover={{
                  scale: isCenter ? 1.02 : cardScale + 0.04,
                  y: isCenter ? -3 : -2,
                }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  if (!isCenter) setActiveIndex(idx);
                  else togglePlay();
                }}
                drag={isCenter ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -45) handleNext();
                  else if (info.offset.x > 45) handlePrev();
                }}
                aria-label={`${item.title} by ${item.artist}`}
              >
                <div className="cf-card-art" style={{ background: item.coverTint }}>
                  {itemMeta.artworkUrl ? (
                    <img src={itemMeta.artworkUrl} alt={`${item.title} cover`} draggable={false} />
                  ) : (
                    <Disc3
                      size={54}
                      className={isCenter && playing ? 'music-spin' : ''}
                      color="#ffffff"
                    />
                  )}
                </div>

                <div className="cf-card-glass-meta">
                  <div className="cf-card-title">{item.title}</div>
                  <div className="cf-card-artist">{item.artist}</div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* EXPANDABLE GLASS DRAWER FOR LYRICS / QUEUE & LINKS */}
        <AnimatePresence>
          {activeDrawer && (
            <motion.div
              className="cf-glass-drawer"
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.22 }}
            >
              {activeDrawer === 'lyrics' ? (
                <div>
                  <div className="cf-drawer-head">
                    <span>Synchronized Lyrics · {song.title}</span>
                    <button
                      type="button"
                      className="cf-drawer-chip"
                      onClick={() => setShowLrcInput((v) => !v)}
                    >
                      {showLrcInput ? 'Cancel' : syncedLines.length ? 'Edit .lrc' : '+ Add .lrc'}
                    </button>
                  </div>

                  {showLrcInput ? (
                    <div className="cf-lrc-editor">
                      <textarea
                        rows={3}
                        value={lrcDraft}
                        onChange={(e) => setLrcDraft(e.target.value)}
                        placeholder="[00:05.00] First line&#10;[00:10.50] Second line..."
                      />
                      <button type="button" className="cf-drawer-chip" onClick={saveCustomLrc}>
                        Save Sync
                      </button>
                    </div>
                  ) : syncedLines.length > 0 ? (
                    <div className="cf-lyrics-lines">
                      {syncedLines.map((line, i) => (
                        <p
                          key={`${line.time}-${i}`}
                          className={`cf-lyric-line ${i === activeLyricIdx ? 'active' : ''}`}
                        >
                          {line.text}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="cf-drawer-note">
                      Full copyrighted lyrics are available on{' '}
                      <a href={song.spotifyUrl} target="_blank" rel="noopener noreferrer">
                        Spotify
                      </a>{' '}
                      or{' '}
                      <a href={song.youtubeUrl} target="_blank" rel="noopener noreferrer">
                        YouTube Music
                      </a>
                      , or paste custom <code>.lrc</code> lines above to sync live!
                    </p>
                  )}
                </div>
              ) : (
                <div>
                  <div className="cf-drawer-head">
                    <span>Tracks &amp; Sources</span>
                    <span className="cf-source-status">
                      {meta.localUrl
                        ? `Local: ${meta.localName}`
                        : audioSrc
                          ? '30s Preview Loaded'
                          : loadingPreviews
                            ? 'Loading preview...'
                            : 'Load audio or open link'}
                    </span>
                  </div>

                  <div className="cf-drawer-actions">
                    <button
                      type="button"
                      className="cf-drawer-chip"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload size={13} /> Upload Audio
                    </button>
                    <a
                      href={song.spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cf-drawer-chip"
                    >
                      Spotify <ExternalLink size={12} />
                    </a>
                    <a
                      href={song.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cf-drawer-chip"
                    >
                      YT Music <ExternalLink size={12} />
                    </a>
                  </div>

                  {errorMsg && <div className="cf-drawer-error">{errorMsg}</div>}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* LIQUID-GLASS FLOATING BOTTOM PLAYER DOCK */}
        <div className="cf-dock">
          <div className="cf-dock-transport">
            <button
              type="button"
              className="cf-icon-btn"
              onClick={handlePrev}
              aria-label="Previous song"
            >
              <SkipBack size={18} fill="currentColor" />
            </button>
            <button
              type="button"
              className="cf-icon-btn cf-play-trigger"
              onClick={togglePlay}
              aria-label={playing ? 'Pause' : 'Play'}
            >
              {playing ? <Pause size={21} fill="currentColor" /> : <Play size={21} fill="currentColor" />}
            </button>
            <button
              type="button"
              className="cf-icon-btn"
              onClick={handleNext}
              aria-label="Next song"
            >
              <SkipForward size={18} fill="currentColor" />
            </button>
          </div>

          <div className="cf-now-pill">
            <div className="cf-mini-art" style={{ background: song.coverTint }}>
              {artworkUrl ? (
                <img src={artworkUrl} alt="" />
              ) : (
                <Disc3 size={16} color="#fff" />
              )}
            </div>

            <div className="cf-now-meta">
              <div className="cf-now-title">{song.title}</div>
              <div className="cf-now-artist">{song.artist}</div>
            </div>

            <div className="cf-now-right">
              <span className="cf-mini-time">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
              <button
                type="button"
                className="cf-mini-more"
                onClick={() => setActiveDrawer((d) => (d === 'queue' ? null : 'queue'))}
                aria-label="Track sources and audio upload"
                title="Upload audio or open links"
              >
                <MoreHorizontal size={15} />
              </button>
            </div>

            {/* Thin progress track + invisible interactive range slider inside mini pill */}
            <div className="cf-mini-progress-track">
              <div className="cf-mini-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
            <input
              type="range"
              className="cf-mini-seek"
              min="0"
              max={duration || 0}
              step="0.1"
              value={currentTime}
              onChange={handleSeek}
              disabled={!duration}
              aria-label="Seek track timeline"
            />
          </div>

          <div className="cf-dock-tools">
            <button
              type="button"
              className={`cf-icon-btn ${activeDrawer === 'lyrics' ? 'active' : ''}`}
              onClick={() => setActiveDrawer((d) => (d === 'lyrics' ? null : 'lyrics'))}
              aria-label="Toggle lyrics"
              title="Lyrics"
            >
              <MessageSquareQuote size={17} />
            </button>
            <button
              type="button"
              className={`cf-icon-btn ${activeDrawer === 'queue' ? 'active' : ''}`}
              onClick={() => setActiveDrawer((d) => (d === 'queue' ? null : 'queue'))}
              aria-label="Toggle sources and upload"
              title="Audio & Links"
            >
              <ListMusic size={17} />
            </button>
            <button
              type="button"
              className={`cf-icon-btn ${muted ? 'active' : ''}`}
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
              title={muted ? 'Unmute' : 'Mute'}
            >
              {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
