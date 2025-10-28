import placeholderAvatar from "../assets/react.svg";

function Stars({ value = 0, size = "text-base" }) {
  const full = Math.floor(value);
  const hasHalf = value - full >= 0.5;
  const empty = 5 - full - (hasHalf ? 1 : 0);
  return (
    <div
      className={`inline-flex items-center ${size} text-yellow-400`}
      aria-label={`${value} trên 5 sao`}
    >
      {Array.from({ length: full }).map((_, i) => (
        <span key={`f-${i}`}>★</span>
      ))}
      {hasHalf && (
        <span className="relative inline-block w-4 h-4 align-middle mx-[1px]">
          <span className="absolute inset-0 text-yellow-400 leading-4">★</span>
          <span className="absolute inset-0 overflow-hidden w-1/2 left-1/2 bg-white [mask:linear-gradient(90deg,transparent_0,black_0)]"></span>
        </span>
      )}
      {Array.from({ length: empty }).map((_, i) => (
        <span key={`e-${i}`} className="text-slate-300">
          ★
        </span>
      ))}
    </div>
  );
}

function Bar({ label, count, total }) {
  const pct = total ? Math.round((count / total) * 100) : 0;
  return (
    <div className="flex items-center gap-2 text-sm ">
      <div className="w-10 text-right text-slate-700 ">
        {label}
        <span className="text-yellow-400  ml-1">★</span>
      </div>
      <div className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden text-slate-700">
        <div className="h-full bg-yellow-400" style={{ width: `${pct}%` }} />
      </div>
      <div className="w-8 text-right !text-slate-700">{count}</div>
    </div>
  );
}

function ReviewItem({ name, daysAgo, rating, text, image, avatar }) {
  return (
    <div>
      <div className="flex gap-3 py-4">
        <img
          src={avatar || placeholderAvatar}
          alt={name}
          className="w-10 h-10 rounded-full object-cover ring-1 ring-slate-200"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 flex-wrap">
            <span className="font-semibold text-slate-800 mr-1">{name}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="4 -3 24 24"
              width="24"
              height="24"
              fill="none"
              className="text-blue-600 flex items-center justify-center"
            >
              {/* <!-- Nền huy hiệu (dùng currentColor để dễ đổi màu) --> */}
              <path
                fill="currentColor"
                d="M11.48 2.87c.78-1.17 2.26-1.17 3.04 0l.15.23c.36.54 1.02.78 1.65.61l.26-.07c1.34-.35 2.6.9 2.25 2.25l-.07.26c-.17.63.07 1.29.61 1.65l.23.15c1.17.78 1.17 2.26 0 3.04l-.23.15c-.54.36-.78 1.02-.61 1.65l.07.26c.35 1.34-.9 2.6-2.25 2.25l-.26-.07c-.63-.17-1.29.07-1.65.61l-.15.23c-.78 1.17-2.26 1.17-3.04 0l-.15-.23c-.36-.54-1.02-.78-1.65-.61l-.26.07c-1.34.35-2.6-.9-2.25-2.25l.07-.26c.17-.63-.07-1.29-.61-1.65l-.23-.15a2.25 2.25 0 0 1 0-3.04l.23-.15c.54-.36.78-1.02.61-1.65l-.07-.26c-.35-1.34.9-2.6 2.25-2.25l.26.07c.63.17 1.29-.07 1.65-.61l.15-.23Z"
              />

              {/* <!-- Dấu tích (đã căn giữa thị giác) --> */}
              <path
                d="M8.1 12.3l2.7 2.7 5.2-5.5"
                stroke="white"
                stroke-width="1.4"
                stroke-linecap="round"
                stroke-linejoin="round"
                transform="translate(1,-3)"
              />
            </svg>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
            <Stars value={rating} size="text-[13px]" />
            <span>{daysAgo}</span>
          </div>
          <p className="text-slate-700 mt-2 leading-relaxed">{text}</p>
          {image && (
            <img
              src={image}
              alt="review"
              className="mt-3 w-24 h-28 object-cover rounded-md ring-1 ring-slate-200"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default function Reviews() {
  const summary = {
    average: 4.6,
    total: 66,
    distribution: {
      5: 56,
      4: 4,
      3: 3,
      2: 2,
      1: 1,
    },
  };

  const list = [
    {
      name: "Ngọc Đức",
      daysAgo: "2 ngày trước",
      rating: 5,
      text: "Giao hàng nhanh, mặc rất thích và ấm. Chất liệu một lớp hơi mỏng với mùa giá lạnh nhưng mặc ở nhà khá ấm. Size đúng với cân nặng, chiều cao.",
      image:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=200&auto=format&fit=crop",
      avatar:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=200&auto=format&fit=crop",
    },
    {
      name: "Minh Đăng",
      daysAgo: "5 ngày trước",
      rating: 4,
      text: "Áo đẹp, chất liệu tốt, form chuẩn. Mình cao 1m75 nặng 65kg mặc size L vừa vặn, sẽ ủng hộ tiếp.",
    },
    {
      name: "Vgọc Đức",
      daysAgo: "2 ngày trước",
      rating: 5,
      text: "Giao hàng nhanh, mặc rất thích và ấm. Chất liệu một lớp hơi mỏng với mùa giá lạnh nhưng mặc ở nhà khá ấm. Size đúng với cân nặng, chiều cao.",
      image:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=200&auto=format&fit=crop",
    },
  ];

  return (
    <section className=" rounded-xl border border-slate-200 overflow-hidden mt-10">
      <h2 className="text-xl font-extrabold text-blue-800 mb-4 text-center mb-4">
        Đánh giá của khách hàng
      </h2>
      <div className="flex items-start gap-6 flex items-center justify-between">
        <div className="min-w-[110px] text-center">
          <div className="text-4xl font-extrabold text-slate-800">
            {summary.average}
          </div>
          <Stars value={summary.average} />
          <div className="text-sm text-slate-600 mt-2 text-slate-700">
            {summary.total} đánh giá
          </div>
        </div>
        <div className="flex-1 space-y-2 pt-1 ">
          {[5, 4, 3, 2, 1].map((n) => (
            <Bar
              key={n}
              label={n}
              count={summary.distribution[n]}
              total={summary.total}
            />
          ))}
        </div>
      </div>
      <div className="border-t bg-slate-50">
        <div className="flex items-center justify-between py-3">
          <div className="font-semibold text-slate-800">
            Nhận xét về sản phẩm
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-700">
            <span className="text-slate-500">Sắp xếp:</span>
            <button className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-slate-200 bg-white hover:bg-slate-50">
              Mới nhất <span>▾</span>
            </button>
          </div>
        </div>
      </div>
      <div className="">
        {list.map((r, i) => (
          <>
            <ReviewItem key={r.name} {...r} />
            {i < list.length - 1 && <div className="h-[2px] bg-slate-300" />}
          </>
        ))}
      </div>
    </section>
  );
}
