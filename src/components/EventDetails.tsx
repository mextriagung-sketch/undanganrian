import { Clock, MapPin, Navigation, Calendar } from 'lucide-react';

export default function EventDetails() {
  // Generates real-time directions to Mulya Jaya Lalan
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=Mulya+Jaya+Lalan+Musi+Banyuasin`;

  return (
    <div className="py-12 px-6 bg-brand-pink-soft/50 border-y border-pink-100 flex flex-col items-center relative">
      {/* Decorative Jasmine Frame Corners */}
      <div className="absolute top-4 left-4 text-brand-gold opacity-30 text-lg">✿</div>
      <div className="absolute top-4 right-4 text-brand-gold opacity-30 text-lg">✿</div>
      <div className="absolute bottom-4 left-4 text-brand-gold opacity-30 text-lg">✿</div>
      <div className="absolute bottom-4 right-4 text-brand-gold opacity-30 text-lg">✿</div>

      <div className="text-center max-w-sm mb-10">
        <h2 className="font-serif text-3xl font-bold text-gray-800 tracking-tight mb-2">
          Info Acara
        </h2>
        <p className="text-xs text-gray-500 leading-relaxed">
          Harapan kami, do'a dan restu Bapak/Ibu/Saudara/i sangat bermakna bagi kami.
          Acara akan diselenggarakan pada:
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-xl">
        {/* Akad Nikah */}
        <div className="bg-white border border-brand-gold/30 rounded-3xl p-6 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow duration-300">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-brand-pink-soft to-transparent rounded-tr-3xl -z-10"></div>
          
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-brand-pink/10 text-brand-pink mb-4">
            <Calendar className="w-5 h-5 text-brand-pink-dark" />
          </div>
          
          <h3 className="font-serif text-xl font-bold text-gray-800 mb-2">
            Akad Nikah
          </h3>
          <div className="h-[2px] w-12 bg-brand-gold mb-4"></div>

          <div className="space-y-3 text-xs text-gray-600">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-brand-gold" />
              <span className="font-medium text-gray-700">Kamis, 23 Juli 2026</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-brand-gold" />
              <span>Pukul 08.00 WIB</span>
            </div>
            <div className="flex items-start space-x-2 pt-1 border-t border-dotted border-gray-100">
              <MapPin className="w-4 h-4 text-brand-gold mt-0.5 shrink-0" />
              <span className="leading-relaxed">
                Ds. Mulya Jaya, RT 03 Dsn. 1, P.5, Kec. Lalan (Kediaman Mempelai Wanita)
              </span>
            </div>
          </div>
        </div>

        {/* Resepsi */}
        <div className="bg-white border border-brand-pink/30 rounded-3xl p-6 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow duration-300">
          {/* Highlight top banner */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-pink"></div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-brand-gold-light to-transparent rounded-tr-3xl -z-10"></div>

          <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-brand-gold/10 text-brand-gold mb-4">
            <Clock className="w-5 h-5 text-brand-gold-dark" />
          </div>

          <h3 className="font-serif text-xl font-bold text-gray-800 mb-2">
            Resepsi Pernikahan
          </h3>
          <div className="h-[2px] w-12 bg-brand-pink mb-4"></div>

          <div className="space-y-3 text-xs text-gray-600">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-brand-pink-dark" />
              <span className="font-medium text-gray-700">Kamis, 23 Juli 2026</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-brand-pink-dark" />
              <span>Pukul 11.00 WIB - Selesai</span>
            </div>
            <div className="flex items-start space-x-2 pt-1 border-t border-dotted border-gray-100">
              <MapPin className="w-4 h-4 text-brand-pink-dark mt-0.5 shrink-0" />
              <span className="leading-relaxed">
                Ds. Mulya Jaya, RT 03 Dsn. 1, P.5, Kec. Lalan (Kediaman Mempelai Wanita)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Interactive Location Preview */}
      <div className="mt-10 w-full max-w-sm bg-white border border-pink-100 rounded-3xl p-4 shadow-sm text-center">
        <div className="h-32 bg-pink-50 rounded-2xl relative overflow-hidden flex items-center justify-center border border-dashed border-brand-pink-dark/20 mb-4 bg-[radial-gradient(#ffd6e7_1px,transparent_1px)] [background-size:16px_16px]">
          {/* Mock Elegant Map Styling */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="relative">
              <div className="absolute -inset-2 bg-brand-pink rounded-full animate-ping opacity-30"></div>
              <MapPin className="w-10 h-10 text-brand-pink-dark fill-pink-100 relative z-10" />
            </div>
            <span className="bg-white px-2 py-1 border border-brand-gold rounded-full text-[9px] font-bold text-brand-pink-dark tracking-wider block mt-2 shadow-sm font-mono uppercase">
              MULYA JAYA, LALAN
            </span>
          </div>

          {/* Abstract roads */}
          <div className="absolute top-10 inset-x-0 h-4 bg-white opacity-40 -rotate-12"></div>
          <div className="absolute bottom-6 inset-x-0 h-4 bg-white opacity-40 rotate-[30deg]"></div>
          <div className="absolute left-1/3 inset-y-0 w-4 bg-white opacity-40 rotate-45"></div>
        </div>

        <p className="text-[11px] text-gray-400 font-mono mb-4 px-4 leading-relaxed">
          Kecamatan Lalan, Kabupaten Musi Banyuasin, Sumatera Selatan
        </p>

        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 bg-white border-2 border-brand-gold text-brand-gold-dark hover:bg-brand-gold hover:text-white px-6 py-2.5 rounded-full text-xs font-bold transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm hover:shadow cursor-pointer"
        >
          <Navigation className="w-4 h-4" />
          <span>Buka Google Maps</span>
        </a>
      </div>
    </div>
  );
}
