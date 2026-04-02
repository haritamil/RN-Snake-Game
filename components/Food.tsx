import { Coordinate } from "@/types/types";
import { StyleSheet, Text } from "react-native";

const Food = ({ x, y }: Coordinate) => {
  return <Text style={[{ top: y * 10, left: x * 10 }, styles.food]}>🍅</Text>;
};

const styles = StyleSheet.create({
  food: {
    position: "absolute",
    // width: 10,
    // height: 10,
    fontSize: 10,
    borderRadius: 7,
  },
});

export default Food;
