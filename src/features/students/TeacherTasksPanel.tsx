import { useState } from "react";
import { useTasks } from "../tasks/useTasks";
import { Button, ActionIcon, Menu } from "@mantine/core";
import TasksScreen from "../tasks/TasksScreen";
import TaskModal from "../tasks/TaskModal";
import ArchiveTaskModal from "../tasks/ArchiveTaskModal";
import GoalModal from "../tasks/GoalModal";
import ArchiveGoalModal from "../tasks/ArchiveGoalModal";

interface TeacherTasksPanelProps {
  studentId: string;
}

type ModalState =
  | { kind: "createTask" }
  | { kind: "editTask"; task: { id: string; title: string } }
  | { kind: "archiveTask"; task: { id: string; title: string } }
  | { kind: "createGoal"; taskId: string; positions: number[] }
  | {
      kind: "editGoal";
      goal: {
        id: string;
        title: string;
        estMinutes: number;
        completed: boolean;
      };
    }
  | {
      kind: "archiveGoal";
      goal: { id: string; title: string; completed: boolean };
    }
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
          <Button onClick={() => setModal({ kind: "createTask" })}>
            Nueva tarea
          </Button>
        }
        renderTaskActions={(task) => (
          <Menu position="bottom-end">
            <Menu.Target>
              <ActionIcon variant="subtle" aria-label="Acciones de la tarea">
                ⋮
              </ActionIcon>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item
                onClick={() =>
                  setModal({
                    kind: "editTask",
                    task: { id: task.id, title: task.title },
                  })
                }
              >
                Editar
              </Menu.Item>
              <Menu.Item
                color="red"
                onClick={() =>
                  setModal({
                    kind: "archiveTask",
                    task: { id: task.id, title: task.title },
                  })
                }
              >
                Archivar
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        )}
        renderGoalActions={(goal) => (
          <Menu position="bottom-end">
            <Menu.Target>
              <ActionIcon variant="subtle" aria-label="Acciones de la meta">
                ⋮
              </ActionIcon>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item
                onClick={() =>
                  setModal({
                    kind: "editGoal",
                    goal: {
                      id: goal.id,
                      title: goal.title,
                      estMinutes: goal.est_minutes,
                      completed: goal.completed_on !== null,
                    },
                  })
                }
              >
                Editar
              </Menu.Item>
              <Menu.Item
                color="red"
                onClick={() =>
                  setModal({
                    kind: "archiveGoal",
                    goal: {
                      id: goal.id,
                      title: goal.title,
                      completed: goal.completed_on !== null,
                    },
                  })
                }
              >
                Archivar
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        )}
        renderTaskFooter={(task) => (
          <Button
            variant="light"
            size="xs"
            onClick={() =>
              setModal({
                kind: "createGoal",
                taskId: task.id,
                positions: task.goals.map((g) => g.position),
              })
            }
            leftSection="+"
          >
            Nueva meta
          </Button>
        )}
      />
      {modal?.kind === "createTask" && (
        <TaskModal
          opened
          onClose={() => setModal(null)}
          studentId={studentId}
          positions={positions}
        />
      )}
      {modal?.kind === "editTask" && (
        <TaskModal
          opened
          onClose={() => setModal(null)}
          studentId={studentId}
          positions={positions}
          task={modal.task}
        />
      )}
      {modal?.kind === "archiveTask" && (
        <ArchiveTaskModal
          opened
          onClose={() => setModal(null)}
          studentId={studentId}
          task={modal.task}
        />
      )}
      {modal?.kind === "createGoal" && (
        <GoalModal
          opened
          onClose={() => setModal(null)}
          studentId={studentId}
          taskId={modal.taskId}
          positions={modal.positions}
        />
      )}
      {modal?.kind === "editGoal" && (
        <GoalModal
          opened
          onClose={() => setModal(null)}
          studentId={studentId}
          goal={modal.goal}
        />
      )}
      {modal?.kind === "archiveGoal" && (
        <ArchiveGoalModal
          opened
          onClose={() => setModal(null)}
          studentId={studentId}
          goal={modal.goal}
        />
      )}
    </>
  );
}
