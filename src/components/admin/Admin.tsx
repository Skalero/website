import { useEffect, useState } from "react";
import { defaultContent, type SiteContent } from "../../data/content";
import LoginForm from "./LoginForm";
import ContentEditor from "./ContentEditor";

function deepMerge<T extends object>(base: T, override: Partial<T>): T {
  const result = { ...base } as Record<string, unknown>;
  for (const key of Object.keys(override) as (keyof T)[]) {
    const baseVal = base[key];
    const overrideVal = override[key];
    if (
      overrideVal !== null &&
      typeof overrideVal === "object" &&
      !Array.isArray(overrideVal) &&
      typeof baseVal === "object" &&
      baseVal !== null &&
      !Array.isArray(baseVal)
    ) {
      result[key as string] = deepMerge(baseVal as object, overrideVal as Partial<typeof baseVal>);
    } else if (overrideVal !== undefined) {
      result[key as string] = overrideVal;
    }
  }
  return result as T;
}

type State =
  | { kind: "loading" }
  | { kind: "unauthed" }
  | { kind: "authed"; content: SiteContent };

export default function Admin() {
  const [state, setState] = useState<State>({ kind: "loading" });

  const refresh = async () => {
    try {
      const meRes = await fetch("/api/me", { credentials: "include" });
      const me = await meRes.json();
      if (!me.authed) {
        setState({ kind: "unauthed" });
        return;
      }
      const cRes = await fetch("/api/content", { credentials: "include" });
      const cData = await cRes.json();
      const merged: SiteContent = cData?.content
        ? deepMerge(defaultContent, cData.content as Partial<SiteContent>)
        : defaultContent;
      setState({ kind: "authed", content: merged });
    } catch {
      setState({ kind: "unauthed" });
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST", credentials: "include" });
    setState({ kind: "unauthed" });
  };

  if (state.kind === "loading") {
    return (
      <div className="grid min-h-screen place-items-center bg-bg text-sm text-white/60">
        Lade …
      </div>
    );
  }

  if (state.kind === "unauthed") {
    return <LoginForm onSuccess={refresh} />;
  }

  return <ContentEditor initial={state.content} onLogout={handleLogout} />;
}
