import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-[220px] flex-shrink-0 pt-8 border-r border-transparent h-screen sticky top-0">
      <nav className="flex flex-col gap-4 text-sm px-4">
        <Link href="/">Home</Link>
        <Link href="/post">Post</Link>
        <Link href="/search">Search</Link>
      </nav>
    </aside>
  );
}
