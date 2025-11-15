import { useContext } from "react";
import {
  FlatList,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MovieCard from "../components/MovieCard";
import { FavoritesContext } from "../context/FavoritesContext";

export default function FavoritesScreen({ navigation }) {
  const { favorites } = useContext(FavoritesContext);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#000" }}>
      <FlatList
        data={favorites}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: "space-between",
          paddingHorizontal: 12,
          marginTop: 12,
        }}
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("Details", { id: item.id })}
          >
            <MovieCard movie={item} />
          </TouchableOpacity>
        )}
        ListEmptyComponent={() => (
          <View style={{ padding: 24 }}>
            <Text style={{ color: "#888", textAlign: "center" }}>
              No favorites yet. Add some from the details screen.
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
