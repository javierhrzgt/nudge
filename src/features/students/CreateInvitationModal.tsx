import { useState } from "react";
import { useCreateInvitation } from "./useCreateInvitation";
import {
  Alert,
  Button,
  CopyButton,
  Group,
  Modal,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { invitationLink } from "../../lib/invitations/invitationLink";

interface CreateInvitationModalProps {
  teacherId: string;
  opened: boolean;
  onClose: () => void;
}

export default function CreateInvitationModal({
  teacherId,
  opened,
  onClose,
}: Readonly<CreateInvitationModalProps>) {
  const createInvitation = useCreateInvitation(teacherId);
  const [label, setLabel] = useState("");

  function handleClose() {
    onClose();
    createInvitation.reset();
    setLabel("");
  }

  function handleSubmit() {
    const trimmed = label.trim();
    if (trimmed.length === 0) return;

    createInvitation.mutate(trimmed);
  }

  return (
    <Modal opened={opened} onClose={handleClose} title="Invitar estudiante">
      {createInvitation.data ? (
        <Stack>
          <Text size="sm">
            Comparte este enlace con la persona invitada. Sirve una sola vez y
            vence en 7 días.
          </Text>
          <Text size="sm">
            {invitationLink(window.location.origin, createInvitation.data)}
          </Text>
          <Group justify="flex-end">
            <CopyButton
              value={invitationLink(
                window.location.origin,
                createInvitation.data,
              )}
            >
              {({ copied, copy }) => (
                <Button onClick={copy}>
                  {copied ? "Copiado" : "Copiar enlace"}
                </Button>
              )}
            </CopyButton>
            <Button variant="light" onClick={handleClose}>
              Listo
            </Button>
          </Group>
        </Stack>
      ) : (
        <Stack>
          <TextInput
            label="¿A quién invitas?"
            value={label}
            onChange={(e) => setLabel(e.currentTarget.value)}
            maxLength={100}
            data-autofocus
          />
          {createInvitation.isError && (
            <Alert color="red">
              {createInvitation.error.message.includes("maximo 20")
                ? "Tienes demasiadas invitaciones pendientes. Cancela alguna."
                : "No se pudo crear la invitación"}
            </Alert>
          )}
          <Group justify="flex-end">
            <Button variant="default" onClick={handleClose}>
              Cancelar
            </Button>
            <Button onClick={handleSubmit} loading={createInvitation.isPending}>
              Crear
            </Button>
          </Group>
        </Stack>
      )}
    </Modal>
  );
}
