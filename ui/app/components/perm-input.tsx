import { Fragment } from "react";

// The field an approval is really about, shown first and in full.
const HEADLINE_KEYS = ["command", "file_path", "filePath", "path", "url"];

function show(value: unknown): string {
  if (value === "") return "(empty)";
  return typeof value === "string" ? value : JSON.stringify(value, null, 2);
}

function label(key: string): string {
  return key.replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
}

/** An approval card's input, laid out for a human to judge: the command or
 *  path first, then every other field. Values wrap instead of clipping —
 *  this is the one screen where the user is the security boundary, so no
 *  field may be hidden or cut off. */
export default function PermInput({ input }: { input: unknown }) {
  if (input === null || typeof input !== "object" || Array.isArray(input)) {
    return <pre className="perm-head">{show(input)}</pre>;
  }
  const entries = Object.entries(input as Record<string, unknown>).filter(
    // `kind: "command"` is codex protocol noise; any other kind is shown.
    ([key, value]) => value !== undefined && !(key === "kind" && value === "command"),
  );
  const head = entries.find(([key]) => HEADLINE_KEYS.includes(key));
  const rest = entries.filter((entry) => entry !== head);
  return (
    <div className="perm-input">
      {head && <pre className="perm-head">{show(head[1])}</pre>}
      {rest.length > 0 && (
        <dl className="perm-fields">
          {rest.map(([key, value]) => (
            <Fragment key={key}>
              <dt>{label(key)}</dt>
              <dd>
                <pre>{show(value)}</pre>
              </dd>
            </Fragment>
          ))}
        </dl>
      )}
    </div>
  );
}
