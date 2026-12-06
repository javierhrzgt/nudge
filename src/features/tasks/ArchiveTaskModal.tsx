import { Alert, Button, Group, Modal, Stack, Text } from "@mantine/core";
import { useArchiveTask } from "./useArchiveTask";

interface ArchiveTaskModalProps {
  opened: boolean;
  onClose: () => void;
  studentId: string;
  task: { id: string; title: string };
}

export default function ArchiveTaskModal({
  opened,
  onClose,
  studentId,
  task,
}: Readonly<ArchiveTaskModalProps>) {
  const archive = useArchiveTask(studentId);

  return (
    <Modal opened={opened} onClose={onClose} title="Archivar tarea">
      <Stack>
        <Text>
          Archivar "{task.title}"? Dejará de verse en el plan del estudiante,
          junto con sus metas.
        </Text>
        {archive.error && <Alert color="red">{archive.error.message}</Alert>}
        <Group justify="flex-end">
          <Button variant="default" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            color="red"
            loading={archive.isPending}
            onClick={() =>
              archive.mutate({ id: task.id }, { onSuccess: onClose })
            }
          >
            Archivar
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
