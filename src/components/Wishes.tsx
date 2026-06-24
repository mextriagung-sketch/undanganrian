import React, { useState, useEffect } from 'react';
import { GuestWish } from '../types';
import { MessageSquare, Check, Heart, User } from 'lucide-react';

export default function Wishes() {
  const STORAGE_KEY = 'wedding_wishes_rian_elly';

  const defaultWishes: GuestWish[] = [
    {
      id: 'default-1',
      name: 'Budi Santoso & Keluarga',
      wish: 'Selamat menempuh hidup baru Rian dan Elly! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Semoga cinta kalian abadi hingga jannah-Nya.',
      status: 'Hadir',
      timestamp: '2 jam yang lalu',
    },
    {
      id: 'default-2',
      name: 'Siti Aminah',
      wish: 'MasyaAllah tabarakallah... Selamat ya Elly cantik, lancar-lancar sampai hari H. Maafin belum bisa hadir langsung karena masih di luar kota, tapi doa terbaik dari jauh yaaaa 🌸',
      status: 'Tidak Hadir',
      timestamp: '5 jam yang lalu',
    },
    {
      id: 'default-3',
      name: 'Heri & Rina (Sobat Lalan)',
      wish: 'Selamat Rian! Akhirnya pelaminan juga masbro! Happy Wedding, semoga dilancarkan segala urusan akad dan resepsinya nanti. Siap meramaikan panggung nanti!',
      status: 'Hadir',
      timestamp: '1 hari yang lalu',
    },
    {
      id: 'default-4',
      name: 'Sri Mulyani',
      wish: 'Selamat berbahagia untuk kedua mempelai dan keluarga besar Bapak Safi\'i & Bapak Supardi. Semoga acaranya berjalan dengan khidmat dan membawa banyak berkah.',
      status: 'Ragu',
      timestamp: '1 hari yang lalu',
    },
  ];

  const [wishes, setWishes] = useState<GuestWish[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    wish: '',
    status: 'Hadir' as GuestWish['status'],
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setWishes(JSON.parse(saved));
      } catch (e) {
        setWishes(defaultWishes);
      }
    } else {
      setWishes(defaultWishes);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultWishes));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.wish.trim()) return;

    const newWish: GuestWish = {
      id: `wish-${Date.now()}`,
      name: formData.name,
      wish: formData.wish,
      status: formData.status,
      timestamp: 'Baru saja',
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    // Reset formData
    setFormData({
      name: '',
      wish: '',
      status: 'Hadir',
    });
    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
    }, 400);
  };

  const statusColors = {
    Hadir: 'bg-green-50 text-green-700 border-green-200',
    'Tidak Hadir': 'bg-red-50 text-red-700 border-red-200',
    Ragu: 'bg-amber-50 text-amber-700 border-amber-200',
  };

  return (
    <div className="py-12 px-6 flex flex-col items-center">
      <div className="text-center max-w-sm mb-10">
        <h2 className="font-serif text-3xl font-bold text-gray-800 tracking-tight mb-2">
          Buku Tamu & RSVP
        </h2>
        <p className="text-xs text-gray-500 leading-relaxed">
          Kirimkan ucapan selamat, doa restu, serta konfirmasi kehadiran Anda melalui formulir interaktif di bawah ini.
        </p>
      </div>

      {/* Wishes Form */}
      <div className="w-full max-w-md bg-white border border-pink-100 rounded-3xl p-6 shadow-sm relative overflow-hidden mb-12">
        <div className="absolute top-0 inset-x-0 h-1.5 bg-brand-pink-dark"></div>
        <div className="flex items-center space-x-2 text-brand-pink-dark mb-4">
          <MessageSquare className="w-5 h-5" />
          <h3 className="font-serif font-bold text-lg text-gray-800">Kirim Doa Restu</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name input */}
          <div className="space-y-1">
            <label htmlFor="guest-name" className="text-xs font-semibold text-gray-700 block">
              Nama Lengkap
            </label>
            <input
              id="guest-name"
              type="text"
              required
              placeholder="Masukkan nama Anda..."
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full text-xs px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-pink focus:ring-1 focus:ring-brand-pink bg-pink-50/10 placeholder-gray-400 font-sans transition-all"
            />
          </div>

          {/* Message Textarea */}
          <div className="space-y-1">
            <label htmlFor="guest-wish" className="text-xs font-semibold text-gray-700 block">
              Ucapan / Doa Restu
            </label>
            <textarea
              id="guest-wish"
              required
              rows={4}
              placeholder="Tulis ucapan selamat dan doa restu Anda..."
              value={formData.wish}
              onChange={(e) => setFormData({ ...formData, wish: e.target.value })}
              className="w-full text-xs px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-pink focus:ring-1 focus:ring-brand-pink bg-pink-50/10 placeholder-gray-400 font-sans resize-none transition-all animate-none"
            />
          </div>

          {/* RSVP Status */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-700 block mb-1">
              Konfirmasi Kehadiran
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Hadir', 'Ragu', 'Tidak Hadir'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFormData({ ...formData, status })}
                  className={`py-2 px-1 rounded-xl text-[10px] font-bold border transition-all cursor-pointer select-none text-center ${
                    formData.status === status
                      ? 'bg-brand-pink text-white border-brand-pink'
                      : 'bg-white text-gray-500 border-gray-200 hover:bg-pink-50/10'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-brand-pink-dark to-brand-pink text-white py-3 rounded-xl text-xs font-bold shadow-md hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center space-x-1 mt-6"
          >
            {isSubmitted ? (
              <>
                <Check className="w-4 h-4 animate-bounce" />
                <span>Terkirim! Terima Kasih</span>
              </>
            ) : (
              <>
                <Heart className="w-4 h-4" />
                <span>Kirim Ucapan</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Guestbook List Box */}
      <div className="w-full max-w-md space-y-4 max-h-[500px] overflow-y-auto pr-2">
        <div className="text-xs font-bold text-gray-400 font-mono tracking-wider mb-2 flex items-center justify-between border-b pb-2">
          <span>{wishes.length} UCAPAN & DOA</span>
          <span className="text-brand-pink">✿</span>
        </div>

        {wishes.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-pink-50 rounded-2xl p-4 shadow-sm relative hover:scale-[1.01] transition-transform duration-300"
          >
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-brand-pink-dark shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-sans font-bold text-xs text-gray-800">
                    {item.name}
                  </h4>
                  <span className="text-[9px] text-gray-400 font-mono">
                    {item.timestamp}
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-normal font-sans pt-1">
                  {item.wish}
                </p>
                
                {/* Meta details */}
                <div className="flex items-center space-x-2 pt-2">
                  <span className={`text-[8px] font-bold border px-2 py-0.5 rounded-full ${statusColors[item.status]}`}>
                    {item.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
