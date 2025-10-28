export default function ProductDescription() {
  const Bullet = ({ children }) => (
    <li className="flex gap-2">
      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></span>
      <span className="text-slate-700 text-[14px] leading-relaxed">
        {children}
      </span>
    </li>
  );

  const Section = ({ icon, title, children }) => (
    <div className="flex gap-3">
      <div className="text-blue-600 mt-1">{icon}</div>
      <div className="flex-1">
        <span className="text-slate-800 text-[14px] leading-relaxed">
          <span className="font-bold">{title}:</span> {children}
        </span>
      </div>
    </div>
  );

  const DocIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      class="w-6 h-6"
      fill="currentColor"
    >
      <path d="M4.25 6A2.75 2.75 0 0 0 1.5 8.75v6.5A2.75 2.75 0 0 0 4.25 18h15.5A2.75 2.75 0 0 0 22.5 15.25v-6.5A2.75 2.75 0 0 0 19.75 6H4.25Z" />
      <rect
        x="9"
        y="9.25"
        width="8"
        height="1.8"
        rx=".9"
        fill="white"
        opacity=".9"
      />
      <rect
        x="9"
        y="12.25"
        width="6"
        height="1.8"
        rx=".9"
        fill="white"
        opacity=".8"
      />
      <rect x="6.2" y="8.5" width="1.8" height="7" rx=".9" fill="white" />
    </svg>
  );

  const PinIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5"
    >
      <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
    </svg>
  );

  const InfoIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5"
    >
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
    </svg>
  );

  const DetailIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5"
    >
      <path d="M12 2 1 7l11 5 9-4.09V17h2V7L12 2z" />
    </svg>
  );

  const UserIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5"
    >
      <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4.42 0-8 2.24-8 5v2h16v-2c0-2.76-3.58-5-8-5z" />
    </svg>
  );

  return (
    <section className="mt-1">
      <div className="relative border border-slate-200">
        <h2 className="text-center text-xl sm:text-2xl font-extrabold text-slate-800 mb-4 !text-blue-800">
          Mô tả sản phẩm
        </h2>

        <div className="mt-4 space-y-5">
          <Section icon={<DocIcon />} title="Tên sản phẩm">
            Bộ hoodie nam nữ thu đông da kim tuyến dáng thể thao
          </Section>

          <Section icon={<PinIcon />} title="Nguồn gốc">
            Việt Nam.
          </Section>

          <div className="flex gap-3">
            <div className="text-blue-600 mt-1">
              <InfoIcon />
            </div>
            <div className="flex-1">
              <span className="text-slate-800 text-[14px] font-bold">
                Thông tin sản phẩm:
              </span>
              <ul className="mt-1 space-y-2">
                <Bullet>
                  Bộ hoodie nam nữ thu đông da kim tuyến dáng thể thao, thiết kế
                  đẹp mắt.
                </Bullet>
                <Bullet>Sản phẩm mang lại cảm giác thoải mái khi mặc.</Bullet>
                <Bullet>
                  Giá cả hợp lý, phù hợp với nhiều đối tượng khách hàng.
                </Bullet>
              </ul>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="text-blue-600 mt-1">
              <DetailIcon />
            </div>
            <div className="flex-1">
              <p className="text-slate-800 text-[14px] font-bold">
                Mô tả chi tiết:
              </p>
              <ul className="mt-1 space-y-2">
                <Bullet>
                  Sản phẩm được làm từ vải da mềm mịn co dãn thấm hút mồ hôi tốt
                  dạng rất được ưa chuộng cho cảm giác mặc cực kì thoải mái.
                </Bullet>
                <Bullet>
                  Chế độ bảo hành kèm đổi trả khi có vấn đề hoặc không ưng ý về
                  chất lượng sản phẩm rất mong đón nhận được sự ủng hộ của khách
                  hàng.
                </Bullet>
              </ul>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="text-blue-600 mt-1">
              <UserIcon />
            </div>
            <div className="flex-1">
              <p className="text-slate-800 text-[14px] font-bold">
                Phù hợp cho:
              </p>
              <ul className="mt-1 space-y-2">
                <Bullet>
                  Học sinh, sinh viên, dân văn phòng, tín đồ thời trang minimal.
                </Bullet>
                <Bullet>
                  Cặp đôi mặc đồ đôi, nhóm bạn mặc đồ team đi chơi.
                </Bullet>
                <Bullet>
                  Mặc ở nhà, đi dạo, đi chơi, cafe, picnic, du lịch...
                </Bullet>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
