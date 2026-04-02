import { useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const useGameBounds = () => {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const GRID_SIZE = 10;
  const BORDER_WIDTH = 12;
  const HEADER_HEIGHT = 78;

  // Horizontal Math
  const availableW = width - BORDER_WIDTH * 2;
  const cols = Math.floor(availableW / GRID_SIZE);
  const finalPlayableWidth = cols * GRID_SIZE;
  const horizontalBorder = (width - finalPlayableWidth) / 2;

  // Vertical Math
  const usableHeight = height - insets.top - HEADER_HEIGHT;
  const availableH = usableHeight - BORDER_WIDTH * 2;
  const rows = Math.floor(availableH / GRID_SIZE);
  const finalPlayableHeight = rows * GRID_SIZE;
  const verticalBorder = (usableHeight - finalPlayableHeight) / 2;

  return {
    xMax: cols - 1,
    yMax: rows - 1,
    borderStyles: {
      borderLeftWidth: horizontalBorder,
      borderRightWidth: horizontalBorder,
      borderTopWidth: verticalBorder,
      borderBottomWidth: verticalBorder,
    },
    GRID_SIZE,
    BORDER_WIDTH,
  };
};
