import { ReactNode } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const BottomButtonArea = (props: { children: ReactNode }) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        marginBottom: Math.max(30, insets.bottom + 16),
        paddingHorizontal: 20,
      }}
    >
      {props.children}
    </View>
  );
};
