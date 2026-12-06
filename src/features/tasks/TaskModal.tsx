import { useState } from "react";
import { useCreateTask } from "./useCreateTask";
import { useUpdateTask } from "./useUpdateTask";
import { validateTask } from "../../lib/plan/validateTask";
import { Alert, Modal, Stack, TextInput, Text, Button } from "@mantine/core";
import { nextPosition } from "../../lib/plan/nextPosition";

interface TaskModalProps {
  opened: boolean;
  onClosed: () => void;
  studentId: string;
  positions: number[];
  task?: { id: string; title: string };
}

export default function TaskModal({
  opened,
  onClosed,
  studentId,
  positions,
  task,
}: Readonly<TaskModalProps>) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [errors, setErrors] = useState<string[]>([]);
  const create = useCreateTask(studentId);
  const update = useUpdateTask(studentId);
  const mutation = task ? update : create;

  function handleSave() {
    const taskErrors = validateTask(title);
    setErrors(taskErrors);
    if (taskErrors.length > 0) return;
    if (task) {
      update.mutate({ id: task.id, title }, { onSuccess: onClosed });
    } else {
      create.mutate(
        { title, position: nextPosition(positions) },
        { onSuccess: onClosed },
      );
    }
  }

  return (
    <Modal
      opened={opened}
      onClose={onClosed}
      title={task ? "Editar tarea" : "Nueva tarea"}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSave();
        }}
      >
        <Stack>
          <TextInput
            label="Título"
            value={title}
            onChange={(e) => setTitle(e.currentTarget.value)}
          />
          {errors.length > 0 && (
            <Alert color="red">
              {errors.map((error) => (
                <Text key={error}>{error}</Text>
              ))}
            </Alert>
          )}
          {mutation.error && (
            <Alert color="red">{mutation.error.message}</Alert>
          )}
          <Button type="submit" loading={mutation.isPending}>
            Guardar
          </Button>
        </Stack>
      </form>
    </Modal>
  );
}
