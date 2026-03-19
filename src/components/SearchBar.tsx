import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Search, X } from 'lucide-react-native';
import { useTheme } from '../hooks/useTheme';
import { BORDER_RADIUS, SPACING } from '../constants';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit?: () => void;
  onClear?: () => void;
  placeholder?: string;
  autoFocus?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
  value, onChangeText, onSubmit, onClear,
  placeholder = 'Search recipes...', autoFocus = false,
}) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.backgroundCard, borderColor: colors.glassBorder }]}>
      <Search size={18} color={colors.textMuted} strokeWidth={2} style={styles.icon} />
      <TextInput
        style={[styles.input, { color: colors.textPrimary }]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        onSubmitEditing={onSubmit}
        returnKeyType="search"
        autoFocus={autoFocus}
        autoCapitalize="none"
        autoCorrect={false}
        selectionColor={colors.primary}
      />
      {value.length > 0 && onClear && (
        <TouchableOpacity onPress={onClear} style={[styles.clearButton, { backgroundColor: colors.backgroundCardLight }]}>
          <X size={11} color={colors.textSecondary} strokeWidth={2.5} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: BORDER_RADIUS.round,
    paddingHorizontal: SPACING.md, height: 52, borderWidth: 1,
  },
  icon: { marginRight: SPACING.sm },
  input: { flex: 1, fontSize: 16, paddingVertical: 0 },
  clearButton: {
    padding: 4, borderRadius: 999,
    width: 22, height: 22, alignItems: 'center', justifyContent: 'center',
  },
});

export default SearchBar;