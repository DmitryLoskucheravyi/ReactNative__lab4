import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function FileItem({
  item,
  onPress,
  onDelete,
  onInfo,
}) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(item)}
    >
      <View>
        <Text style={styles.name}>
          {item.isDirectory ? "📁" : "📄"} {item.name}
        </Text>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.infoBtn}
          onPress={() => onInfo(item)}
        >
          <Text style={styles.btnText}>i</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => onDelete(item)}
        >
          <Text style={styles.btnText}>X</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    marginBottom: 10,
    padding: 15,
    borderRadius: 10,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
  },

  buttons: {
    flexDirection: "row",
    gap: 10,
  },

  deleteBtn: {
    backgroundColor: "red",
    width: 35,
    height: 35,
    borderRadius: 8,

    justifyContent: "center",
    alignItems: "center",
  },

  infoBtn: {
    backgroundColor: "blue",
    width: 35,
    height: 35,
    borderRadius: 8,

    justifyContent: "center",
    alignItems: "center",
  },

  btnText: {
    color: "white",
    fontWeight: "bold",
  },
});