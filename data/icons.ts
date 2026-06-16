import type { IconDefinition } from "@/types/icon.types"
import { ArrowRightIcon } from "@/components/icons/animated/arrow-right-icon"
import { BellIcon } from "@/components/icons/animated/bell-icon"
import { HeartIcon } from "@/components/icons/animated/heart-icon"
import { SearchIcon } from "@/components/icons/animated/search-icon"
import { StarIcon } from "@/components/icons/animated/star-icon"
import { DownloadIcon } from "@/components/icons/animated/download-icon"
import { SettingsIcon } from "@/components/icons/animated/settings-icon"
import { MailIcon } from "@/components/icons/animated/mail-icon"
import { HomeIcon } from "@/components/icons/animated/home-icon"
import { TrashIcon } from "@/components/icons/animated/trash-icon"
import { ShareIcon } from "@/components/icons/animated/share-icon"
import { PlayIcon } from "@/components/icons/animated/play-icon"
import { CheckIcon } from "@/components/icons/animated/check-icon"
import { RefreshIcon } from "@/components/icons/animated/refresh-icon"

export const icons: IconDefinition[] = [
  {
    id: "arrow-right",
    name: "Arrow Right",
    category: "arrows",
    tags: ["arrow", "right", "direction", "next"],
    animationTypes: ["hover", "loop", "mount"],
    keywords: ["navigate", "forward", "proceed"],
    component: ArrowRightIcon,
  },
  {
    id: "bell",
    name: "Bell",
    category: "communication",
    tags: ["bell", "notification", "alert", "ring"],
    animationTypes: ["hover", "loop", "mount"],
    keywords: ["notify", "alert", "reminder"],
    component: BellIcon,
  },
  {
    id: "heart",
    name: "Heart",
    category: "ui",
    tags: ["heart", "like", "love", "favorite"],
    animationTypes: ["hover", "loop", "click"],
    keywords: ["like", "love", "favorite", "bookmark"],
    component: HeartIcon,
  },
  {
    id: "search",
    name: "Search",
    category: "ui",
    tags: ["search", "find", "magnify", "lookup"],
    animationTypes: ["hover", "loop"],
    keywords: ["search", "find", "filter", "query"],
    component: SearchIcon,
  },
  {
    id: "star",
    name: "Star",
    category: "ui",
    tags: ["star", "rating", "favorite", "bookmark"],
    animationTypes: ["hover", "loop", "click"],
    keywords: ["rating", "review", "bookmark", "featured"],
    component: StarIcon,
  },
  {
    id: "download",
    name: "Download",
    category: "files",
    tags: ["download", "save", "export", "file"],
    animationTypes: ["hover", "loop", "click"],
    keywords: ["save", "export", "get", "fetch"],
    component: DownloadIcon,
  },
  {
    id: "settings",
    name: "Settings",
    category: "ui",
    tags: ["settings", "config", "gear", "preferences"],
    animationTypes: ["hover", "loop"],
    keywords: ["configure", "options", "preferences", "manage"],
    component: SettingsIcon,
  },
  {
    id: "mail",
    name: "Mail",
    category: "communication",
    tags: ["mail", "email", "message", "inbox"],
    animationTypes: ["hover", "loop", "mount"],
    keywords: ["email", "message", "contact", "send"],
    component: MailIcon,
  },
  {
    id: "home",
    name: "Home",
    category: "navigation",
    tags: ["home", "house", "main", "landing"],
    animationTypes: ["hover", "loop", "mount"],
    keywords: ["home", "dashboard", "main", "index"],
    component: HomeIcon,
  },
  {
    id: "trash",
    name: "Trash",
    category: "ui",
    tags: ["trash", "delete", "remove", "bin"],
    animationTypes: ["hover", "loop", "click"],
    keywords: ["delete", "remove", "clear", "discard"],
    component: TrashIcon,
  },
  {
    id: "share",
    name: "Share",
    category: "social",
    tags: ["share", "export", "send", "upload"],
    animationTypes: ["hover", "loop", "click"],
    keywords: ["share", "distribute", "post", "send"],
    component: ShareIcon,
  },
  {
    id: "play",
    name: "Play",
    category: "media",
    tags: ["play", "video", "media", "start"],
    animationTypes: ["hover", "loop", "click"],
    keywords: ["play", "start", "video", "stream"],
    component: PlayIcon,
  },
  {
    id: "check",
    name: "Check",
    category: "ui",
    tags: ["check", "done", "complete", "tick"],
    animationTypes: ["hover", "loop", "mount", "draw"],
    keywords: ["done", "complete", "success", "verify"],
    component: CheckIcon,
  },
  {
    id: "refresh",
    name: "Refresh",
    category: "ui",
    tags: ["refresh", "reload", "sync", "rotate"],
    animationTypes: ["hover", "loop", "click"],
    keywords: ["reload", "sync", "update", "reset"],
    component: RefreshIcon,
  },
]
