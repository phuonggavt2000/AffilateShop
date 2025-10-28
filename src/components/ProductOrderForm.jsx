import { useState } from "react";

// === Order Form Component (Vite + React + Tailwind) ===
// - Màu chủ đạo xanh dương
// - Radio gói ưu đãi, checkbox size + màu, ghi chú, nút ĐẶT HÀNG
// - Không cần cài thêm thư viện icon (dùng SVG inline)

export default function OrderForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    deal: "deal2",
    sizes: new Set(["L"]),
    colors: new Set(["den"]),
    note: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const deals = [
    {
      id: "deal1",
      label: "Mua 2 quần giá 280K + 30K ship",
    },
    {
      id: "deal2",
      label: "Mua 3 tặng 1 = 4 quần 440K (chỉ 110K/quần) + miễn ship",
      hot: true,
      recommended: true,
    },
    {
      id: "deal3",
      label: "Mua 6 quần 594K (chỉ 99K/quần) + miễn ship toàn quốc (Deal Hot)",
      badge: "HOT",
    },
  ];

  const sizes = [
    { id: "L", label: "Size L" },
    { id: "XL", label: "Size XL" },
    { id: "XL", label: "Size XL" },
    { id: "XL", label: "Size XL" },
  ];

  const colors = [
    { id: "den", label: "Màu đen" },
    { id: "hong", label: "Màu hồng" },
    { id: "do", label: "Màu đỏ" },
    { id: "da", label: "Màu da" },
    { id: "kem", label: "Màu kem" },
    { id: "trang", label: "Màu trắng" },
  ];

  const toggle = (key, value) =>
    setForm((p) => {
      const next = new Set(p[key]);
      next.has(value) ? next.delete(value) : next.add(value);
      return { ...p, [key]: next };
    });

  const setField = (key, value) => setForm((p) => ({ ...p, [key]: value }));

  const invalid = {
    name: submitted && !form.name.trim(),
    phone: submitted && !form.phone.trim(),
    address: submitted && !form.address.trim(),
    sizes: submitted && form.sizes.size === 0,
    colors: submitted && form.colors.size === 0,
  };

  function onSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    const hasError = Object.values(invalid).some(Boolean);
    if (hasError) return;

    // Demo: log dữ liệu (bạn có thể call API ở đây)
    const payload = {
      ...form,
      sizes: Array.from(form.sizes),
      colors: Array.from(form.colors),
    };
    console.log("ORDER:", payload);
    alert("Đã gửi đơn! Xem payload trong console.");
  }

  return (
    <div className="  bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center w-full rounded-t-2xl mt-3">
      <div className="max-w-full rounded-2xl">
        {/* Header banner */}
        <div className="rounded-t-2xl text-white text-center pt-4 ">
          <p className="text-lg font-bold">Điền thông tin để đặt hàng ngay</p>
        </div>

        {/* Card body */}
        <form onSubmit={onSubmit} className="p-4 space-y-2 ">
          <div className="rounded-xl p-3 shadow-lg bg-white/60 backdrop-blur-sm ">
            {/* row: name + phone */}

            <div className="grid grid-cols-2 gap-2">
              <Field
                label="Họ và tên"
                required
                placeholder="Nhập họ tên"
                value={form.name}
                onChange={(v) => setField("name", v)}
                invalid={invalid.name}
                icon={<ion-icon name="person"></ion-icon>}
              />
              <Field
                label="Số điện thoại"
                required
                placeholder="SĐT liên hệ"
                value={form.phone}
                onChange={(v) => setField("phone", v)}
                invalid={invalid.phone}
                icon={<ion-icon name="call"></ion-icon>}
              />
            </div>

            {/* address */}
            <div className="mt-2">
              <Field
                label="Địa chỉ"
                required
                placeholder="Số nhà, đường, quận/huyện, tỉnh/thành"
                value={form.address}
                onChange={(v) => setField("address", v)}
                invalid={invalid.address}
                icon={<ion-icon name="location"></ion-icon>}
              />
            </div>
          </div>

          {/* deals */}
          <Group
            title="Chọn ưu đãi"
            icon={<ion-icon name="information-circle" size="small"></ion-icon>}
          >
            <div className="">
              {deals.map((d) => (
                <label
                  key={d.id}
                  className={
                    "flex items-start gap-2  px-3 py-2 cursor-pointer transition shadow-sm " +
                    (form.deal === d.id ? "" : "")
                  }
                >
                  <input
                    type="radio"
                    className="mt-1 accent-blue-600"
                    name="deal"
                    checked={form.deal === d.id}
                    onChange={() => setField("deal", d.id)}
                  />
                  <div className="flex-1 text-sm leading-snug">
                    <p className="font-medium text-black">
                      {d.label}
                      {d.badge && (
                        <span className="ml-2 inline-block text-[10px] font-bold bg-red-500 text-white px-1.5 py-0.5 rounded">
                          {d.badge}
                        </span>
                      )}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </Group>

          {/* sizes */}
          <Group
            title="Size"
            icon={<ion-icon name="pricetag-sharp"></ion-icon>}
            required
            invalid={invalid.sizes}
          >
            <div className="grid grid-cols-2 text-[10px] font-bold">
              {sizes.map((s) => (
                <CheckboxChip
                  key={s.id}
                  checked={form.sizes.has(s.id)}
                  onChange={() => toggle("sizes", s.id)}
                  label={s.label}
                />
              ))}
            </div>
          </Group>

          {/* colors */}
          <Group title="Màu sắc" required invalid={invalid.colors}>
            <div className="grid grid-cols-2 ">
              {colors.map((c) => (
                <CheckboxChip
                  key={c.id}
                  checked={form.colors.has(c.id)}
                  onChange={() => toggle("colors", c.id)}
                  label={c.label}
                />
              ))}
            </div>
          </Group>

          {/* note */}
          <div>
            <textarea
              rows={2}
              value={form.note}
              onChange={(e) => setField("note", e.target.value)}
              placeholder="Bạn để lại lời nhắn tại đây nhé để nhân viên sẽ gọi xác nhận!"
              className="w-full rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-blue-500 shadow-lg px-3 py-2 text-sm"
            />
          </div>

          {/* submit */}
          <div className="flex item-center justify-center">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 font-bold uppercase tracking-wide bg-white/80 text-blue-800 backdrop-blur-md rounded-xl py-3 shadow-lg"
            >
              <ion-icon name="cart" size="small"></ion-icon>
              Đặt hàng
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Group({ title, icon, required, invalid, children }) {
  return (
    <div className="rounded-xl  p-3 shadow-lg bg-white/60 backdrop-blur-sm ">
      <div className="hidden items-center gap-2 text-sm font-semibold text-blue-600 mb-2 ">
        {icon ? icon : <ion-icon name="color-palette"></ion-icon>}
        <span className="text-slate-800 ">
          {title}
          {required && <span className="text-red-500"> *</span>}
        </span>
        {invalid && (
          <span className="ml-auto text-[12px] text-red-600">
            Vui lòng chọn
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

function Field({
  label,
  required,
  placeholder,
  value,
  onChange,
  invalid,
  icon,
}) {
  return (
    <div className="relative">
      <label className="sr-only">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      <div className={`relative flex items-center `}>
        <span className="absolute left-3 text-blue-600 mt-1">{icon}</span>
        <input
          className={
            "w-full rounded-lg border bg-white pl-9 pr-3 py-2 text-sm shadow-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 " +
            (invalid
              ? "border-red-400"
              : "border-slate-200 focus:border-blue-500")
          }
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      {invalid && (
        <span className="mt-1 block text-[12px] text-red-600">
          Không được bỏ trống
        </span>
      )}
    </div>
  );
}

function CheckboxChip({ checked, onChange, label }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={"w-full text-left text-sm" + (checked ? "" : " ")}
    >
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="focus:bg-red-50"
        />
        <p className="font-medium text-[14px]  text-black">{label}</p>
      </div>
    </button>
  );
}

function Perk({ icon, label }) {
  return (
    <div className="rounded-xl py-3 shadow-inner">
      <div className="mx-auto w-8 h-8 mb-1 grid place-items-center rounded-full bg-white border border-blue-100">
        {icon}
      </div>
      <p className="px-2 leading-tight">{label}</p>
    </div>
  );
}
