export default function QualityCommitment() {
  const items = [
    {
      title: "100% hàng chính hãng",
      desc: "Cam kết nguồn gốc xuất xứ rõ ràng",
    },
    {
      title: "Kiểm tra chất lượng",
      desc: "Mỗi sản phẩm đều được kiểm định kỹ lưỡng",
    },
    {
      title: "Đổi trả dễ dàng",
      desc: "Hỗ trợ đổi trả trong 7 ngày nếu có lỗi",
    },
    {
      title: "Bảo hành uy tín",
      desc: "Chăm sóc khách hàng tận tâm",
    },
  ];

  const ShieldIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width="160"
      height="160"
      fill="none"
      class="text-blue-600"
    >
      {/* <!-- Nền tròn --> */}
      <circle cx="32" cy="32" r="28" fill="#DBEAFE" />

      {/* <!-- Khiên (viền) --> */}
      <path
        d="M32 14
           L48 20
           V30
           c0 10.8-7.1 19.9-16 24
           c-8.9-4.1-16-13.2-16-24
           V20
           L32 14Z"
        stroke="currentColor"
        stroke-width="4.2"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
      />

      {/* <!-- Dấu tích --> */}
      <path
        d="M24 32l6 6 12-12"
        stroke="currentColor"
        stroke-width="4.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );

  const BadgeIcon = () => (
    //  <!-- Verified Wavy Badge -->
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="128"
      height="128"
      fill="none"
      class="text-blue-600"
      transform="translate(-2,6)"
    >
      {/* <!-- Nền tròn --> */}
      <circle cx="12" cy="12" r="10" fill="#DBEAFE" />

      {/* <!-- Viền huy hiệu wavy --> */}
      <path
        d="M11.48 2.87c.78-1.17 2.26-1.17 3.04 0l.15.23c.36.54 1.02.78 1.65.61l.26-.07c1.34-.35 2.6.9 2.25 2.25l-.07.26c-.17.63.07 1.29.61 1.65l.23.15c1.17.78 1.17 2.26 0 3.04l-.23.15c-.54.36-.78 1.02-.61 1.65l.07.26c.35 1.34-.9 2.6-2.25 2.25l-.26-.07c-.63-.17-1.29.07-1.65.61l-.15.23c-.78 1.17-2.26 1.17-3.04 0l-.15-.23c-.36-.54-1.02-.78-1.65-.61l-.26.07c-1.34.35-2.6-.9-2.25-2.25l.07-.26c.17-.63-.07-1.29-.61-1.65l-.23-.15a2.25 2.25 0 0 1 0-3.04l.23-.15c.54-.36.78-1.02.61-1.65l-.07-.26c-.35-1.34.9-2.6 2.25-2.25l.26.07c.63.17 1.29-.07 1.65-.61l.15-.23Z"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
      />

      {/* <!-- Dấu tích ở giữa --> */}
      <path
        d="M10 12.2l2.4 2.3 4.6-4.8"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        transform="translate(-1,-3)"
      />
    </svg>
  );

  const CheckIcon = () => (
    //  <!-- Check Circle Icon -->
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="64"
      height="64"
      fill="none"
    >
      {/* <!-- Nền tròn xanh --> */}
      <circle cx="12" cy="12" r="10" />

      {/* <!-- Dấu tích trắng --> */}
      <path
        d="M8 12l2.5 2.5L16 9"
        stroke="white"
        stroke-width="2.3"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );

  return (
    <section className="mt-4">
      <div className="rounded-2xl py-5">
        <h2 className="text-xl font-extrabold text-blue-800 mb-4 text-center">
          Cam Kết Chất Lượng
        </h2>

        <div className="rounded-2xl shadow-sm ">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <ShieldIcon />
            </div>
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <BadgeIcon />
            </div>
          </div>

          <ul className="space-y-4">
            {items.map((it) => (
              <li key={it.title} className="flex items-start gap-3">
                <span className="mt-1 inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-600 shadow-sm text-blue-600">
                  <CheckIcon />
                </span>
                <div className="text-slate-800 text-[14px] leading-relaxed">
                  <span className="font-bold ">{it.title}</span>
                  <span className="text-slate-600"> - {it.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
