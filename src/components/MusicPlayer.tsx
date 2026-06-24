import { useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export default function MusicPlayer({ isPlaying, setIsPlaying }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Elegant background audio from Dropbox link
    audioRef.current = new Audio('https://www.dropbox.com/scl/fi/z6f4xlemuymfhsws0xp1z/Tiara-Andini-Arsy-Widianto-Lagu-Pernikahan-Kita.mp3?rlkey=9or91f1qjeqvvi23mxbcnbxw7&st=8lq6i0l7&dl=1');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.45; // Soft ambient volume

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.log('Autoplay blocked initially, waiting for interaction:', err);
        });
      }

      // Automatically play on any form of screen interaction to bypass strict browser restrictions
      const handleUserInteraction = () => {
        if (audioRef.current && audioRef.current.paused && isPlaying) {
          audioRef.current.play()
            .then(() => {
              setIsPlaying(true);
            })
            .catch((err) => {
              console.log('Interaction play blocked:', err);
            });
        }
        cleanupListeners();
      };

      const cleanupListeners = () => {
        window.removeEventListener('click', handleUserInteraction);
        window.removeEventListener('touchstart', handleUserInteraction);
        window.removeEventListener('scroll', handleUserInteraction);
      };

      window.addEventListener('click', handleUserInteraction);
      window.addEventListener('touchstart', handleUserInteraction);
      window.addEventListener('scroll', handleUserInteraction);

      return cleanupListeners;
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, setIsPlaying]);

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        id="bg-music-toggle"
        onClick={togglePlayback}
        className={`w-12 h-12 rounded-full border-2 border-brand-gold bg-white shadow-lg flex items-center justify-center text-brand-pink-dark transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer ${
          isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''
        }`}
        title={isPlaying ? 'Pause Music' : 'Play Music'}
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5 text-brand-pink-dark" />
        ) : (
          <VolumeX className="w-5 h-5 text-gray-400" />
        )}
      </button>
    </div>
  );
}
