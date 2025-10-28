export default function BuyerPulseBanner({ viewers = 34, left = 44, total = 250 }) {
  const CartIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-7 h-7 text-black animate-pulse-scale"
    >
      <path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 .001 3.999A2 2 0 0 0 17 18zM6.2 5l.27-1.35A1 1 0 0 1 7.44 2.9h1.86a1 1 0 0 1 .98.8L10.5 5H20a1 1 0 0 1 .97 1.24l-1.8 7.2A2 2 0 0 1 17.23 15H9.11a2 2 0 0 1-1.95-1.58L5.15 6H3V4h2.46a1 1 0 0 1 .74.32c.18.2.29.45.31.72z" />
    </svg>
  );

  return (
    <div className="space-y-2 my-3">
      <style>{`
        @keyframes pulseScale { 0%,100%{transform:scale(1)} 50%{transform:scale(1.15)} }
        .animate-pulse-scale { animation: pulseScale 1.2s ease-in-out infinite; transform-origin:center; }
      `}</style>

      <div className="flex items-center gap-3 rounded-full border border-black/50 bg-white px-4 py-2 shadow-sm">
        <CartIcon />
        <p className="text-[16px] md:text-[17px] text-slate-900">
          Đang có <span className="font-bold text-red-700">{viewers}</span> người thêm vào giỏ hàng!
        </p>
      </div>

      <p className="text-[15px] md:text-[16px] text-slate-900">
        Số lượng sản phẩm còn lại: <span className="font-extrabold text-red-700">{left}</span>/<span className="font-extrabold">{total}</span> sản phẩm!
      </p>
    </div>
  );
}

