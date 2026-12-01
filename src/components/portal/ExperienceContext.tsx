import { useState, type ReactNode } from "react";
import { ExperienceContext } from "./experience-context";

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [hasEntered, setHasEntered] = useState(false);
  const [entryEpoch, setEntryEpoch] = useState(0);
  const [replayRequested, setReplayRequested] = useState(false);

  const completeEntry = () => {
    setHasEntered(true);
    setReplayRequested(false);
    setEntryEpoch((n) => n + 1);
  };

  const requestReplay = () => {
    setHasEntered(false);
    setReplayRequested(true);
  };

  return (
    <ExperienceContext.Provider
      value={{ hasEntered, entryEpoch, replayRequested, completeEntry, requestReplay }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}
