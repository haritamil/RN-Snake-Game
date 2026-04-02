import { useGameBounds } from "@/hooks/useGameBounds";
import { Colors } from "@/styles/colors";
import { Coordinate } from "@/types/types";
import { Fragment } from "react";
import { StyleSheet, View } from "react-native";

interface SnakeProps {
  snake: Coordinate[];
}

const Snake = ({ snake }: SnakeProps) => {
  const { GRID_SIZE } = useGameBounds();
  return (
    <Fragment>
      {snake.map((segment: Coordinate, index: number) => {
        const segmentStyle = {
          left: segment.x * GRID_SIZE,
          top: segment.y * GRID_SIZE,
          width: GRID_SIZE,
          height: GRID_SIZE,
        };
        return <View key={index} style={[styles.snake, segmentStyle]}></View>;
      })}
    </Fragment>
  );
};

const styles = StyleSheet.create({
  snake: {
    backgroundColor: Colors.primary,
    position: "absolute",
    borderRadius: 100,
  },
});

export default Snake;
