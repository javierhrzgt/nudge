import type { ReactNode } from "react";

import {
  Card,
  Stack,
  Text,
  Title,
  Badge,
  Group,
  Progress,
  Center,
  Loader,
  Button,
  Alert,
} from "@mantine/core";
import { calculatePercentage } from "../../lib/progress/calculatePercentage";
import { useTasks } from "./useTasks";
import { useUnsetGoalCompleted } from "./useUnsetGoalCompleted";

type TaskItem = NonNullable<ReturnType<typeof useTasks>["data"]>[number];
type GoalItem = TaskItem["goals"][number];

interface TasksScreenProps {
  userId: string;
  readOnly?: boolean;
  headerAction?: ReactNode;
  renderTaskActions?: (task: TaskItem) => ReactNode;
  renderGoalActions?: (goal: GoalItem) => ReactNode;
}

export default function TasksScreen({
  userId,
  readOnly = false,
  headerAction,
  renderTaskActions,
  renderGoalActions,
}: Readonly<TasksScreenProps>) {
  const { data, isPending, error } = useTasks(userId);
  const unsetGoal = useUnsetGoalCompleted(userId);

  if (isPending)
    return (
      <Center>
        <Loader />
      </Center>
    );
  if (error) return <Text>{error.message}</Text>;

  const allGoals = data.flatMap((t) => t.goals);
  const totalGlobal = allGoals.length;
  const completedGlobal = allGoals.filter((g) => g.completed_on).length;
  const percentageGlobal = calculatePercentage({
    completed: completedGlobal,
    total: totalGlobal,
  });

  return (
    <Stack>
      {headerAction}
      {unsetGoal.error && <Alert color="red">{unsetGoal.error.message}</Alert>}
      {data.length === 0 ? (
        <Text ta="center" c="dimmed">
          Aún no hay tareas
        </Text>
      ) : (
        <>
          <Card withBorder>
            <Stack>
              <Group justify={"space-between"}>
                <Title order={4}>Progreso total</Title>
                <Text>{`${completedGlobal} de ${totalGlobal} meta(s)`}</Text>
              </Group>
              <Progress value={percentageGlobal} />
            </Stack>
          </Card>
          {data.map((t) => {
            const total = t.goals.length;
            const completed = t.goals.filter((g) => g.completed_on).length;
            const percentage = calculatePercentage({ completed, total });
            return (
              <Card key={t.id} withBorder>
                <Stack>
                  <Group justify={"space-between"}>
                    <Title order={4}>{t.title}</Title>
                    <Group>
                      <Text>{`${completed} de ${total} meta(s)`}</Text>
                      {renderTaskActions?.(t)}
                    </Group>
                  </Group>
                  <Progress value={percentage} />
                  {total === 0 ? (
                    <Text>Sin metas</Text>
                  ) : (
                    <Stack gap={"xs"}>
                      {t.goals.map((g) => (
                        <Group key={g.id} justify={"space-between"}>
                          <Group>
                            {g.completed_on && <Badge>Hecha</Badge>}
                            <Title order={5}>{g.title}</Title>
                            <Text>{g.est_minutes} min</Text>
                          </Group>
                          <Group>
                            {g.completed_on && !readOnly && (
                              <Button
                                size={"xs"}
                                variant={"subtle"}
                                onClick={() => unsetGoal.mutate(g.id)}
                                loading={
                                  unsetGoal.isPending &&
                                  unsetGoal.variables === g.id
                                }
                              >
                                Desmarcar
                              </Button>
                            )}
                            {renderGoalActions?.(g)}
                          </Group>
                        </Group>
                      ))}
                    </Stack>
                  )}
                </Stack>
              </Card>
            );
          })}
        </>
      )}
    </Stack>
  );
}
