
import type { ComponentRef, Ref } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

import { useTheme } from "../hooks/useTheme";

type TextInputRef = ComponentRef<typeof TextInput>;

type FormFieldProps = TextInputProps & {
  label: string;
  error?: string;
  inputRef?: Ref<TextInputRef>;
};

export default function FormField({
  label,
  error,
  style,
  inputRef,
  ...inputProps
}: FormFieldProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.text }]}>
        {label}
      </Text>

      <TextInput
        ref={inputRef}
        {...inputProps}
        placeholderTextColor={colors.muted}
        style={[
          styles.input,
          {
            color: colors.text,
            backgroundColor: colors.card,
            borderColor: error ? colors.danger : colors.muted,
          },
          style,
        ]}
      />

      {error ? (
        <Text style={[styles.error, { color: colors.danger }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: 12,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 7,
  },

  input: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },

  error: {
    fontSize: 13,
    marginTop: 5,
  },
});

