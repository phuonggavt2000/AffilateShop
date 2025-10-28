function Item({ active, icon, label }) {
  return (
    <div className={`grid place-items-center py-2 text-slate-500 ${active ? 'text-blue-700' : ''}`}>
      <span className="text-xl" aria-hidden>{icon}</span>
      <span className="text-xs mt-0.5">{label}</span>
    </div>
  )
}

export default function BottomNav() {
  return (
    <nav className="fixed left-0 right-0 bottom-0 mx-auto max-w-app bg-white grid grid-cols-4 border-t shadow-lg">
      <Item active icon="🏠" label="Trang chủ" />
      <Item icon="📑" label="Danh mục" />
      <Item icon="🛒" label="Giỏ hàng" />
      <Item icon="👤" label="Tài khoản" />
    </nav>
  )
}

