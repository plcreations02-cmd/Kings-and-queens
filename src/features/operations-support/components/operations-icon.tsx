import {
  Armchair,
  Building2,
  CalendarClock,
  Carrot,
  ClipboardCheck,
  Droplets,
  Hammer,
  Handshake,
  Milk,
  PackageCheck,
  ShoppingBasket,
  Sparkles,
  Truck,
  Wallet2,
  Wrench,
  Zap,
} from "lucide-react";
import type { OperationsIconName } from "../types";

export function OperationsIcon({
  name,
  className = "h-4 w-4",
}: {
  name: OperationsIconName;
  className?: string;
}) {
  switch (name) {
    case "wrench":
      return <Wrench className={className} />;
    case "zap":
      return <Zap className={className} />;
    case "droplets":
      return <Droplets className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    case "clipboardCheck":
      return <ClipboardCheck className={className} />;
    case "handshake":
      return <Handshake className={className} />;
    case "shoppingBasket":
      return <ShoppingBasket className={className} />;
    case "milk":
      return <Milk className={className} />;
    case "carrot":
      return <Carrot className={className} />;
    case "packageCheck":
      return <PackageCheck className={className} />;
    case "truck":
      return <Truck className={className} />;
    case "calendarClock":
      return <CalendarClock className={className} />;
    case "building":
      return <Building2 className={className} />;
    case "hammer":
      return <Hammer className={className} />;
    case "armchair":
      return <Armchair className={className} />;
    case "wallet":
      return <Wallet2 className={className} />;
  }
}
