import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Text, View } from "react-native";
import { HomeStackParamList } from "./App";
import { BottomButtonArea } from "./BottomButtonArea";
import { SlideButton } from "./SlideButton";

type Props = NativeStackScreenProps<HomeStackParamList, "BrokeScreen"> & {
  onBrokeButtonSlide: () => void;
};

export const BrokeScreen = (props: Props) => {
  const broke = () => {
    props.onBrokeButtonSlide();
    props.navigation.goBack();
  };

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          paddingHorizontal: 10,
        }}
      >
        <Text
          style={{
            fontSize: 16,
          }}
        >
          Nulstil din konto til 0,00 kroner? Din opsparing ændres ikke.
        </Text>
        <Text
          style={{
            fontSize: 16,
            marginTop: 10,
          }}
        >
          Denne handling kan ikke fortrydes.
        </Text>
      </View>
      <BottomButtonArea>
        <SlideButton
          onSlide={broke}
          title="Fallit"
        />
      </BottomButtonArea>
    </View>
  );
};
