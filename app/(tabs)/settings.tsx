import { StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import { Stack } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "@/constants/Colors";
import { Platform } from "react-native";

type Props = {};

const Page = (props: Props) => {
  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);

  const optionsList: Array<{
    id: number;
    title: string;
    icon?: React.ReactNode;
    color?: string;
    onPress: () => void;
  }> = [
    {
      id: 1,
      title: "About",
      icon: (
        <MaterialIcons
          name="arrow-forward-ios"
          size={16}
          color={Colors.lightGrey}
        />
      ),
      onPress: () => {},
    },
    {
      id: 2,
      title: "Send Feedback",
      icon: (
        <MaterialIcons
          name="arrow-forward-ios"
          size={16}
          color={Colors.lightGrey}
        />
      ),
      onPress: () => {},
    },
    {
      id: 3,
      title: "Privacy Policy",
      icon: (
        <MaterialIcons
          name="arrow-forward-ios"
          size={16}
          color={Colors.lightGrey}
        />
      ),
      onPress: () => {},
    },
    {
      id: 4,
      title: "Terms of Use",
      icon: (
        <MaterialIcons
          name="arrow-forward-ios"
          size={16}
          color={Colors.lightGrey}
        />
      ),
      onPress: () => {},
    },
    {
      id: 5,
      title: "Dark Mode",
      icon: (
        <Switch
          trackColor={{ false: "#767577", true: "#3e3e3e" }}
          thumbColor={"#f5dd4b"}
          ios_backgroundColor={"3e3e3e"}
          onValueChange={toggleSwitch}
          value={isEnabled}
          style={{
            transform: [{ scale: Platform.OS === "ios" ? 0.8 : 1.1 }],
            marginBottom: Platform.OS === "ios" ? -15 : -6,
            marginRight: Platform.OS === "ios" ? -8 : -4,
          }}
        />
      ),
      onPress: () => {},
    },
    {
      id: 6,
      title: "Logout",
      icon: <MaterialIcons name="logout" size={16} color={"red"} />,
      color: "red",
      onPress: () => {},
    },
  ];

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTitleAlign: "center",
        }}
      />
      <View style={styles.container}>
        {optionsList.map((item) => (
          <TouchableOpacity key={item.id} style={styles.itemBtn}>
            <Text
              style={[styles.itemBtnTxt, { color: item.color || Colors.black }]}
            >
              {item.title}
            </Text>
            {item.icon}
          </TouchableOpacity>
        ))}
      </View>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  itemBtn: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomColor: Colors.background,
    borderBottomWidth: 1,
  },
  itemBtnTxt: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.black,
  },
});
