"use client";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

const items = [
  { href: "/", label: "Home" },
  { href: "/object/", label: "Object" },
  { href: "/people/", label: "People" },
  { href: "/protocol/", label: "Protocol" },
  { href: "/bounds/", label: "Bounds" },
] as const;

export function SiteNav() {
  return (
    <nav>
      {items.map((item) => (
        <a
          key={item.href}
          href={`${base}${item.href}`}
          onClick={(event) => {
            event.preventDefault();
            window.location.assign(`${base}${item.href}`);
          }}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
