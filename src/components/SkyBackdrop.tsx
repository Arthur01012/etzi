interface SkyBackdropProps {
  theme: 'ink' | 'strawberry';
}

export function SkyBackdrop({ theme }: SkyBackdropProps) {
  const isInk = theme === 'ink';

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {isInk ? (
        <>
          <video
            className="h-full w-full object-cover opacity-[0.12] grayscale contrast-125 scale-105"
            autoPlay
            muted
            loop
            playsInline
            poster="./assets/characters/couple/Header.png"
          >
            <source src="./assets/videos/Video%20Project.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(244,173,192,0.12),transparent_44%),radial-gradient(circle_at_82%_18%,rgba(199,75,99,0.13),transparent_46%),linear-gradient(to_bottom,rgba(13,11,16,0.74),rgba(13,11,16,0.96))]" />
        </>
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_14%,rgba(244,173,192,0.36),transparent_48%),radial-gradient(circle_at_84%_20%,rgba(214,200,240,0.34),transparent_48%),linear-gradient(to_bottom,#fdf4f6,#f9e9ee)]" />
      )}
    </div>
  );
}
