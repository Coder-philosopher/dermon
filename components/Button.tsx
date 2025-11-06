// /src/components/Button.tsx
import React from 'react';
import { ButtonProps, Button as PaperButton } from 'react-native-paper';

export default function Button(props: ButtonProps) {
  return (
    <PaperButton
      mode={props.mode || 'contained'}
      style={[{ borderRadius: 10, marginVertical: 6 }, props.style]}
      contentStyle={{ paddingVertical: 8 }}
      {...props}
    />
  );
}
