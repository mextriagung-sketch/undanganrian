import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Music, Sparkles } from 'lucide-react';
import Cover from './components/Cover';
import GroomBride from './components/GroomBride';
import Countdown from './components/Countdown';
import EventDetails from './components/EventDetails';
import Gallery from './components/Gallery';
import Wishes from './components/Wishes';
import MusicPlayer from './components/MusicPlayer';
import PetalAnimation from './components/PetalAnimation';
import MovingOrnaments from './components/MovingOrnaments';

// Assets definition
const COVER_BG = 'https://lh3.googleusercontent.com/d/1-b_oJAwgkAZOBSuZZ_pbahBJOIOas8yV';
const COUPLE_IMG = 'https://lh3.googleusercontent.com/d/1Lm1A7n_VU-9jR5tTBkJzQ9Ttw_e1VH4L';
const RINGS_IMG = 'https://lh3.googleusercontent.com/d/1DEDbOPAbJlJQvFUAw_3T55moHjnsn9wn';
const STAGE_IMG = '/src/assets/images/traditional_marriage_art_1782125576300.jpg';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [recipientName, setRecipientName] = useState('Tamu Undangan');

  useEffect(() => {
    // Parse name from URL params (?to=Nama+Tamu)
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to');
    if (to) {
      setRecipientName(decodeURIComponent(to));
    }
  }, []);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setIsPlaying(true); // Triggers real audio play cleanly after user interaction
  };

  const imagesRef = [
    { src: COUPLE_IMG, caption: 'Bahagia Selamanya' },
    { src: RINGS_IMG, caption: 'Simbol Ikatan Suci' },
    { src: STAGE_IMG, caption: 'Pelaminan Indah Lalan' },
    { src: COVER_BG, caption: 'Harmoni Melati Keemasan' },
  ];

  return (
    <div className="min-h-screen bg-pink-50/40 text-gray-800 flex justify-center selection:bg-brand-pink selection:text-white">
      {/* Absolute floating jasmine background on wide viewports */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden Hidden md:block select-none opacity-30">
        <PetalAnimation />
      </div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="cover"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="w-full max-w-md shadow-2xl z-40 bg-white neon-side-glow pulsate-neon-glow"
          >
            <Cover
              recipientName={recipientName}
              onOpen={handleOpenInvitation}
              backgroundImgUrl={COVER_BG}
            />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md bg-white shadow-2xl relative min-h-screen overflow-x-hidden flex flex-col border-x-4 border-brand-gold/20 neon-side-glow pulsate-neon-glow"
          >
            {/* Elegant corner frames */}
            <div className="absolute inset-0 pointer-events-none z-30">
              <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-brand-gold/40"></div>
              <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-brand-gold/40"></div>
              <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-brand-gold/40"></div>
              <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-brand-gold/40"></div>
            </div>

            {/* Falling Jasmine Petal Interaction floating foreground */}
            <PetalAnimation />

            {/* Glowing moving ornaments and sparkles */}
            <MovingOrnaments />

            {/* Float Music Button */}
            <MusicPlayer isPlaying={isPlaying} setIsPlaying={setIsPlaying} />

            {/* MAIN HEADER VIEW */}
            <header className="relative w-full h-[60vh] bg-cover bg-center overflow-hidden flex flex-col justify-end p-8 text-center" style={{ backgroundImage: `url(${COVER_BG})` }}>
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent"></div>
              <div className="relative z-10 space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold-dark block">
                  Pernikahan Suci
                </span>
                <h1 className="font-script text-5xl text-brand-pink-dark drop-shadow-sm font-medium">
                  Rian & Elly
                </h1>
                <p className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                  Kamis, 23 Juli 2026
                </p>
                <div className="flex justify-center text-brand-pink">
                  <span className="text-sm">✿</span>
                  <span className="mx-2 text-sm">❀</span>
                  <span className="text-sm">✿</span>
                </div>
              </div>
            </header>

            {/* MUSLIM GREETING CONTENT OPENER */}
            <section className="py-12 px-6 text-center space-y-6 relative">
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,white_0%,#fff5f8_100%)] -z-10"></div>
              <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-pink-100/40 text-brand-pink-dark">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              
              <h2 className="font-serif text-2xl font-bold text-gray-800">
                Assalamu'alaikum Wr. Wb.
              </h2>
              
              <p className="text-xs text-gray-600 leading-relaxed max-w-xs mx-auto">
                Dengan memohon rahmat dan ridho Allah SWT, Kami bermaksud melangsungkan pernikahan Putra-putri kami yang Insya Allah akan diselenggarakan pada:
              </p>
            </section>

            {/* BRIDE AND GROOM PROFILES */}
            <section className="bg-white">
              <GroomBride coupleImgUrl={COUPLE_IMG} />
            </section>

            {/* INTERACTIVE COUNTDOWN */}
            <section className="py-2 bg-gradient-to-b from-white to-pink-50/20">
              <Countdown />
            </section>

            {/* EVENT SCHEDULES */}
            <section>
              <EventDetails />
            </section>

            {/* ART WORK PHOTO GALLERY */}
            <section className="bg-white">
              <Gallery imagesRef={imagesRef} />
            </section>

            {/* CLOSING LETTER BOX */}
            <section className="py-12 px-6 bg-brand-pink-soft text-center space-y-6 relative max-w-sm mx-auto w-full rounded-3xl my-6 border border-pink-100 gold-corner gold-corner-tl gold-corner-br shadow-sm">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-brand-gold mx-auto text-brand-pink-dark">
                <Heart className="w-5 h-5 fill-brand-pink text-brand-pink-dark" />
              </div>
              
              <p className="text-xs text-gray-600 leading-relaxed font-sans px-2">
                Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir memberikan do'a restu kepada Putra-putri kami.
              </p>
              
              <p className="text-xs text-gray-600 font-sans leading-relaxed">
                Atas kehadiran Bapak/Ibu/Saudara/i Kami ucapkan terima kasih.
              </p>

              <div className="space-y-4 pt-4 border-t border-dashed border-pink-200">
                <p className="text-[10px] uppercase font-mono tracking-wider text-gray-400">
                  Kami yang berbahagia, keluarga besar:
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs font-serif font-bold text-gray-800">
                  <div>
                    <p className="text-brand-pink-dark">Bpk. Safi'i</p>
                    <p className="text-[10px] text-gray-500 font-normal mt-0.5">& Ibu Surateni</p>
                  </div>
                  <div>
                    <p className="text-brand-pink-dark">Bpk. Supardi</p>
                    <p className="text-[10px] text-gray-500 font-normal mt-0.5">& Ibu Sutiyani</p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <h3 className="font-serif text-lg font-bold text-gray-800">
                  Wassalamu'alaikum Wr. Wb.
                </h3>
                <span className="text-brand-gold text-xs block mt-2">✿✿✿</span>
              </div>
            </section>

            {/* GUESTBOOK & RSVP FORMS */}
            <section className="bg-white rounded-t-3xl shadow-sm border-t border-pink-100">
              <Wishes />
            </section>

            {/* FLOATING EXTRA INFORMATION */}
            <footer className="bg-pink-900 text-pink-100 text-[10px] text-center py-6 px-4 font-mono uppercase tracking-widest relative">
              <div className="absolute top-0 inset-x-0 h-1 bg-brand-gold"></div>
              <span>Percetakan Mextri Computer • Desa Tri Mulya Agung,Lalan • 082279088423</span>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
