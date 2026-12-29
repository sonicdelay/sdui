import type { SdIconName } from "./sd-icon";

export interface SdNavNavItem {
  href: string;
  label: string;
  icon: SdIconName;
}

export interface SdApplicationUser {
  username: string;
  role: string;
}

export interface SdApplicationConfig {
  brand?: string;
  navItems?: SdNavNavItem[];
  activeHref?: string;
  user?: SdApplicationUser | null;
  theme?: "light" | "dark";
}
