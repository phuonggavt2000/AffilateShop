export default function Footer() {
  return (
    <footer className="bg-[#152235] text-slate-100 px-4 py-10">
      <div className="max-w-app mx-auto space-y-8">
        <div>
          <div className="text-2xl text-white mb-2 font-pacifico">
            Fashion Store
          </div>
          <p className="text-slate-300 text-sm leading-relaxed mb-4">
            Phong cách thời trang hiện đại, chất lượng cao với giá cả hợp lý.
            Mang đến cho bạn những sản phẩm thời trang trendy nhất.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <div className="text-lg font-semibold mb-4">Liên hệ</div>
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-red-600/90 grid place-items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.31 1.77.57 2.61a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.47-1.09a2 2 0 0 1 2.11-.45c.84.26 1.71.45 2.61.57A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span className="text-slate-300 text-sm">0375956703</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8  rounded-full bg-red-600/90 grid place-items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                    <path d="m22 6-10 7L2 6" />
                  </svg>
                </span>
                <span className="text-slate-300 text-sm">
                  canndysaler@fashionstore.vn
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-red-600/90 grid place-items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className="text-slate-300 text-sm">
                  86 Mạc Đĩnh Chi, Quận 1, TP.HCM
                </span>
              </div>
            </div>
          </div>

          <div>
            <div className="text-lg font-semibold mb-4">Liên kết nhanh</div>
            <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3 text-slate-300">
              <a
                className="text-slate-300 text-sm hover:text-white transition-colors"
                href="#"
              >
                Về chúng tôi
              </a>
              <a
                className="text-slate-300 text-sm hover:text-white transition-colors"
                href="#"
              >
                Chính sách bảo mật
              </a>
              <a
                className="text-slate-300 text-sm hover:text-white transition-colors"
                href="#"
              >
                Điều khoản sử dụng
              </a>
              <a
                className="text-slate-300 text-sm hover:text-white transition-colors"
                href="#"
              >
                Hướng dẫn mua hàng
              </a>
              <a
                className="text-slate-300 text-sm hover:text-white transition-colors"
                href="#"
              >
                Chính sách đổi trả
              </a>
              <a
                className="text-slate-300 text-sm hover:text-white transition-colors"
                href="#"
              >
                Liên hệ hỗ trợ
              </a>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <div className="text-lg font-semibold mb-4">Đăng ký nhận tin</div>
            <div className="text-slate-300 text-sm">
              Nhận thông tin về sản phẩm mới và ưu đãi đặc biệt
            </div>
            <form
              className="mt-3 flex gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Nhập email của bạn"
                className="flex-1 bg-slate-800/60 text-slate-100 placeholder:text-slate-400 rounded-lg px-4 py-2 ring-1 ring-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <button className="bg-red-600 hover:bg-red-500 text-white font-semibold px-4 py-2 rounded-lg">
                Đăng ký
              </button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}
