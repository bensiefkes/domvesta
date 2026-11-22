// svh fallback for older browsers.
//
// Browsers before Chrome 108 / Safari 15.4 (e.g. the built-in browser of
// meeting-room touch displays) don't know svh and drop every declaration that
// uses it: the sections lose their padding and the pinned hero collapses to
// nothing. This plugin rewrites every `16svh` to `calc(16 * var(--svh, 1vh))`
// and sets --svh to 1svh only where the browser supports it, so old browsers
// get vh instead. On desktops svh and vh are the same anyway.
//
// A plain `padding: 16vh …; padding: 16svh …;` pair doesn't work: declarations
// that contain var() are only rejected at computed-value time, after the
// cascade has already thrown the vh line away. The minifier also deletes such
// pairs when the build targets support svh.
//
// Write svh as usual in the components; only the built CSS changes.

const SVH = /(-?(?:\d*\.)?\d+)svh\b/g;

const svhFallback = {
  postcssPlugin: "svh-fallback",
  Once(root) {
    let used = false;
    root.walkDecls((decl) => {
      if (!decl.value.includes("svh")) return;
      const value = decl.value.replace(SVH, "calc($1 * var(--svh, 1vh))");
      if (value === decl.value) return;
      decl.value = value;
      used = true;
    });
    if (!used) return;
    // @supports (height: 1svh) { :root { --svh: 1svh } }
    // With the file as source, or Vite warns about a missing `from` option.
    const source = root.source;
    root.append({
      name: "supports",
      params: "(height: 1svh)",
      source,
      nodes: [{ selector: ":root", source, nodes: [{ prop: "--svh", value: "1svh", source }] }],
    });
  },
};

export default {
  plugins: [svhFallback],
};
