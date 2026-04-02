import { Coordinate } from "@/types/types";

export const checkGameOver = (snakeHead: Coordinate, bounds: any): boolean => {
  return (
    snakeHead.x <= bounds.xMin ||
    snakeHead.x >= bounds.xMax ||
    snakeHead.y <= bounds.yMin ||
    snakeHead.y >= bounds.yMax
  );
};
