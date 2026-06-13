export default function Navbar() {
  const menuItems = [
    { icon: "🏠", title: "سەرەکی" },
    { icon: "📖", title: "چیرۆکەکان" },
    { icon: "📝", title: "ووشەکان" },
    { icon: "🔄", title: "ڤێربەکان" },
    { icon: "🎓", title: "کۆرسەکان" },
    { icon: "🎬", title: "فیلم و دراماکان" },

  ];

  return (
    <nav className="border-b border-slate-800 py-4">

      <div className="text-center mb-5">
        <h1 className="text-4xl font-bold text-yellow-400">
          KurdZman
        </h1>
      </div>

      <div
        dir="rtl"
        className="overflow-x-scroll px-4 [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        <ul className="flex justify-center gap-8 min-w-max text-slate-300 text-lg">

          {menuItems.map((item) => (
            <li
              key={item.title}
              className="flex items-center gap-2 whitespace-nowrap cursor-pointer hover:text-yellow-400 transition"
            >
              <span>{item.icon}</span>
              <span>{item.title}</span>
            </li>
          ))}

        </ul>
      </div>

    </nav>
  );
}