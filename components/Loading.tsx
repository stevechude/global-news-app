import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import React from "react";

const Loading = (props: React.ComponentProps<typeof ActivityIndicator>) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator {...props} />
    </View>
  );
};

export default Loading;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
