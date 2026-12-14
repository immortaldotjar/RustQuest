export const metadata = { title: "Credits | Rust Quest" };

export default function Credits() {
  return (
    <div className="card max-w-2xl">
      <h1 className="mb-3 text-2xl">Credits</h1>
      <ul className="points">
        <li>Lessons follow <a className="underline" href="https://doc.rust-lang.org/book/" target="_blank" rel="noopener noreferrer">The Rust Programming Language</a> book and the official Rust documentation.</li>
        <li>Free for every learner. Progress stays in your browser.</li>
      </ul>
    </div>
  );
}
