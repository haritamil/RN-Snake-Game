import { Coordinate } from "@/types/types";

export const checkEatsFood = (
  snakeHead: Coordinate,
  food: Coordinate,
  area: number,
): boolean => {
  const distanceBetweenFoodAndSnakeX = Math.abs(snakeHead.x - food.x);
  const distanceBetweenFoodAndSnakeY = Math.abs(snakeHead.y - food.y);
  return (
    distanceBetweenFoodAndSnakeX < area && distanceBetweenFoodAndSnakeY < area
  );
};
