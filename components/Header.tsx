import { Colors } from "@/styles/colors";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

interface HeaderProps {
  reloadGame: () => void;
  pauseGame: () => void;
  children: ReactNode;
  isPaused: boolean;
}

const Header = ({ reloadGame, pauseGame, children, isPaused }: HeaderProps) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={reloadGame}>
        <Ionicons name="reload" size={35} color={Colors.primary} />
      </TouchableOpacity>
      <TouchableOpacity onPress={pauseGame}>
        <FontAwesome
          name={isPaused ? "play-circle" : "pause-circle"}
          size={35}
          color={Colors.primary}
        />
      </TouchableOpacity>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // flex: 0.05,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 12,
    borderBottomWidth: 0,
    borderColor: Colors.primary,
    backgroundColor: Colors.background,
    padding: 15,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
});

export default Header;
