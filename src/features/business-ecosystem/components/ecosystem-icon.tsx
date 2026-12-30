import {
  Armchair,
  BadgeCheck,
  BedDouble,
  BellRing,
  Building2,
  CalendarCheck,
  ClipboardList,
  Handshake,
  Layers,
  MessageSquare,
  Receipt,
  ShieldCheck,
  Star,
  TrendingUp,
  UserPlus,
  Users,
  Wallet2,
  Wrench,
} from "lucide-react";
import type { EcosystemIconName } from "../types";

export function EcosystemIcon({
  name,
  className = "h-4 w-4",
}: {
  name: EcosystemIconName;
  className?: string;
}) {
  switch (name) {
    case "building":
      return <Building2 className={className} />;
    case "bedDouble":
      return <BedDouble className={className} />;
    case "armchair":
      return <Armchair className={className} />;
    case "wrench":
      return <Wrench className={className} />;
    case "trendingUp":
      return <TrendingUp className={className} />;
    case "userPlus":
      return <UserPlus className={className} />;
    case "users":
      return <Users className={className} />;
    case "shieldCheck":
      return <ShieldCheck className={className} />;
    case "calendarCheck":
      return <CalendarCheck className={className} />;
    case "wallet":
      return <Wallet2 className={className} />;
    case "messageSquare":
      return <MessageSquare className={className} />;
    case "handshake":
      return <Handshake className={className} />;
    case "badgeCheck":
      return <BadgeCheck className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "clipboardList":
      return <ClipboardList className={className} />;
    case "receipt":
      return <Receipt className={className} />;
    case "star":
      return <Star className={className} />;
    case "bellRing":
      return <BellRing className={className} />;
  }
}
