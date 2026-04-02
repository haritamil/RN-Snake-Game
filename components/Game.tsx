import { Colors } from "@/styles/colors";
import { Coordinate, Direction } from "@/types/types";
import { checkEatsFood } from "@/utils/checkEatsFood";
import { checkGameOver } from "@/utils/checkGameOver";
import { randomFoodPosition } from "@/utils/randomFoodPosition";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { useGameBounds } from "@/hooks/useGameBounds";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { useSharedValue } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import Food from "./Food";
import Header from "./Header";
import Snake from "./Snake";

const SNAKE_INITIAL_POSITION = [{ x: 5, y: 5 }];
const FOOD_INITIAL_POSITION = { x: 5, y: 20 };
const MOVE_INTERVAL = 200;
const SCORE_INCREMENT = 10;

const Game = () => {
  const { xMax, yMax, borderStyles } = useGameBounds();

  const direction = useSharedValue(Direction.Right);
  const [snake, setSnake] = useState<Coordinate[]>(SNAKE_INITIAL_POSITION);
  const [food, setFood] = useState<Coordinate>(FOOD_INITIAL_POSITION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);

  const Bounds = { xMin: 0, xMax, yMin: 0, yMax };

  useEffect(() => {
    if (!isGameOver && !isPaused) {
      const intervalId = setInterval(() => {
        moveSnake();
      }, MOVE_INTERVAL);
      return () => clearInterval(intervalId);
    }
  }, [snake, isGameOver, isPaused]);

  const moveSnake = () => {
    const currentDir = direction.value;
    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      if (checkGameOver(newHead, Bounds)) {
        setIsGameOver((prev) => !prev);
        return prevSnake; // No movement if game is over
      }

      switch (currentDir) {
        case Direction.Up:
          newHead.y -= 1;
          break;
        case Direction.Down:
          newHead.y += 1;
          break;
        case Direction.Left:
          newHead.x -= 1;
          break;
        case Direction.Right:
          newHead.x += 1;
          break;
      }

      if (checkEatsFood(newHead, food, 2)) {
        setFood(randomFoodPosition(xMax, yMax));
        setScore((prev) => prev + SCORE_INCREMENT);
        const newSnake = [newHead, ...prevSnake];
        return newSnake; // Return early to grow the snake and skip pop()
      }

      // Return the new array to trigger re-render
      const newSnake = [newHead, ...prevSnake];
      newSnake.pop(); // Remove the last segment so it doesn't grow infinitely!
      return newSnake;
    });
  };

  const panGesture = Gesture.Pan().onUpdate((e) => {
    const { translationX, translationY } = e;

    // identify the direction of the swipe x or y axis
    if (Math.abs(translationX) > Math.abs(translationY)) {
      direction.value = translationX > 0 ? Direction.Right : Direction.Left;
    } else {
      direction.value = translationY > 0 ? Direction.Down : Direction.Up;
    }
  });

  return (
    <GestureDetector gesture={panGesture}>
      <SafeAreaView style={styles.container}>
        <Header
          isPaused={isPaused}
          pauseGame={() => setIsPaused(!isPaused)}
          reloadGame={() => {
            setSnake(SNAKE_INITIAL_POSITION);
            setFood(FOOD_INITIAL_POSITION);
            setIsGameOver(false);
            setIsPaused(false);
            direction.value = Direction.Right;
            setScore(0);
          }}
        >
          <Text>Score: {score}</Text>
        </Header>
        <View style={[styles.boundaries, borderStyles]}>
          <Snake snake={snake} />
          <Food x={food.x} y={food.y} />
        </View>
      </SafeAreaView>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    flex: 1,
  },
  boundaries: {
    flex: 1,
    backgroundColor: Colors.background,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    borderColor: Colors.primary,
  },
});

export default Game;
