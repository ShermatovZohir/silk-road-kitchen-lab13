import { Pressable, ScrollView, StyleSheet, Text, View, type TextInputProps, TextInput } from 'react-native';
import type { ReactNode } from 'react';

export const colors = {
  background: '#fff8eb', ink: '#183b34', green: '#17483b',
  muted: '#53645a', border: '#ddcfb8', white: '#ffffff', gold: '#a65e24',
};
export function Page({ children }: { children: ReactNode }) {
  return <ScrollView style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">{children}</ScrollView>;
}
export function Heading({ children }: { children: ReactNode }) {
  return <Text accessibilityRole="header" style={styles.heading}>{children}</Text>;
}
export function Copy({ children }: { children: ReactNode }) {
  return <Text style={styles.copy}>{children}</Text>;
}
export function Action({ title, onPress, secondary = false, disabled = false }: {
  title: string; onPress: () => void; secondary?: boolean; disabled?: boolean;
}) {
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress}
      style={({ pressed }) => [styles.action, secondary && styles.secondary, (pressed || disabled) && { opacity: 0.65 }]}>
      <Text style={[styles.actionText, secondary && { color: colors.green }]}>{title}</Text>
    </Pressable>
  );
}
export function Card({ children }: { children: ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}
export function Field(props: TextInputProps & { label: string }) {
  const { label, ...input } = props;
  return <View style={{ gap: 6 }}><Text style={styles.copy}>{label}</Text><TextInput accessibilityLabel={label} placeholderTextColor="#68776e" style={styles.input} {...input} /></View>;
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, gap: 14, paddingBottom: 36, width: '100%', maxWidth: 760, alignSelf: 'center' },
  heading: { fontSize: 30, fontWeight: '700', color: colors.ink },
  copy: { fontSize: 18, color: colors.ink, lineHeight: 26 },
  action: { minHeight: 56, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, backgroundColor: colors.green, justifyContent: 'center', alignItems: 'center' },
  secondary: { backgroundColor: colors.background, borderWidth: 2, borderColor: colors.green },
  actionText: { color: 'white', fontSize: 18, fontWeight: '700', textAlign: 'center' },
  card: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: 16, padding: 16, gap: 10 },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 14, minHeight: 56, fontSize: 18, color: colors.ink, backgroundColor: 'white' },
});
