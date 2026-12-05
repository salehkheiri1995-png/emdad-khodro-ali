import {
  BatteryCharging,
  CarFront,
  CircleDot,
  Clock3,
  Fuel,
  KeyRound,
  MapPin,
  PhoneCall,
  Route,
  Search,
  ShieldCheck,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/types";

const icons: Record<IconName, LucideIcon> = {
  truck: Truck,
  wrench: Wrench,
  battery: BatteryCharging,
  tire: CircleDot,
  route: Route,
  tow: CarFront,
  shield: ShieldCheck,
  clock: Clock3,
  phone: PhoneCall,
  map: MapPin,
  fuel: Fuel,
  key: KeyRound,
  search: Search,
};

export default function IconBadge({
  name,
  className = "",
  size = 24,
}: {
  name: IconName;
  className?: string;
  size?: number;
}) {
  const Icon = icons[name] ?? Truck;
  return <Icon size={size} strokeWidth={1.8} className={className} aria-hidden="true" />;
}
