import { useRef, useState } from 'react';
import { MusicIcon } from './Icons.jsx';

function getYouTubeId(url) {
  const match = url.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/|live\/)([\w-]{11})/);
  return match ? match[1] : null;
}

// Loads YouTube's player API once and shares it.
let apiPromise;
function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  apiPromise ??= new Promise((resolve) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    document.head.append(script);
  });
  return apiPromise;
}

// Background music from a YouTube video, played by a hidden player.
// Browsers only allow sound after a click, so the player is created on the first click.
export default function MusicToggle({ url, labels }) {
  const id = getYouTubeId(url);
  const host = useRef(null);
  const player = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | loading | playing | paused | error

  if (!id) return null;
  const playing = status === 'playing';

  const toggle = () => {
    if (player.current) {
      if (playing) player.current.pauseVideo();
      else player.current.playVideo();
      return;
    }
    setStatus('loading');
    loadYouTubeApi().then((YT) => {
      player.current = new YT.Player(host.current, {
        videoId: id,
        width: 200,
        height: 200,
        playerVars: { autoplay: 1, loop: 1, playlist: id, controls: 0, playsinline: 1 },
        events: {
          onReady: (e) => {
            e.target.setVolume(40);
            e.target.playVideo();
            // If the browser still blocked playback, let the next click start it.
            setTimeout(() => setStatus((s) => (s === 'loading' ? 'paused' : s)), 2500);
          },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.PLAYING) setStatus('playing');
            else if (e.data === YT.PlayerState.PAUSED) setStatus('paused');
          },
          onError: () => {
            player.current?.destroy();
            player.current = null;
            setStatus('error');
          },
        },
      });
    }, () => setStatus('error'));
  };

  const label = playing ? labels.musicPause : labels.musicPlay;

  return (
    <div className="music">
      <button
        className={`icon-btn${playing ? ' is-playing' : ''}${status === 'loading' ? ' is-loading' : ''}`}
        onClick={toggle}
        onPointerEnter={loadYouTubeApi} // fetched only on interest, so other visitors skip YouTube's script
        onFocus={loadYouTubeApi}
        aria-pressed={playing}
        aria-label={label}
        title={label}
      >
        {playing ? (
          <span className="eq" aria-hidden="true"><i /><i /><i /></span>
        ) : (
          <MusicIcon />
        )}
      </button>
      {status === 'error' && <p className="music__note" role="status">{labels.musicError}</p>}
      {/* YouTube refuses to play in players smaller than 200×200, so it stays full size but invisible. */}
      <div className="yt-frame" aria-hidden="true"><div ref={host} /></div>
    </div>
  );
}
