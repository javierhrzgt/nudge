import { Button, AppShell, Group, Container, Stack } from "@mantine/core";
import { supabase } from "../../lib/supabase";
import { Outlet } from "react-router";
import { useMediaQuery } from "@mantine/hooks";
import MainNav from "./MainNav";
import Profile from "../profile/Profile";
import type { NavItemsParams } from "./navItems";

interface AppLayoutProps {
  userId: string;
  items: NavItemsParams[];
}

export default function AppLayout({ userId, items }: Readonly<AppLayoutProps>) {
  const isMobile = useMediaQuery("(max-width:47.99em)", true, {
    getInitialValueInEffect: false,
  });
  return (
    <AppShell
      header={{ height: 60 }}
      padding="md"
      footer={{ height: 60, collapsed: !isMobile }}
    >
      <AppShell.Header>
        <Group justify="space-between" h="100%" px="md" wrap="nowrap">
          <Profile userId={userId} />
          <Group visibleFrom="sm" wrap="nowrap" gap="xs">
            <MainNav items={items} placement="header" />
          </Group>
          <Button
            size="xs"
            flex={"none"}
            onClick={() => {
              void supabase.auth.signOut();
            }}
          >
            Cerrar sesión
          </Button>
        </Group>
      </AppShell.Header>
      <AppShell.Main>
        <Container size="xs">
          <Stack>
            <Outlet />
          </Stack>
        </Container>
      </AppShell.Main>
      <AppShell.Footer>
        <Group grow h={"100%"} px="xs" gap="xs" wrap="nowrap">
          <MainNav items={items} placement="footer" />
        </Group>
      </AppShell.Footer>
    </AppShell>
  );
}
