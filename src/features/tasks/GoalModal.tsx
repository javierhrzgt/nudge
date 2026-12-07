import { useState } from "react";
import { toEstMinutes } from "../../lib/plan/toEstMinutes";
import { validateGoal } from "../../lib/plan/validateGoal";
import { useCreateGoal } from "./useCreateGoal";
import { useUpdateGoal } from "./useUpdateGoal";
import { nextPosition } from "../../lib/plan/nextPosition";
import {
  Alert,
  Button,
  Modal,
  NumberInput,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { MAX_GOAL_MINUTES, MAX_TITLE_LENGTH } from "../../lib/limits";

interface GoalModalBase {
  opened: boolean;
  onClose: () => void;
  studentId: string;
}

interface CreateGoalProps {
  taskId: string;
  positions: number[];
  goal?: undefined;
}

interface EditGoalProps {
  goal: { id: string; title: string; estMinutes: number; completed: boolean };
  taskId?: undefined;
  positions?: undefined;
}

type GoalModalProps = GoalModalBase & (CreateGoalProps | EditGoalProps);

export default function GoalModal({
  opened,
  onClose,
  studentId,
  taskId,
  positions,
  goal,
}: Readonly<GoalModalProps>) {
  const [title, setTitle] = useState<string>(goal?.title ?? "");
  const [minutes, setMinutes] = useState<number | string>(
    goal?.estMinutes ?? "",
  );
  const [errors, setErrors] = useState<string[]>([]);

  const create = useCreateGoal(studentId);
  const update = useUpdateGoal(studentId);
  const mutation = goal ? update : create;

  function handleSave() {
    const est = toEstMinutes(minutes);
    const goalErrors = validateGoal(title, est);
    setErrors(goalErrors);

    if (goalErrors.length > 0 || est === null) return;

    if (goal) {
      update.mutate(
        {
          id: goal.id,
          title,
          estMinutes: goal.completed ? undefined : est,
        },
        { onSuccess: onClose },
      );
    } else {
      create.mutate(
        { taskId, title, estMinutes: est, position: nextPosition(positions) },
        { onSuccess: onClose },
      );
    }
  }

  const titleLength = title.trim().length;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={goal ? "Editar meta" : "Nueva meta"}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSave();
        }}
      >
        <Stack>
          <TextInput
            inputWrapperOrder={["label", "input", "description", "error"]}
            label="Título"
            value={title}
            onChange={(e) => setTitle(e.currentTarget.value)}
            description={
              <Text
                span
                size="xs"
                c={titleLength <= MAX_TITLE_LENGTH ? "dimmed" : "red"}
              >
                {titleLength}/{MAX_TITLE_LENGTH}
              </Text>
            }
          />
          <NumberInput
            inputWrapperOrder={["label", "input", "description", "error"]}
            label="Minutos"
            value={minutes}
            onChange={setMinutes}
            min={1}
            max={MAX_GOAL_MINUTES}
            allowDecimal={false}
            allowNegative={false}
            disabled={goal?.completed}
            description={
              goal?.completed &&
              "No se puede cambiar: la meta ya está completada"
            }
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
