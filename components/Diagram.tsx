import type { Diagram as D } from "@/data/types";
import Icon from "./Icon";

const split = (item: string) => {
  const i = item.indexOf(": ");
  return i < 0 ? { head: item, body: "" } : { head: item.slice(0, i), body: item.slice(i + 2) };
};

export default function Diagram({ diagram }: { diagram: D }) {
  const { kind, items } = diagram;

  if (kind === "flow" || kind === "loop") {
    return (
      <ol className="flex flex-col items-center gap-1">
        {items.map((item, i) => (
          <li key={i} className="flex w-full flex-col items-center gap-1">
            {i > 0 && <Icon name="arrow-down" size={18} className="text-accent" />}
            <div className="node w-full text-center">{item}</div>
          </li>
        ))}
        {kind === "loop" && <li className="mt-1 text-sm text-accent"><Icon name="restart" size={16} /> repeats from the top</li>}
      </ol>
    );
  }

  if (kind === "tree") {
    const [root, ...children] = items;
    return (
      <div>
        <div className="node inline-block !border-accent font-semibold">{root}</div>
        <ul className="ml-4">
          {children.map((item, i) => {
            const { head, body } = split(item);
            return (
              <li key={i} className={`relative pt-3 pl-5 before:absolute before:top-0 before:left-0 before:w-px before:bg-accent/60 after:absolute after:top-8 after:left-0 after:h-px after:w-5 after:bg-accent/60 ${i === children.length - 1 ? "before:h-8" : "before:h-full"}`}>
                <div className="node">
                  <span className="font-medium">{head}</span>
                  {body && <span className="block text-muted">{body}</span>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  if (kind === "compare") {
    return (
      <div className="grid gap-2">
        {items.map((item, i) => {
          const { head, body } = split(item);
          return (
            <div key={i} className="node !border-l-8" style={{ borderLeftColor: ["var(--color-warn)", "var(--color-accent)", "var(--color-good)"][i % 3] }}>
              <b>{head}</b>
              <ul className="points text-muted">{body.split(", ").map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-1 grid grid-cols-[1fr_18px_1fr] gap-2 text-center text-xs font-semibold tracking-wide text-muted uppercase"><span>Stack</span><span /><span>Heap</span></div>
      {items.map((item, i) => {
        const [stack, heap] = item.split(" => ");
        return (
          <div key={i} className="mb-2 grid grid-cols-[1fr_18px_1fr] items-center gap-2">
            <div className="node">{stack}</div>
            <Icon name="arrow-right" size={18} className={heap === "none" ? "text-line" : "text-accent"} />
            <div className={`node ${heap === "none" ? "border-dashed text-muted" : ""}`}>{heap === "none" ? "no access" : heap}</div>
          </div>
        );
      })}
    </div>
  );
}
