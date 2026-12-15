"use client";
import { useEffect, useSyncExternalStore } from "react";
import Icon from "./Icon";

// Offline support: registers the service worker (public copy of the whole site), tracks
// the connection, and offers "install app" and "update ready" buttons.
type InstallEvent = Event & { prompt: () => Promise<void> };
type State = { online: boolean; ready: boolean; waiting: ServiceWorker | null; install: InstallEvent | null; unsupported: boolean };

let state: State = { online: true, ready: false, waiting: null, install: null, unsupported: false };
const listeners = new Set<() => void>();
const set = (patch: Partial<State>) => { state = { ...state, ...patch }; listeners.forEach((l) => l()); };
const subscribe = (l: () => void) => { listeners.add(l); return () => listeners.delete(l); };
const useOffline = () => useSyncExternalStore(subscribe, () => state, () => state);

let started = false;
function start() {
  if (started) return;
  started = true;
  set({ online: navigator.onLine });
  window.addEventListener("online", () => set({ online: true }));
  window.addEventListener("offline", () => set({ online: false }));
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); set({ install: e as InstallEvent }); });
  window.addEventListener("appinstalled", () => set({ install: null }));
  if (!("serviceWorker" in navigator) || process.env.NODE_ENV !== "production") { set({ unsupported: true }); return; }
  const sw = navigator.serviceWorker;
  if (sw.controller) set({ ready: true });
  sw.addEventListener("message", (e) => { if (e.data?.type === "READY") set({ ready: true }); });
  let reloading = false;
  sw.addEventListener("controllerchange", () => { if (state.waiting === null && !reloading) return; reloading = true; location.reload(); });
  sw.register("/sw.js").then((reg) => {
    const watch = (w: ServiceWorker | null) => {
      if (!w) return;
      w.addEventListener("statechange", () => { if (w.state === "installed" && sw.controller) set({ waiting: w }); });
    };
    if (reg.waiting && sw.controller) set({ waiting: reg.waiting });
    watch(reg.installing);
    reg.addEventListener("updatefound", () => watch(reg.installing));
  }).catch(() => set({ unsupported: true }));
}

/** True while the device has a connection. */
export const useOnline = () => useOffline().online;

export function OfflineSupport() {
  useEffect(start, []);
  const s = useOffline();
  if (s.online && !s.waiting && !s.install) return null;
  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex w-[min(92vw,34rem)] -translate-x-1/2 flex-col gap-2" role="status">
      {!s.online && (
        <p className="card flex items-start gap-2 text-sm">
          <Icon name="close-circle" />
          <span>You are offline. {s.ready ? "Lessons, quizzes, the roadmap, the Rust Book text and your progress still work. Running Rust code needs the internet, so your code is kept here and you can run it when you are back online." : "Open the site once while online so it can be stored for offline use."}</span>
        </p>
      )}
      {s.waiting && (
        <p className="card flex flex-wrap items-center gap-3 text-sm">
          A new version is ready.
          <button className="btn" onClick={() => s.waiting?.postMessage("SKIP_WAITING")}>Update now</button>
        </p>
      )}
      {s.install && s.online && !s.waiting && (
        <p className="card flex flex-wrap items-center gap-3 text-sm">
          Install Rust Quest as an app and learn offline.
          <button className="btn" onClick={() => { s.install?.prompt(); set({ install: null }); }}>Install</button>
          <button className="underline" onClick={() => set({ install: null })}>Not now</button>
        </p>
      )}
    </div>
  );
}

/** Small footer note: is this device ready to learn without internet? */
export function OfflineBadge() {
  const s = useOffline();
  if (s.unsupported) return null;
  return (
    <span className="inline-flex items-center gap-1 text-muted" title="The whole site is stored on this device">
      <Icon name={s.ready ? "check-circle" : "clock-circle"} size={16} />
      {s.ready ? "Works offline" : "Preparing offline mode…"}
    </span>
  );
}
