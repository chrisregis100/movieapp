import { FlatList, StyleSheet, Text, View } from "react-native";
import MovieCard from "./MovieCard";

// HorizontalList displays a title and a horizontal FlatList of movies.
export default function HorizontalList({
  title,
  data = [],
  onPressItem,
  onEndReached,
}) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>{title}</Text>
      <FlatList
        horizontal
        data={data}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <MovieCard movie={item} onPress={onPressItem} />
        )}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingRight: 24 }}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 18,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    marginHorizontal: 12,
    marginBottom: 8,
  },
});
