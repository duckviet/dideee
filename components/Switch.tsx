import React from 'react';
import { Switch as RNSwitch, StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';

interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export function Switch({ checked, onCheckedChange }: SwitchProps) {
  return (
    <RNSwitch
      value={checked}
      onValueChange={onCheckedChange}
      trackColor={{ false: colors.muted, true: colors.accent }}
      thumbColor={colors.white}
      ios_backgroundColor={colors.muted}
    />
  );
}

