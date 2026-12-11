const VIDEO_SRC = '/media/airmodels-hero-qatar-emirates.mp4'

export default function LoopingHeroVideo({ poster }) {
  return (
    <div className="hero-video-frame" aria-label="WingVault aircraft video">
      <video
        className="hero-video"
        src={VIDEO_SRC}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onError={() => console.error('Unable to load the hero video.')}
        aria-hidden="true"
      />
    </div>
  )
}
