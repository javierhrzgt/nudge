// src/theme.ts
import {
  createTheme,
  TextInput,
  PasswordInput,
  NumberInput,
  Button,
} from "@mantine/core";
import { DatePickerInput, TimeInput } from "@mantine/dates";

export const theme = createTheme({
  defaultRadius: "md",
  components: {
    TextInput: TextInput.extend({
      defaultProps: { size: "md", labelProps: { mb: "xs" } },
    }),
    PasswordInput: PasswordInput.extend({
      defaultProps: { size: "md", labelProps: { mb: "xs" } },
    }),
    NumberInput: NumberInput.extend({
      defaultProps: { size: "md", labelProps: { mb: "xs" } },
    }),
    Button: Button.extend({ defaultProps: { size: "md" } }),
    DatePickerInput: DatePickerInput.extend({
      defaultProps: { size: "md", labelProps: { mb: "xs" } },
    }),
    TimeInput: TimeInput.extend({
      defaultProps: { size: "md", labelProps: { mb: "xs" } },
    }),
  },
});
