import debounce from "lodash.debounce";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import tmdb from "../api/tmdb";
import MovieCard from "../components/MovieCard";

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const doSearch = debounce(async (q) => {
    if (!q) return setResults([]);
    setLoading(true);
    try {
      const res = await tmdb.searchMovies(q);
      setResults(res.results || []);
    } catch (e) {
      console.warn(e);
    } finally {
      setLoading(false);
    }
  }, 400);

  useEffect(() => {
    doSearch(query);
    return () => doSearch.cancel();
  }, [query]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#000" }}>
      <View style={styles.searchBar}>
        <TextInput
          placeholder="Search movies..."
          placeholderTextColor="#666"
          value={query}
          onChangeText={setQuery}
          style={styles.input}
        />
      </View>

      {loading && (
        <ActivityIndicator
          size="small"
          color="#e50914"
          style={{ marginTop: 12 }}
        />
      )}

      <FlatList
        data={results}
        keyExtractor={(i) => String(i.id)}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: "space-between",
          paddingHorizontal: 12,
        }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("Details", { id: item.id })}
          >
            <MovieCard movie={item} />
          </TouchableOpacity>
        )}
        ListEmptyComponent={() =>
          !loading && (
            <Text style={{ color: "#888", textAlign: "center", marginTop: 24 }}>
              No results
            </Text>
          )
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  searchBar: { padding: 12 },
  input: {
    backgroundColor: "#111",
    color: "#fff",
    padding: 12,
    borderRadius: 8,
  },
});
