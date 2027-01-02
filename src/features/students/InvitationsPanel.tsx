import {
  Alert,
  Button,
  CopyButton,
  Group,
  Loader,
  Modal,
  Paper,
  Stack,
  Text,
} from "@mantine/core";
import { useInvitations } from "./useInvitations";
import { isInvitationActive } from "../../lib/invitations/isInvitationActive";
import { formatShortDay } from "../../lib/agenda/formatShortDay";
import { invitationLink } from "../../lib/invitations/invitationLink";
import { useDisclosure } from "@mantine/hooks";
import CreateInvitationModal from "./CreateInvitationModal";
import { useState } from "react";
import { useCancelInvitation } from "./useCancelInvitation";

interface InvitationsPanelProps {
  teacherId: string;
}

export default function InvitationsPanel({
  teacherId,
}: Readonly<InvitationsPanelProps>) {
  const invitationsQuery = useInvitations(teacherId);
  const [opened, { open, close }] = useDisclosure(false);
  const [toCancel, setToCancel] = useState<{
    id: string;
    label: string;
  } | null>(null);
  const cancelInvitation = useCancelInvitation(teacherId);

  if (invitationsQuery.isPending) return <Loader size="sm" />;

  if (invitationsQuery.isError)
    return <Alert color="red">No se pudieron cargar las invitaciones</Alert>;

  const active = invitationsQuery.data.filter((i) =>
    isInvitationActive(i, new Date()),
  );

  function handleClose() {
    cancelInvitation.reset();
    setToCancel(null);
  }

  function handleCancelInvitation() {
    if (toCancel === null) return;

    cancelInvitation.mutate(toCancel.id, {
      onSuccess: () => setToCancel(null),
    });
  }

  return (
    <Stack gap="xs">
      <Group justify="space-between">
        <Text fw={700}>Invitaciones</Text>
        <Button size="xs" onClick={open}>
          Invitar estudiante
        </Button>
      </Group>
      {active.length === 0 && (
        <Text size="sm" c="dimmed">
          No tienes invitaciones pendientes
        </Text>
      )}
      {active.map((inv) => (
        <Paper withBorder p="sm" radius="md" key={inv.id}>
          <Group justify="space-between" wrap="nowrap">
            <div>
              <Text>{inv.label}</Text>
              <Text size="xs" c="dimmed">
                Vence el {formatShortDay(inv.expires_at)}
              </Text>
            </div>
            <Group gap="xs" wrap="nowrap">
              <CopyButton
                value={invitationLink(window.location.origin, inv.id)}
              >
                {({ copied, copy }) => (
                  <Button size="xs" variant="light" onClick={copy}>
                    {copied ? "Copiado" : "Copiar enlace"}
                  </Button>
                )}
              </CopyButton>
              <Button
                size="xs"
                variant="subtle"
                color="red"
                onClick={() => setToCancel({ id: inv.id, label: inv.label })}
              >
                Cancelar
              </Button>
            </Group>
          </Group>
        </Paper>
      ))}
      <CreateInvitationModal
        teacherId={teacherId}
        opened={opened}
        onClose={close}
      />
      <Modal
        opened={toCancel !== null}
        onClose={handleClose}
        title="Cancelar invitación"
      >
        <Stack>
          {cancelInvitation.isError && (
            <Alert color="red">No se pudo cancelar la invitación</Alert>
          )}
          <Text size="sm">
            ¿Cancelar la invitación de {toCancel?.label}? El enlace dejará de
            funcionar.
          </Text>
          <Group justify="flex-end">
            <Button variant="default" onClick={handleClose}>
              Volver
            </Button>
            <Button
              color="red"
              loading={cancelInvitation.isPending}
              onClick={handleCancelInvitation}
            >
              Cancelar invitación
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Stack>
  );
}
