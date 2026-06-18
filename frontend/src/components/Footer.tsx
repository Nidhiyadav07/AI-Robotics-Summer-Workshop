export default function Footer() {
  return (
    <footer className="bg-ink text-paper/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="font-mono text-xs">© {new Date().getFullYear()} Kidrove. All rights reserved.</p>
        <p className="font-mono text-xs">AI & Robotics Summer Workshop · Online · Ages 8–14</p>
      </div>
    </footer>
  );
}
