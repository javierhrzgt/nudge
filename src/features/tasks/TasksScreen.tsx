import type { ReactNode } from "react";

import {
  Card,
  Stack,
  Text,
  Title,
  ThemeIcon,
  Group,
  Progress,
  Center,
  Loader,
  Button,
  Alert,
  CheckIcon,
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
  renderGoalActions?: (goal: GoalItem, task: TaskItem) => ReactNode;
  renderTaskFooter?: (task: TaskItem) => ReactNode;
}

export default function TasksScreen({
  userId,
  readOnly = false,
  headerAction,
  renderTaskActions,
  renderGoalActions,
  renderTaskFooter,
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
                  <Group justify={"space-between"} wrap="nowrap">
                    <Title order={4} title={t.title} lineClamp={1} miw={0}>
                      {t.title}
                    </Title>
                    <Group wrap="nowrap" flex="none">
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
                        <Group
                          key={g.id}
                          justify={"space-between"}
                          wrap="nowrap"
                        >
                          <Group wrap="nowrap" miw={0}>
                            {g.completed_on && (
                              <ThemeIcon
                                color="blue.6"
                                size={16}
                                radius="xl"
                                title="Hecha"
                                aria-label="Hecha"
                                flex="none"
                              >
                                <CheckIcon size={8} />
                              </ThemeIcon>
                            )}
                            <Title
                              order={5}
                              title={g.title}
                              lineClamp={2}
                              miw={0}
                            >
                              {g.title}
                            </Title>
                            <Text flex="none">{g.est_minutes} min</Text>
                          </Group>
                          <Group wrap="nowrap" flex="none">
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
                            {renderGoalActions?.(g, t)}
                          </Group>
                        </Group>
                      ))}
                    </Stack>
                  )}
                  {renderTaskFooter?.(t)}
                </Stack>
              </Card>
            );
          })}
        </>
      )}
    </Stack>
  );
}
