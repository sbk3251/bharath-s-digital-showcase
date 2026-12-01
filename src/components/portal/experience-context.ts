import { createContext, useContext } from "react";

export type ExperienceContextValue = {
  hasEntered: boolean;
  entryEpoch: number;
  replayRequested: boolean;
  completeEntry: () => void;
  requestReplay: () => void;
};

export const ExperienceContext = createContext<ExperienceContextValue>({
  hasEntered: false,
  entryEpoch: 0,
  replayRequested: false,
  completeEntry: () => {},
  requestReplay: () => {},
});

export function useExperience() {
  return useContext(ExperienceContext);
}
