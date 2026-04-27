import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, globalStyles } from "../styles/global";

const HomeHeader = () => {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  return (
    <View style={globalStyles.header}>
      <Text style={styles.date}>Monday, March 16</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  date: {
    fontSize: 14,
    color: colors.text,
    marginTop: 4,
    marginBottom: 30,
  },
});
export default HomeHeader;
