import { Alert, Button, Group, Modal, Stack, Text } from "@mantine/core";
import { useArchiveGoal } from "./useArchiveGoal";

interface ArchiveGoalModalProps {
  opened: boolean;
  onClose: () => void;
  studentId: string;
  goal: { id: string; title: string; completed: boolean };
}

export default function ArchiveGoalModal({
  opened,
  onClose,
  studentId,
  goal,
}: Readonly<ArchiveGoalModalProps>) {
  const archive = useArchiveGoal(studentId);

  return (
    <Modal opened={opened} onClose={onClose} title="Archivar meta">
      <Stack>
        <Text>
          Archivar "{goal.title}"? Dejará de verse en el plan del estudiante.
        </Text>
        {goal.completed && (
          <Text>
            Está completada: se conserva en el historial, pero deja de contar en
            el progreso.
          </Text>
        )}
        {archive.error && <Alert color="red">{archive.error.message}</Alert>}
        <Group justify="flex-end">
          <Button variant="default" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            color="red"
            loading={archive.isPending}
            onClick={() =>
              archive.mutate({ id: goal.id }, { onSuccess: onClose })
            }
          >
            Archivar
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
