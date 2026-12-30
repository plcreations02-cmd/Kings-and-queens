import {
  Award,
  BadgeCheck,
  BookOpen,
  Building2,
  Calculator,
  Calendar,
  CheckCircle2,
  Coffee,
  Compass,
  CreditCard,
  Dumbbell,
  HeartHandshake,
  Layers,
  Megaphone,
  MessageSquare,
  Network,
  Newspaper,
  PartyPopper,
  Scale,
  ShieldCheck,
  Sparkles,
  Tv,
  Users,
} from "lucide-react";
import type { CommunityIconName } from "../types";

export function CommunityIcon({
  name,
  className = "h-4 w-4",
}: {
  name: CommunityIconName;
  className?: string;
}) {
  switch (name) {
    case "users":
      return <Users className={className} />;
    case "badgeCheck":
      return <BadgeCheck className={className} />;
    case "calendar":
      return <Calendar className={className} />;
    case "bookOpen":
      return <BookOpen className={className} />;
    case "award":
      return <Award className={className} />;
    case "megaphone":
      return <Megaphone className={className} />;
    case "network":
      return <Network className={className} />;
    case "scale":
      return <Scale className={className} />;
    case "calculator":
      return <Calculator className={className} />;
    case "messageSquare":
      return <MessageSquare className={className} />;
    case "compass":
      return <Compass className={className} />;
    case "shieldCheck":
      return <ShieldCheck className={className} />;
    case "heartHandshake":
      return <HeartHandshake className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "tv":
      return <Tv className={className} />;
    case "newspaper":
      return <Newspaper className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    case "coffee":
      return <Coffee className={className} />;
    case "dumbbell":
      return <Dumbbell className={className} />;
    case "partyPopper":
      return <PartyPopper className={className} />;
    case "building":
      return <Building2 className={className} />;
    case "creditCard":
      return <CreditCard className={className} />;
    case "checkCircle":
      return <CheckCircle2 className={className} />;
  }
}
