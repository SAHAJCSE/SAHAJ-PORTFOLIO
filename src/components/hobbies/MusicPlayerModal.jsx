import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Music,
  Upload,
  ExternalLink,
  Disc3,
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
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [trackMeta, setTrackMeta] = useState({});
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [customLrc, setCustomLrc] = useState({});
  const [showLrcInput, setShowLrcInput] = useState(false);
  const [lrcDraft, setLrcDraft] = useState('');

  const song = FAVORITE_SONGS[activeIndex];
  const meta = trackMeta[song.id] || {};
  const audioSrc = meta.localUrl || meta.previewUrl || '';
  const artworkUrl = meta.artworkUrl || '';
  const syncedLines = customLrc[song.id] || [];

  // Look up real legally available 30s preview & artwork via Apple iTunes Search API
  useEffect(() => {
    let cancelled = false;
    if (meta.checked) return undefined;

    setLoadingPreview(true);
    setErrorMsg('');

    fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(
        song.itunesQuery
      )}&entity=song&limit=5`
    )
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        const match = (data?.results || []).find((r) => r.previewUrl);
        setTrackMeta((prev) => ({
          ...prev,
          [song.id]: {
            ...(prev[song.id] || {}),
            checked: true,
            previewUrl: match?.previewUrl || '',
            artworkUrl: match?.artworkUrl100
              ? match.artworkUrl100.replace('100x100bb', '300x300bb')
              : '',
            officialTrackUrl: match?.trackViewUrl || '',
          },
        }));
      })
      .catch(() => {
        if (cancelled) return;
        setTrackMeta((prev) => ({
          ...prev,
          [song.id]: { ...(prev[song.id] || {}), checked: true },
        }));
      })
      .finally(() => {
        if (!cancelled) setLoadingPreview(false);
      });

    return () => {
      cancelled = true;
    };
  }, [song.id, song.itunesQuery, meta.checked]);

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

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || !audioSrc) {
      setErrorMsg('No preview loaded yet — upload an audio file or open on Spotify / YouTube Music.');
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
      setErrorMsg('Could not play this audio source. Try loading a local audio file or opening Spotify.');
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

  return (
    <div className="hobby-detail-body music-studio">
      <audio
        ref={audioRef}
        src={audioSrc || undefined}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={() => setPlaying(false)}
      />

      <div className="music-playlist-tabs" role="tablist" aria-label="Favorite songs">
        {FAVORITE_SONGS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            className={`music-tab ${idx === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(idx)}
          >
            <Music size={14} />
            <span>{item.title}</span>
          </button>
        ))}
      </div>

      <div className="music-player-card">
        <div className="music-main-row">
          <div className="music-cover" style={{ background: song.coverTint }}>
            {artworkUrl ? (
              <img src={artworkUrl} alt={`${song.title} album cover`} />
            ) : (
              <Disc3 size={42} className={playing ? 'music-spin' : ''} color="#ffffff" />
            )}
          </div>

          <div className="music-info">
            <div className="music-album">{song.album}</div>
            <h4 className="music-song-title">{song.title}</h4>
            <div className="music-artist">{song.artist}</div>
            <p className="music-mood">{song.moodNote}</p>
            <div className="music-source-tag">
              {meta.localUrl
                ? `Playing local file: ${meta.localName}`
                : audioSrc
                  ? '30s Official Preview Ready'
                  : loadingPreview
                    ? 'Checking preview...'
                    : 'Preview unavailable — upload audio or open link'}
            </div>
          </div>
        </div>

        <div className="music-progress-wrap">
          <span className="music-time">{formatTime(currentTime)}</span>
          <input
            type="range"
            className="music-seek"
            min="0"
            max={duration || 0}
            step="0.1"
            value={currentTime}
            onChange={handleSeek}
            disabled={!duration}
            aria-label="Seek audio position"
          />
          <span className="music-time">{formatTime(duration)}</span>
        </div>

        <div className="music-controls">
          <button
            type="button"
            className="music-ctrl-btn"
            onClick={handlePrev}
            aria-label="Previous song"
          >
            <SkipBack size={17} />
          </button>

          <button
            type="button"
            className="music-play-btn"
            style={{ backgroundColor: song.accent }}
            onClick={togglePlay}
            aria-label={playing ? 'Pause' : 'Play'}
          >
            {playing ? <Pause size={19} /> : <Play size={19} />}
          </button>

          <button
            type="button"
            className="music-ctrl-btn"
            onClick={handleNext}
            aria-label="Next song"
          >
            <SkipForward size={17} />
          </button>

          <div className="music-links">
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              hidden
              onChange={handleLocalFile}
            />
            <button
              type="button"
              className="music-chip-btn"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={13} />
              <span>Your Audio</span>
            </button>
            <a
              href={song.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="music-chip-btn"
            >
              <span>Spotify</span>
              <ExternalLink size={12} />
            </a>
            <a
              href={song.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="music-chip-btn"
            >
              <span>YT Music</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>

        {errorMsg && <div className="music-notice">{errorMsg}</div>}
      </div>

      <div className="music-lyrics-box">
        <div className="music-lyrics-head">
          <span>Synchronized Lyrics</span>
          <button
            type="button"
            className="music-lrc-toggle"
            onClick={() => setShowLrcInput((v) => !v)}
          >
            {showLrcInput ? 'Cancel' : syncedLines.length ? 'Edit .lrc' : '+ Add .lrc lines'}
          </button>
        </div>

        {showLrcInput ? (
          <div className="music-lrc-editor">
            <textarea
              rows={4}
              value={lrcDraft}
              onChange={(e) => setLrcDraft(e.target.value)}
              placeholder="[00:05.00] First line of lyrics&#10;[00:10.50] Second line..."
            />
            <button type="button" className="music-save-lrc" onClick={saveCustomLrc}>
              Sync Lyrics
            </button>
          </div>
        ) : syncedLines.length > 0 ? (
          <div className="music-lyrics-lines">
            {syncedLines.map((line, i) => (
              <p
                key={`${line.time}-${i}`}
                className={`music-lyric-line ${i === activeLyricIdx ? 'active' : ''}`}
              >
                {line.text}
              </p>
            ))}
          </div>
        ) : (
          <p className="music-lyrics-empty">
            No synchronized lyrics bundled cleanly for this track. Play the preview or load your own
            audio + optional <code>.lrc</code> timestamps, or view full lyrics on Spotify / YouTube Music.
          </p>
        )}
      </div>
    </div>
  );
}
