import { Fragment } from "react";

function inline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**"))
      return (
        <strong key={i} className="font-semibold text-foreground">
          {p.slice(2, -2)}
        </strong>
      );
    if (p.startsWith("*") && p.endsWith("*")) return <em key={i}>{p.slice(1, -1)}</em>;
    return <Fragment key={i}>{p}</Fragment>;
  });
}

const cells = (row: string) =>
  row
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());

export function Markdown({ source }: { source: string }) {
  const lines = source.split("\n");
  const out: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i] ?? "";

    if (/^\|/.test(line) && /^\|[\s:-]+\|/.test(lines[i + 1] ?? "")) {
      const head = cells(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && /^\|/.test(lines[i] ?? "")) rows.push(cells(lines[i++] ?? ""));
      out.push(
        <div key={out.length} className="my-4 overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                {head.map((h, k) => (
                  <th key={k} className="px-3 py-2 text-left font-semibold">
                    {inline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, k) => (
                <tr key={k} className="border-t border-border">
                  {r.map((c, j) => (
                    <td key={j} className="px-3 py-2 align-top">
                      {inline(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    if (/^- /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^- /.test(lines[i] ?? "")) items.push((lines[i++] ?? "").slice(2));
      out.push(
        <ul key={out.length} className="my-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {items.map((it, k) => (
            <li key={k}>{inline(it)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    i++;

    if (!line.trim()) continue;
    if (line.startsWith("# ")) {
      out.push(
        <h1 key={out.length} className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground">
          {inline(line.slice(2))}
        </h1>,
      );
      continue;
    }
    if (line.startsWith("## ")) {
      out.push(
        <h2
          key={out.length}
          className="mt-6 border-b border-border pb-1 font-display text-lg font-semibold text-foreground"
        >
          {inline(line.slice(3))}
        </h2>,
      );
      continue;
    }
    if (line.startsWith("### ")) {
      out.push(
        <h3 key={out.length} className="mt-4 text-base font-semibold text-foreground">
          {inline(line.slice(4))}
        </h3>,
      );
      continue;
    }
    if (line.trim() === "---") {
      out.push(<hr key={out.length} className="my-5 border-border" />);
      continue;
    }
    out.push(
      <p key={out.length} className="my-2 text-sm leading-relaxed text-muted-foreground">
        {inline(line)}
      </p>,
    );
  }

  return <div className="max-w-none">{out}</div>;
}