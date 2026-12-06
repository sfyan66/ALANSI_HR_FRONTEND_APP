"use client";

import {
  Building2,
  CalendarClock,
  CalendarDays,
  CalendarRange,
  ClipboardCheck,
  Clock,
  Cpu,
  CreditCard,
  Fingerprint,
  FolderKanban,
  Link2,
  PlayCircle,
  ShieldCheck,
  SlidersHorizontal,
  Terminal,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";
import type { ResourceIconName } from "@/config/resources";

type ResourceIconProps = {
  name?: ResourceIconName;
  className?: string;
};

const ICON_MAP = {
  building: Building2,
  folder: FolderKanban,
  users: Users,
  wallet: Wallet,
  "credit-card": CreditCard,
  sliders: SlidersHorizontal,
  cpu: Cpu,
  "shield-check": ShieldCheck,
  "user-check": UserCheck,
  fingerprint: Fingerprint,
  terminal: Terminal,
  "play-circle": PlayCircle,
  "calendar-clock": CalendarClock,
  clock: Clock,
  "calendar-range": CalendarRange,
  "calendar-days": CalendarDays,
  "clipboard-check": ClipboardCheck,
  link: Link2,
} as const;

export const ResourceIcon = ({
  name = "folder",
  className = "size-4 shrink-0",
}: ResourceIconProps) => {
  const Icon = ICON_MAP[name] ?? FolderKanban;
  return <Icon className={className} aria-hidden="true" />;
};
