import { useEffect, useState, useCallback } from 'react';
import { CountdownTime } from '../types';
import { Calendar } from 'lucide-react';

const TARGET_DATE = new Date('2026-07-23T11:00:00+07:00'); // Resepsi WIB UTC+7

export default function Countdown() {
  const calculateTimeLeft = useCallback((): CountdownTime => {
    const now = new Date();
    const difference = TARGET_DATE.getTime() - now.getTime();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isOver: false,
    };
  }, []);

  const [timeLeft, setTimeLeft] = useState<CountdownTime>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  // Format with double digits
  const formatNum = (num: number) => num.toString().padStart(2, '0');

  // Google Calendar Link generator
  const getGoogleCalendarLink = () => {
    const start = '20260723T010000Z'; // 08:00 WIB in UTC is 01:00 UTC
    const end = '20260723T100000Z';   // 17:00 WIB in UTC is 10:00 UTC
    const title = 'Pernikahan Rian & Elly';
    const details = 'Dengan memohon rahmat dan ridho Allah SWT, melangsungkan upacara pernikahan kami Rian Adi Saputra & Ellyfiatul Hasanah. Lokasi: Ds. Mulya Jaya, RT 03 Dsn. 1, P.5, Kecamatan Lalan, Kabupaten Musi Banyuasin (Kediaman Wanita).';
    const location = 'Ds. Mulya Jaya, RT 03 Dsn. 1, P.5, Kec. Lalan, Musi Banyuasin, Sumatera Selatan';
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${end}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}&sf=true&output=xml`;
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 border border-brand-gold bg-brand-gold-light rounded-2xl relative text-center shadow-lg my-8 select-none mx-4">
      {/* Decorative Gold Leaf Ornaments */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 flex items-center justify-center space-x-2 text-brand-gold">
        <span className="text-xl">❀</span>
        <span className="h-[1px] w-12 bg-brand-gold inline-block"></span>
        <span className="text-xs font-serif uppercase tracking-widest text-brand-gold-dark">Menuju Hari Bahagia</span>
        <span className="h-[1px] w-12 bg-brand-gold inline-block"></span>
        <span className="text-xl">❀</span>
      </div>

      <div className="mt-8 grid grid-cols-4 gap-3 w-full max-w-sm">
        {/* Days */}
        <div className="flex flex-col items-center bg-white border border-pink-100 rounded-xl py-3 px-2 shadow-sm relative group hover:scale-[1.02] transition-transform duration-300">
          <div className="absolute top-0 inset-x-0 h-[3px] bg-brand-pink rounded-t-xl"></div>
          <span className="font-serif text-3xl font-bold text-brand-pink-dark">
            {timeLeft.isOver ? '00' : formatNum(timeLeft.days)}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mt-1">Hari</span>
        </div>

        {/* Hours */}
        <div className="flex flex-col items-center bg-white border border-pink-100 rounded-xl py-3 px-2 shadow-sm relative group hover:scale-[1.02] transition-transform duration-300">
          <div className="absolute top-0 inset-x-0 h-[3px] bg-brand-pink rounded-t-xl"></div>
          <span className="font-serif text-3xl font-bold text-brand-pink-dark">
            {timeLeft.isOver ? '00' : formatNum(timeLeft.hours)}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mt-1">Jam</span>
        </div>

        {/* Minutes */}
        <div className="flex flex-col items-center bg-white border border-pink-100 rounded-xl py-3 px-2 shadow-sm relative group hover:scale-[1.02] transition-transform duration-300">
          <div className="absolute top-0 inset-x-0 h-[3px] bg-brand-pink rounded-t-xl"></div>
          <span className="font-serif text-3xl font-bold text-brand-pink-dark">
            {timeLeft.isOver ? '00' : formatNum(timeLeft.minutes)}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mt-1">Menit</span>
        </div>

        {/* Seconds */}
        <div className="flex flex-col items-center bg-white border border-pink-100 rounded-xl py-3 px-2 shadow-sm relative group hover:scale-[1.02] transition-transform duration-300">
          <div className="absolute top-0 inset-x-0 h-[3px] bg-brand-pink rounded-t-xl"></div>
          <span className="font-serif text-3xl font-bold text-brand-pink-dark animate-pulse">
            {timeLeft.isOver ? '00' : formatNum(timeLeft.seconds)}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mt-1">Detik</span>
        </div>
      </div>

      {timeLeft.isOver ? (
        <p className="mt-5 text-sm text-brand-pink-dark font-serif italic font-medium">
          Acara sedang berlangsung atau telah terlaksana. Terima kasih atas doa restunya!
        </p>
      ) : (
        <a
          href={getGoogleCalendarLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center space-x-2 bg-gradient-to-r from-brand-pink-dark to-brand-pink text-white px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider hover:opacity-95 shadow-md active:scale-95 transition-all duration-200 cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          <span>Simpan Tanggal di Kalender</span>
        </a>
      )}
    </div>
  );
}
