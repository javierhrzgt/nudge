import {
  IconCalendar,
  IconChartBar,
  IconChecklist,
  IconHome,
  IconSettings,
  IconUsers,
  type Icon,
} from "@tabler/icons-react";
export interface NavItemsParams {
  to: string;
  label: string;
  icon: Icon;
}

export const studentNavItems: NavItemsParams[] = [
  { to: "/today", label: "Hoy", icon: IconHome },
  { to: "/tasks", label: "Tareas", icon: IconChecklist },
  { to: "/calendar", label: "Calendario", icon: IconCalendar },
  { to: "/stats", label: "Estadísticas", icon: IconChartBar },
  { to: "/settings", label: "Ajustes", icon: IconSettings },
];

export const teacherNavItems: NavItemsParams[] = [
  { to: "/students", label: "Estudiantes", icon: IconUsers },
];
