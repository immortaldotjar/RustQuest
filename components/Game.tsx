"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { emptySave, type Save } from "@/lib/progress";
import Icon from "./Icon";
import { loadSave, SAVE_KEY, writeSave } from "@/lib/vault";

type Game = {
  ready: boolean;
  save: Save;
  update: (change: (s: Save) => Save) => void;
  trial: boolean;
  setTrial: (on: boolean) => void;
};
const Ctx = createContext<Game | null>(null);
export const useGame = () => useContext(Ctx)!;

export function GameProvider({ children }: { children: ReactNode }) {
  const [save, setSave] = useState<Save>(emptySave);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");
  const [trial, setTrial] = useState(false);
  const current = useRef(save);
  const queue = useRef(Promise.resolve());
  const canStore = useRef(true);

  const persist = useCallback((s: Save) => {
    if (!canStore.current) {
      // a first-time visitor is told only once they have progress that cannot be kept
      setNotice((n) => n || "Your progress is not being saved in this browser. Use HTTPS or localhost, and close other tabs of this site.");
      return;
    }
    queue.current = queue.current.then(() => writeSave(s)).catch(() => setNotice("Your progress could not be saved in this browser."));
  }, []);

  useEffect(() => {
    const load = async () => {
      // never leave the learner waiting: give storage a few seconds, try once more, then play without it
      const attempt = () => {
        const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), 4000));
        return Promise.race([loadSave(), timeout]);
      };
      try {
        const { save: loaded, tampered, isNew } = await attempt().catch(attempt);
        canStore.current = true;
        current.current = loaded;
        setSave(loaded);
        if (tampered) {
          setNotice("The save file was changed outside the game, so progress was reset.");
        }
        if (tampered || isNew) persist(loaded); // a first visit gets a new save straight away
      } catch {
        canStore.current = false;
        let hadSave = false;
        try { hadSave = localStorage.getItem(SAVE_KEY) !== null; } catch { /* storage blocked */ }
        // only worry a returning learner whose saved progress could not be opened; a new visitor has nothing to lose yet
        if (hadSave) setNotice("Saved progress could not be opened, so you are starting fresh and it will not be saved. Use HTTPS or localhost, and close other tabs of this site.");
      }
      setReady(true);
    };
    load();
    // keep several open tabs in step
    const onStorage = (e: StorageEvent) => { if (e.key === SAVE_KEY) load(); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [persist]);

  const update = useCallback((change: (s: Save) => Save) => {
    const next = change(current.current);
    current.current = next;
    setSave(next);
    persist(next);
  }, [persist]);

  return (
    <Ctx.Provider value={{ ready, save, update, trial, setTrial }}>
      {notice && (
        <div role="alert" className="card m-3 flex items-center justify-between gap-3 !bg-warn text-ink">
          <span><Icon name="danger-triangle" className="mr-2" />{notice}</span>
          <button className="btn" onClick={() => setNotice("")}>OK</button>
        </div>
      )}
      {children}
    </Ctx.Provider>
  );
}
