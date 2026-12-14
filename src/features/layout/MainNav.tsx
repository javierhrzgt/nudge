import type { NavItemsParams } from "./navItems";
import { NavLink } from "@mantine/core";
import { NavLink as RouterNavLink, useLocation } from "react-router";

type Placement = "header" | "footer";

interface MainNavProps {
  items: NavItemsParams[];
  placement?: Placement;
}

export default function MainNav({ items, placement }: Readonly<MainNavProps>) {
  const isFooter = placement === "footer";
  const { pathname } = useLocation();
  return items.map((item) => {
    const isActive = pathname.startsWith(item.to);
    return (
      <NavLink
        active={isActive}
        leftSection={
          isFooter ? (
            <item.icon size={22} stroke={isActive ? 2.5 : 1.5} />
          ) : undefined
        }
        styles={(_theme, props) => {
          if (!isFooter) return {};
          return {
            root: {
              flexDirection: "column",
              borderTop: props.active
                ? "2px solid var(--mantine-color-blue-filled)"
                : "2px solid transparent",
            },
            section: { marginInlineEnd: 0, marginBottom: "2px" },
            label: {
              fontSize: "var(--mantine-font-size-xs)",
              fontWeight: props.active ? 700 : 400,
            },
            body: { textAlign: "center" },
          };
        }}
        flex={isFooter ? 1 : undefined}
        w="auto"
        py={isFooter ? 4 : 6}
        px={isFooter ? 4 : "md"}
        variant={isFooter ? "subtle" : "light"}
        style={
          isFooter
            ? { borderRadius: 0 }
            : { borderRadius: "var(--mantine-radius-lg)" }
        }
        key={item.label}
        label={item.label}
        renderRoot={({ className, ...others }) => (
          <RouterNavLink to={item.to} className={className} {...others} />
        )}
      />
    );
  });
}
