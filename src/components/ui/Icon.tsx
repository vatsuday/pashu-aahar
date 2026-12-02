import {
  Factory,
  FlaskConical,
  Headset,
  House,
  MapPin,
  Package,
  Scale,
  ShieldCheck,
  Store,
  Truck,
  Users,
  Warehouse,
  Wheat,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import type { IconKey } from "@/types";

/** Maps serialisable icon keys from data files to Lucide components. */
const icons: Record<IconKey, LucideIcon> = {
  "map-pin": MapPin,
  home: House,
  truck: Truck,
  store: Store,
  "shield-check": ShieldCheck,
  scale: Scale,
  users: Users,
  headset: Headset,
  wheat: Wheat,
  factory: Factory,
  flask: FlaskConical,
  package: Package,
  warehouse: Warehouse,
};

export function Icon({ name, ...props }: { name: IconKey } & LucideProps) {
  const Component = icons[name];
  return <Component aria-hidden="true" {...props} />;
}
