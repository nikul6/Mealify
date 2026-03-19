import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Minus, Plus, Users } from 'lucide-react-native';
import { useTheme } from '../hooks/useTheme';
import { BORDER_RADIUS, SPACING } from '../constants';
import { IngredientWithMeasure } from '../types';

const FRACTION_MAP: Record<string, number> = {
  '½': 0.5, '⅓': 0.333, '⅔': 0.667, '¼': 0.25, '¾': 0.75,
  '⅛': 0.125, '⅜': 0.375, '⅝': 0.625, '⅞': 0.875,
  '1/2': 0.5, '1/3': 0.333, '2/3': 0.667, '1/4': 0.25, '3/4': 0.75,
  '1/8': 0.125, '3/8': 0.375, '5/8': 0.625, '7/8': 0.875,
};

const parseMeasure = (measure: string): { value: number; unit: string } | null => {
  if (!measure || !measure.trim()) return null;
  const m = measure.trim();

  let normalized = m;
  for (const [frac, dec] of Object.entries(FRACTION_MAP)) {
    normalized = normalized.replace(frac, ` ${dec} `);
  }

  const match = normalized.match(/^([\d.]+)?\s*([\d.]+)?\s*(.*)$/);
  if (!match) return null;

  const whole = parseFloat(match[1] || '0') || 0;
  const frac2 = parseFloat(match[2] || '0') || 0;
  const unit = (match[3] || '').trim();

  const value = whole + frac2;
  if (value === 0 && unit) return { value: 1, unit };
  if (value === 0) return null;

  return { value, unit };
};

const formatNumber = (n: number): string => {
  if (n === Math.floor(n)) return String(Math.round(n));
  const eighth = Math.round(n * 8) / 8;
  const whole = Math.floor(eighth);
  const frac = eighth - whole;

  const fracMap: Record<number, string> = {
    0.125: '⅛', 0.25: '¼', 0.375: '⅜',
    0.5: '½', 0.625: '⅝', 0.75: '¾', 0.875: '⅞',
  };

  const fracStr = fracMap[frac] ?? frac.toFixed(2);
  if (whole === 0) return fracStr;
  return `${whole} ${fracStr}`;
};

const scaleMeasure = (measure: string, factor: number): string => {
  const parsed = parseMeasure(measure);
  if (!parsed) return measure;
  const scaled = parsed.value * factor;
  const numStr = formatNumber(scaled);
  return parsed.unit ? `${numStr} ${parsed.unit}` : numStr;
};

interface ServingCalculatorProps {
  ingredients: IngredientWithMeasure[];
  defaultServings?: number;
}

const ServingCalculator: React.FC<ServingCalculatorProps> = ({
  ingredients,
  defaultServings = 4,
}) => {
  const { colors } = useTheme();
  const [servings, setServings] = useState(defaultServings);

  const factor = servings / defaultServings;

  const decrement = () => setServings(s => Math.max(1, s - 1));
  const increment = () => setServings(s => Math.min(50, s + 1));

  return (
    <View>
      <View style={[styles.counterRow, { backgroundColor: colors.backgroundCard, borderColor: colors.glassBorder }]}>
        <View style={styles.counterLeft}>
          <Users size={16} color={colors.primary} strokeWidth={2} />
          <Text style={[styles.counterLabel, { color: colors.textPrimary }]}>Servings</Text>
        </View>
        <View style={styles.counterControls}>
          <TouchableOpacity
            style={[
              styles.counterBtn,
              { backgroundColor: `${colors.primary}18`, borderColor: `${colors.primary}30` },
              servings <= 1 && styles.counterBtnDisabled,
            ]}
            onPress={decrement}
            disabled={servings <= 1}
            activeOpacity={0.7}>
            <Minus size={16} color={servings <= 1 ? colors.textMuted : colors.primary} strokeWidth={2.5} />
          </TouchableOpacity>
          <View style={[styles.counterValue, { backgroundColor: colors.primary }]}>
            <Text style={styles.counterValueText}>{servings}</Text>
          </View>
          <TouchableOpacity
            style={[
              styles.counterBtn,
              { backgroundColor: `${colors.primary}18`, borderColor: `${colors.primary}30` },
              servings >= 50 && styles.counterBtnDisabled,
            ]}
            onPress={increment}
            disabled={servings >= 50}
            activeOpacity={0.7}>
            <Plus size={16} color={servings >= 50 ? colors.textMuted : colors.primary} strokeWidth={2.5} />
          </TouchableOpacity>
        </View>
      </View>
      {factor !== 1 && (
        <View style={[styles.scaleBadge, { backgroundColor: `${colors.primary}12` }]}>
          <Text style={[styles.scaleText, { color: colors.primary }]}>
            {factor > 1 ? `×${factor.toFixed(1)}` : `÷${(1 / factor).toFixed(1)}`}
            {'  '}scaled from {defaultServings} servings
          </Text>
        </View>
      )}
      <View style={[styles.ingredientCard, { backgroundColor: colors.backgroundCard, borderColor: colors.glassBorder }]}>
        {ingredients.map((item, idx) => {
          const scaledMeasure = scaleMeasure(item.measure, factor);
          return (
            <View
              key={idx}
              style={[
                styles.ingredientRow,
                { borderBottomColor: colors.divider },
                idx === ingredients.length - 1 && styles.ingredientRowLast,
              ]}>
              <View style={[styles.indexBadge, { backgroundColor: `${colors.primary}18` }]}>
                <Text style={[styles.indexText, { color: colors.primary }]}>{idx + 1}</Text>
              </View>
              <Text style={[styles.ingredientName, { color: colors.textPrimary }]} numberOfLines={1}>
                {item.ingredient}
              </Text>
              {item.measure ? (
                <View style={[
                  styles.measurePill,
                  {
                    backgroundColor: factor !== 1 ? `${colors.primary}20` : `${colors.primary}12`,
                    borderColor: `${colors.primary}35`,
                  },
                ]}>
                  <Text style={[styles.measureText, { color: colors.primary }]}>
                    {scaledMeasure}
                  </Text>
                </View>
              ) : null}
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    marginBottom: 10,
  },
  counterLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  counterLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  counterControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  counterBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  counterBtnDisabled: {
    opacity: 0.4,
  },
  counterValue: {
    minWidth: 40,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  counterValueText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },
  scaleBadge: {
    borderRadius: BORDER_RADIUS.round,
    paddingHorizontal: 14,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  scaleText: {
    fontSize: 12,
    fontWeight: '600',
  },
  ingredientCard: {
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 1,
    overflow: 'hidden',
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: 13,
    borderBottomWidth: 1,
    gap: 12,
  },
  ingredientRowLast: {
    borderBottomWidth: 0,
  },
  indexBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  indexText: {
    fontSize: 12,
    fontWeight: '700',
  },
  ingredientName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
  measurePill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.round,
    borderWidth: 1,
  },
  measureText: {
    fontSize: 12,
    fontWeight: '700',
  },
});

export default ServingCalculator;