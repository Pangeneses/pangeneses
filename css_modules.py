#!/usr/bin/env python3
"""
Convert a React/Vite project's component CSS to CSS Modules, recursively.

  python3 css_modules.py src            # dry run — shows what would change
  python3 css_modules.py src --apply    # does it

For every .tsx/.ts file that does   import "./x.css";
  - x.css            → x.module.css   (renamed once, even if imported by several files)
  - import "./x.css" → import styles from "./x.module.css";
  - className="a b"  → className={`${styles["a"]} ${styles["b"]}`}
Global CSS is left alone: anything imported by main.tsx (index.css) and any file in GLOBAL.
Things it can't convert safely are listed at the end for you to fix by hand.
"""
import os, re, sys

GLOBAL = {"index.css"}            # never converted — stays global
SKIP_FILES = {"main.tsx", "main.ts"}

IMPORT_RE = re.compile(r'''^(\s*)import\s+(["'])(\.{1,2}/[^"']+?)(?<!\.module)\.css\2\s*;?\s*$''', re.M)
CLASS_RE = re.compile(r'\.(-?[A-Za-z_][\w-]*)')
STATIC_CN = re.compile(r'className="([^"]*)"')
DYNAMIC_CN = re.compile(r'className=\{')
LIB_STATE = {"active", "pending", "transitioning"}   # classes React Router adds itself


def css_classes(path):
    text = open(path, encoding="utf-8").read()
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)        # drop comments
    text = re.sub(r"url\([^)]*\)", "", text)                  # drop url(...) — file.ext isn't a class
    text = re.sub(r"\{[^{}]*\}", "{}", text)                  # drop declarations (0.5rem etc.)
    return set(CLASS_RE.findall(text))


def main():
    root = sys.argv[1] if len(sys.argv) > 1 else "src"
    apply = "--apply" in sys.argv
    renames = {}          # old css path → new css path
    edits = {}            # tsx path → new text
    manual = []           # (file, line, reason)

    for dirpath, _, files in os.walk(root):
        if "node_modules" in dirpath:
            continue
        for name in files:
            if not name.endswith((".tsx", ".ts")) or name in SKIP_FILES:
                continue
            path = os.path.join(dirpath, name)
            text = open(path, encoding="utf-8").read()
            imports = [m for m in IMPORT_RE.finditer(text)
                       if os.path.basename(m.group(3)) + ".css" not in GLOBAL]
            if not imports:
                continue

            # one module variable per imported css file
            modules = []      # (var, classes)
            for m in imports:
                rel = m.group(3) + ".css"
                css_path = os.path.normpath(os.path.join(dirpath, rel))
                if not os.path.exists(css_path):
                    manual.append((path, text[: m.start()].count("\n") + 1, f"imports {rel}, which doesn't exist"))
                    continue
                var = "styles" if len(imports) == 1 else re.sub(r"\W+(\w)", lambda g: g.group(1).upper(),
                                                                  os.path.basename(m.group(3))) + "Styles"
                modules.append((m, var, css_path, css_classes(css_path)))
                renames[css_path] = css_path[:-4] + ".module.css"
                for state in LIB_STATE & css_classes(css_path):
                    manual.append((css_path, 0, f".{state} is added by a library at runtime — "
                                                f"write it as :global(.{state}) in the module"))

            if not modules:
                continue

            # rewrite imports (from the end so offsets stay valid)
            new = text
            for m, var, css_path, _ in sorted(modules, key=lambda x: -x[0].start()):
                quote = m.group(2)
                new = new[: m.start()] + f"{m.group(1)}import {var} from {quote}{m.group(3)}.module.css{quote};" + new[m.end():]

            # rewrite static className="..."
            def owner(cls):
                for _, var, _, classes in modules:
                    if cls in classes:
                        return var
                return ""

            def static(mm):
                tokens = mm.group(1).split()
                if not tokens:
                    return mm.group(0)
                if not any(owner(t) for t in tokens):
                    line = new[: mm.start()].count("\n") + 1
                    for t in tokens:
                        manual.append((path, line, f'class "{t}" isn\'t in this component\'s CSS — left as a plain global name'))
                    return mm.group(0)      # nothing to scope — leave it exactly as it was
                parts = [f'{owner(t)}["{t}"]' if owner(t) else t for t in tokens]
                for t in tokens:
                    if not owner(t):
                        line = new[: mm.start()].count("\n") + 1
                        manual.append((path, line, f'class "{t}" isn\'t in this component\'s CSS — left as a plain global name'))
                if len(parts) == 1 and owner(tokens[0]):
                    return "className={" + parts[0] + "}"
                return "className={`" + " ".join("${" + p + "}" if owner(t) else p for p, t in zip(parts, tokens)) + "`}"

            new = STATIC_CN.sub(static, new)

            for mm in DYNAMIC_CN.finditer(new):
                snippet = new[mm.end(): new.find("\n", mm.end())].strip()
                if snippet.startswith(("styles", "`${")) or re.match(r"\w+Styles\[", snippet):
                    continue      # one we just wrote
                manual.append((path, new[: mm.start()].count("\n") + 1, "className={...} expression — convert by hand"))

            if new != text:
                edits[path] = new

    # CSS files no component imports — they style nothing (or are imported some other way)
    imported = set(renames)
    orphans = []
    for dirpath, _, files in os.walk(root):
        if "node_modules" in dirpath:
            continue
        for name in files:
            p = os.path.normpath(os.path.join(dirpath, name))
            if name.endswith(".css") and not name.endswith(".module.css") and name not in GLOBAL and p not in imported:
                orphans.append(p)

    # ── report ────────────────────────────────────────────────────────────────
    print(("APPLYING" if apply else "DRY RUN — nothing changed; add --apply to do it") + "\n")
    print(f"{len(renames)} CSS files → .module.css")
    for old, newp in sorted(renames.items()):
        print(f"  {old}  →  {os.path.basename(newp)}")
    print(f"\n{len(edits)} component files rewritten")
    for p in sorted(edits):
        print(f"  {p}")
    if orphans:
        print(f"\n{len(orphans)} CSS files not imported by any component — left alone:")
        for p in sorted(orphans):
            print(f"  {p}")
    if manual:
        print(f"\n{len(manual)} things to check by hand:")
        for f, line, why in sorted(set(manual)):
            print(f"  {f}{':' + str(line) if line else ''}  {why}")

    if apply:
        for p, t in edits.items():
            open(p, "w", encoding="utf-8").write(t)
        for old, newp in renames.items():
            os.rename(old, newp)
        print("\nDone.")


if __name__ == "__main__":
    main()
