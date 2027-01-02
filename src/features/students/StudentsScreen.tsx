import { Alert, Center, Loader, Paper, Stack, Text } from "@mantine/core";
import { useStudents } from "./useStudents";
import { Link } from "react-router";
import InvitationsPanel from "./InvitationsPanel";

interface StudentsScreenProps {
  userId: string;
}

function StudentList({ userId }: Readonly<{ userId: string }>) {
  const studentsQuery = useStudents(userId);

  if (studentsQuery.isPending)
    return (
      <Center>
        <Loader />
      </Center>
    );

  if (studentsQuery.isError)
    return (
      <Center>
        <Alert color="red">No se pudieron cargar los estudiantes</Alert>
      </Center>
    );

  if (studentsQuery.data.length === 0)
    return <Text ta="center">Aún no tienes estudiantes vinculados</Text>;

  return (
    <Stack>
      {studentsQuery.data.map((student) => (
        <Paper
          withBorder
          p="md"
          radius="md"
          c="var(--mantine-color-text)"
          key={student.studentId}
          component={Link}
          to={`/students/${student.studentId}`}
        >
          <Text>{student.displayName}</Text>
        </Paper>
      ))}
    </Stack>
  );
}

export default function StudentsScreen({
  userId,
}: Readonly<StudentsScreenProps>) {
  return (
    <Stack>
      <InvitationsPanel teacherId={userId} />
      <StudentList userId={userId} />
    </Stack>
  );
}
