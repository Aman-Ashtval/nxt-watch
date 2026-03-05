import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { VideoItemType } from "@/types/video";

type AppState = {
  savedVideos: VideoItemType[];
  addOrRemoveSavedVideo: (video: VideoItemType) => void;
  isVideoSaved: (id: string) => boolean;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      savedVideos: [],
      addOrRemoveSavedVideo: (video) =>
        set((state) => {
          const exists = state.savedVideos.some((v) => v.id === video.id);
          if (exists) {
            return {
              savedVideos: state.savedVideos.filter((v) => v.id !== video.id),
            };
          }
          return { savedVideos: [...state.savedVideos, video] };
        }),
      isVideoSaved: (id) => get().savedVideos.some((v) => v.id === id),
    }),
    { name: "nxt-watch-saved" }
  )
);
