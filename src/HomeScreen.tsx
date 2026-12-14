import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Dimensions, View } from "react-native";
import { Account } from "./Account";
import { HomeStackParamList } from "./App";
import { BottomButtonArea } from "./BottomButtonArea";
import { Button } from "./Button";

type Props = NativeStackScreenProps<HomeStackParamList, "HomeScreen"> & {
  credit: number;
  savings: number;
};

export const HomeScreen = (props: Props) => {
  const windowWidth = Dimensions.get("window").width;

  return (
    <View
      style={{
        backgroundColor: "#fff",
        flex: 1,
      }}
    >
      <View
        style={{
          alignSelf: "flex-end",
          paddingRight: 20,
          paddingTop: 10,
        }}
      >
        <Button
          fontSize={13}
          onPress={() => {
            props.navigation.navigate("ResetScreen");
          }}
          title="Nulstil"
        />
      </View>
      <View
        style={{
          flex: 1,
        }}
      />
      <Account
        amount={props.credit}
        icon="credit-card"
        title="Konto"
        windowWidth={windowWidth}
      />
      <View
        style={{
          height: 30,
        }}
      ></View>
      <Account
        amount={props.savings}
        icon="bank"
        title="Opsparing"
        windowWidth={windowWidth}
      />
      <View
        style={{
          flex: 1,
        }}
      />
      <View
        style={{
          marginBottom: 10,
          paddingHorizontal: 20,
        }}
      >
        <Button
          fontSize={16}
          onPress={() => {
            props.navigation.navigate("BrokeScreen");
          }}
          title="Fallit"
        />
      </View>
      <View
        style={{
          marginBottom: 10,
          paddingHorizontal: 20,
        }}
      >
        <Button
          fontSize={16}
          onPress={() => {
            props.navigation.navigate("TransferScreen");
          }}
          title="Overfør til opsparing"
        />
      </View>
      <BottomButtonArea>
        <Button
          fontSize={16}
          onPress={() => {
            props.navigation.navigate("ScannerScreen");
          }}
          title="Scan QR-kode"
        />
      </BottomButtonArea>
    </View>
  );
};
