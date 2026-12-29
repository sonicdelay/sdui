import { type MouseEvent, type ReactNode } from "react";
import type {
  SdApplicationConfig,
  SdNavNavItem
} from "../../models/sd-application";
import type { SdComponentProps } from "../../models/sd-component-props";
import { SdIcon } from "../sd-icon";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

interface SdApplicationProps extends SdComponentProps<
  ReactNode,
  SdApplicationConfig
> {
}

const SdApplication = (props: SdApplicationProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings: SdApplicationConfig = { ...config };
  const brand = settings.brand ?? "sdUI";
  const navItems: SdNavNavItem[] | undefined = settings.navItems;
  const activeHref = settings.activeHref;
  const user = settings.user;
  const theme = settings.theme;

  useSdEventIn(eventIn, onChange);

  const handleThemeClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (typeof rest.onClick === "function") rest.onClick(event);
    onChange?.({ type: "toggle-theme" });
  };

  const handleLogoutClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (typeof rest.onClick === "function") rest.onClick(event);
    onChange?.({ type: "logout" });
  };

  const handleNavigate = (href: string) => {
    onChange?.({ type: "navigate", payload: { href } });
  };

  return (
    <div {...rest} className={sdClass("sd-application", className)}>
      <header className="sd-application__header">
        <span className="sd-application__brand">{brand}</span>
        <div className="sd-application__toolbar">
          <button
            type="button"
            aria-label="Toggle theme"
            title="Toggle theme"
            className="sd-application__icon-button"
            onClick={handleThemeClick}
          >
            <SdIcon
              value={theme === "dark" ? "moon" : "sun"}
              config={{ size: 16 }}
            />
          </button>
          {user && (
            <span className="sd-application__user">
              {user.username} ({user.role})
            </span>
          )}
          {user && (
            <button
              type="button"
              aria-label="Logout"
              title="Logout"
              className="sd-application__icon-button"
              onClick={handleLogoutClick}
            >
              <SdIcon value="logout" config={{ size: 16 }} />
            </button>
          )}
        </div>
      </header>
      <div className="sd-application__body">
        {navItems && (
          <nav className="sd-application__nav" aria-label="Main">
            {navItems.map((item) => {
              const active =
                activeHref !== undefined &&
                (item.href === "/admin"
                  ? activeHref === item.href
                  : activeHref.startsWith(item.href));
              return (
                <button
                  key={item.href}
                  type="button"
                  className={sdClass(
                    "sd-application__nav-item",
                    active && "sd-application__nav-item--active"
                  )}
                  onClick={() => handleNavigate(item.href)}
                >
                  <SdIcon value={item.icon} config={{ size: 16 }} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
        <main className="sd-application__main">
          {value}
          {children}
        </main>
      </div>
    </div>
  );
};

export default SdApplication;
