import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, Copy } from './ui';

export function Choices({ label, values, selected, onSelect, horizontal = false }: {
  label: string; values: string[]; selected: string; onSelect: (value: string) => void; horizontal?: boolean;
}) {
  const items = values.map(value => (
    <Pressable key={value} accessibilityRole="button" accessibilityState={{ selected: value === selected }}
      onPress={() => onSelect(value)} style={[styles.choice, value === selected && styles.selected]}>
      <Text style={[styles.text, value === selected && { color: 'white' }]}>{value}</Text>
    </Pressable>
  ));
  return <View style={{ gap: 8 }}>
    <Copy>{label}</Copy>
    {horizontal
      ? <ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={styles.horizontal}>{items}</ScrollView>
      : <View style={styles.row}>{items}</View>}
  </View>;
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  horizontal: { flexDirection: 'row', gap: 8, paddingBottom: 4 },
  choice: { minHeight: 48, paddingHorizontal: 12, justifyContent: 'center', borderWidth: 1, borderColor: colors.green, borderRadius: 10 },
  selected: { backgroundColor: colors.green },
  text: { fontSize: 16, color: colors.ink, fontWeight: '600' },
});
