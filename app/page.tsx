import Link from "next/link";
import Icon from "@/components/Icon";
import ThemeToggle from "@/components/ThemeToggle";

export default function Landing() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center">
      <div className="fixed top-4 right-4"><ThemeToggle /></div>
      <div className="card flex w-full max-w-xl flex-col items-center !px-6 !py-12 text-center">
      <img src="/logo.png" alt="Rust Mascot" width={160} height={160} className="mb-5 h-40 w-40" style={{ imageRendering: "pixelated" }} />
      <h1 className="text-5xl tracking-tight sm:text-6xl">Learn Rust</h1>
      <p className="mt-4 max-w-md text-lg text-muted">From your first line to a web server. Free, with no account. Become a Rustacean now!</p>
      <Link href="/tree/" className="btn mt-8 !px-6 !py-3 text-lg">Start learning <Icon name="arrow-right" /></Link>
      </div>
    </div>
  );
}
