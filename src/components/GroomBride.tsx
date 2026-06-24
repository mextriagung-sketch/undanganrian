import { Heart } from 'lucide-react';

interface GroomBrideProps {
  coupleImgUrl: string;
}

export default function GroomBride({ coupleImgUrl }: GroomBrideProps) {
  return (
    <div className="py-12 px-6 flex flex-col items-center">
      {/* Surah Ar-Rum Verse */}
      <div className="max-w-md text-center mb-12 relative px-4">
        {/* Subtle decorative background ring */}
        <div className="absolute inset-0 bg-pink-50/50 blur-xl rounded-full -z-10"></div>
        <span className="text-2xl text-brand-pink block mb-3 font-serif">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
        <p className="text-xs text-gray-500 italic leading-relaxed font-sans mb-4">
          "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berpikir."
        </p>
        <span className="text-[11px] font-semibold tracking-wider text-brand-gold-dark font-mono uppercase block">
          — QS. Ar-Rum: 21
        </span>
      </div>

      {/* Decorative Jasmine Divider */}
      <div className="flex items-center space-x-3 mb-10 w-full max-w-xs justify-center text-brand-gold">
        <span className="text-lg">❀</span>
        <span className="h-[1px] bg-gradient-to-r from-transparent to-brand-gold flex-1"></span>
        <Heart className="w-5 h-5 text-brand-pink fill-brand-pink animate-pulse" />
        <span className="h-[1px] bg-gradient-to-l from-transparent to-brand-gold flex-1"></span>
        <span className="text-lg">❀</span>
      </div>

      {/* Couple Main Photo */}
      <div className="mb-14 relative group">
        <div className="absolute inset-0 rounded-full border-4 border-dashed border-brand-gold animate-[spin_50s_linear_infinite] opacity-60"></div>
        <div className="p-2 bg-white rounded-full border-2 border-brand-gold shadow-lg relative z-10 m-2">
          <img
            src={coupleImgUrl}
            alt="Mempelai Rian & Elly"
            className="w-44 h-44 rounded-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-500"
            referrerPolicy="no-referrer"
          />
        </div>
        {/* Decorative badge */}
        <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-brand-pink-dark to-brand-pink text-white rounded-full px-3 py-1 text-[10px] font-bold tracking-widest uppercase shadow-md border border-white z-20">
          The Wedding
        </div>
      </div>

      {/* Groom and Bride Profiles */}
      <div className="w-full max-w-sm space-y-12">
        {/* The Bride - Ellyfiatul Hasanah */}
        <div className="text-center relative p-6 bg-white border border-pink-100 rounded-3xl shadow-sm gold-corner gold-corner-tr gold-corner-bl">
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-white border border-brand-gold rounded-full flex items-center justify-center text-brand-pink font-serif font-bold text-lg shadow-sm">
            E
          </div>
          <h3 className="font-script text-4xl text-brand-pink-dark mt-4 mb-2">
            Ellyfiatul Hasanah
          </h3>
          <p className="text-xs text-brand-gold-dark font-medium italic mb-4">
            Putri Pertama
          </p>
          <div className="text-xs text-gray-600 leading-relaxed space-y-1 mb-4">
            <p className="font-medium text-gray-800">Bapak Safi'i & Ibu Surateni</p>
            <p className="text-gray-400 text-[10px] font-mono leading-none">Alamat:</p>
            <p className="italic text-[11px] px-2 text-gray-500">
              Ds Mulya Jaya P5a RT 03 Dsn. 01 - LALAN
            </p>
          </div>
                 </div>

        {/* Heart Anchor */}
        <div className="flex items-center justify-center">
          <div className="w-10 h-[1.5px] bg-brand-gold-dark"></div>
          <Heart className="w-6 h-6 text-brand-pink-dark mx-3 fill-pink-50" />
          <div className="w-10 h-[1.5px] bg-brand-gold-dark"></div>
        </div>

        {/* The Groom - Rian Adi Saputra */}
        <div className="text-center relative p-6 bg-white border border-pink-100 rounded-3xl shadow-sm gold-corner gold-corner-tl gold-corner-br">
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-white border border-brand-gold rounded-full flex items-center justify-center text-brand-pink font-serif font-bold text-lg shadow-sm">
            R
          </div>
          <h3 className="font-script text-4xl text-brand-pink-dark mt-4 mb-2">
            Rian Adi Saputra
          </h3>
          <p className="text-xs text-brand-gold-dark font-medium italic mb-4">
            Putra Pertama
          </p>
          <div className="text-xs text-gray-600 leading-relaxed space-y-1 mb-4">
            <p className="font-medium text-gray-800">Bapak Supardi & Ibu Sutiyani</p>
            <p className="text-gray-400 text-[10px] font-mono leading-none">Alamat:</p>
            <p className="italic text-[11px] px-2 text-gray-500">
              Ds Mulya Jaya P5a RT 16 (blok pasar) LALAN
            </p>
          </div>
        
        </div>
      </div>
    </div>
  );
}
