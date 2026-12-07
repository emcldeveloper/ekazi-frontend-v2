/**
 * Collects the page CSS that applies to `root` and its descendants so the
 * element's HTML can be rendered elsewhere (e.g. by the PDF service), where
 * the app's stylesheets are not available.
 *
 * Cascade layers are flattened: any unlayered rule on the receiving page, even
 * a `*` reset, would otherwise override every Tailwind utility.
 */
export const collectCss = (root: HTMLElement): string => {
  const matchesRoot = (selector: string) => {
    // Pseudo-elements never match querySelector, so test their host instead
    const host = selector
      .replace(/(^|[\s,>+~(])::[\w-]+(\([^)]*\))?/g, "$1*")
      .replace(/::[\w-]+(\([^)]*\))?/g, "");
    try {
      return root.matches(host) || root.querySelector(host) !== null;
    } catch {
      return false;
    }
  };

  const serializeRule = (rule: CSSRule): string => {
    if (rule instanceof CSSStyleRule) {
      const isTheme = /(^|,)\s*:root\b/.test(rule.selectorText);
      return isTheme || matchesRoot(rule.selectorText) ? rule.cssText : "";
    }
    if (rule instanceof CSSLayerBlockRule) return serialize(rule.cssRules);
    if (rule instanceof CSSGroupingRule) {
      const body = serialize(rule.cssRules);
      const prelude = rule.cssText.slice(0, rule.cssText.indexOf("{"));
      return body ? `${prelude}{${body}}` : "";
    }
    // Tailwind registers its variables with these
    return rule instanceof CSSPropertyRule ? rule.cssText : "";
  };

  const serialize = (rules: CSSRuleList): string =>
    Array.from(rules).map(serializeRule).filter(Boolean).join("\n");

  // Layer order decides priority, so emit the layers in that order
  const layers = new Map<string, string[]>();
  const unlayered: string[] = [];
  const layer = (name: string) => {
    const existing = layers.get(name);
    if (existing) return existing;
    const created: string[] = [];
    layers.set(name, created);
    return created;
  };

  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      // Cross-origin stylesheets cannot be read
      continue;
    }

    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSLayerStatementRule) {
        rule.nameList.forEach(layer);
      } else if (rule instanceof CSSLayerBlockRule) {
        layer(rule.name).push(serializeRule(rule));
      } else {
        unlayered.push(serializeRule(rule));
      }
    }
  }

  return [...Array.from(layers.values()).flat(), ...unlayered]
    .filter(Boolean)
    .join("\n");
};

/**
 * Clones `root` with its computed spacing written as inline styles, so a reset
 * on the receiving page cannot collapse it. `root` must be in the document.
 */
export const cloneWithInlineSpacing = (root: HTMLElement): HTMLElement => {
  const clone = root.cloneNode(true) as HTMLElement;
  const sources = [root, ...root.querySelectorAll("*")];
  const targets = [clone, ...clone.querySelectorAll("*")];

  sources.forEach((source, index) => {
    const target = targets[index];
    const canHaveSpacing =
      target instanceof HTMLElement || target instanceof SVGSVGElement;
    if (!canHaveSpacing) return;

    const { margin, padding } = getComputedStyle(source);
    target.style.margin = margin;
    // Computed pixels lose `auto` margins on grid items; keep those as auto
    const styleMap = source.computedStyleMap?.();
    for (const side of [
      "margin-left",
      "margin-right",
      "margin-top",
      "margin-bottom",
    ]) {
      if (styleMap?.get(side)?.toString() === "auto") {
        target.style.setProperty(side, "auto");
      }
    }
    target.style.padding = padding;
  });

  // Text settings the app sets on <html>/<body>, which are not sent along
  const { fontSize, lineHeight, fontFamily } = getComputedStyle(root);
  Object.assign(clone.style, { fontSize, fontFamily });
  // Keep line-height relative so it scales with each element's font size
  clone.style.lineHeight = String(
    parseFloat(lineHeight) / parseFloat(fontSize) || "normal",
  );

  return clone;
};

const toDataUrl = async (url: string): Promise<string> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load font: ${url}`);
  const blob = await res.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
};

/**
 * Returns @font-face rules, with the font files embedded as data URLs, for the
 * Latin fonts used inside `root`. A font that fails to load is left out, so the
 * text falls back to the next font in its stack.
 */
export const collectFontCss = async (root: HTMLElement): Promise<string> => {
  const unquote = (name: string) => name.trim().replace(/^["']|["']$/g, "");

  const usedStyles = new Set<string>();
  // Only elements with their own text count, not containers
  for (const el of root.querySelectorAll("*")) {
    const hasText = Array.from(el.childNodes).some(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
    );
    if (!hasText) continue;
    const style = getComputedStyle(el);
    const family = unquote(style.fontFamily.split(",")[0]);
    usedStyles.add(`${family}|${style.fontStyle}`);
  }

  const faces: Promise<string>[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }

    for (const rule of Array.from(rules)) {
      if (!(rule instanceof CSSFontFaceRule)) continue;

      const prop = (name: string) => rule.style.getPropertyValue(name);
      const family = unquote(prop("font-family"));
      const fontStyle = prop("font-style") || "normal";
      const range = prop("unicode-range");
      if (!usedStyles.has(`${family}|${fontStyle}`)) continue;
      if (range && !/U\+0+-0*FF\b/i.test(range)) continue;

      const url = prop("src").match(/url\(["']?([^"')]+)["']?\)/)?.[1];
      if (!url) continue;

      faces.push(
        toDataUrl(new URL(url, sheet.href ?? document.baseURI).href)
          .then(
            (data) =>
              `@font-face{font-family:"${family}";font-style:${fontStyle};font-weight:${prop("font-weight") || "400"};src:url(${data}) format("woff2");}`,
          )
          .catch(() => ""),
      );
    }
  }

  return (await Promise.all(faces)).join("\n");
};
