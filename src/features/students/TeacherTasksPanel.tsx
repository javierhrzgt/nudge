import { useState } from "react";
import { useTasks } from "../tasks/useTasks";
import TasksScreen from "../tasks/TasksScreen";
import { Button, Group } from "@mantine/core";
import TaskModal from "../tasks/TaskModal";
import ArchiveTaskModal from "../tasks/ArchiveTaskModal";

interface TeacherTasksPanelProps {
  studentId: string;
}

type ModalState =
  | { kind: "create" }
  | { kind: "edit"; task: { id: string; title: string } }
  | { kind: "archive"; task: { id: string; title: string } }
  | null;

export default function TeacherTasksPanel({
  studentId,
}: Readonly<TeacherTasksPanelProps>) {
  const [modal, setModal] = useState<ModalState>(null);
  const tasks = useTasks(studentId);
  const positions = tasks.data?.map((t) => t.position) ?? [];

  return (
    <>
      <TasksScreen
        userId={studentId}
        readOnly={true}
        headerAction={
          <Button onClick={() => setModal({ kind: "create" })}>
            Nueva tarea
          </Button>
        }
        renderTaskActions={(task) => (
          <Group gap="xs">
            <Button
              size="xs"
              variant="light"
              onClick={() =>
                setModal({
                  kind: "edit",
                  task: { id: task.id, title: task.title },
                })
              }
            >
              Editar
            </Button>
            <Button
              size="xs"
              variant="light"
              color="red"
              onClick={() =>
                setModal({
                  kind: "archive",
                  task: { id: task.id, title: task.title },
                })
              }
            >
              Archivar
            </Button>
          </Group>
        )}
      />
      {modal?.kind === "create" && (
        <TaskModal
          opened
          onClosed={() => setModal(null)}
          studentId={studentId}
          positions={positions}
        />
      )}
      {modal?.kind === "edit" && (
        <TaskModal
          opened
          onClosed={() => setModal(null)}
          studentId={studentId}
          positions={positions}
          task={modal.task}
        />
      )}
      {modal?.kind === "archive" && (
        <ArchiveTaskModal
          opened
          onClosed={() => setModal(null)}
          studentId={studentId}
          task={modal.task}
        />
      )}
    </>
  );
}
