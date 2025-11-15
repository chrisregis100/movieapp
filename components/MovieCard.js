import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../theme/colors";

// A simple card to show poster, title and rating. Designed to be used inside horizontal lists.
export default function MovieCard({ movie, onPress }) {
  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : null;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(movie)}
      activeOpacity={0.8}
    >
      {poster ? (
        <Image source={{ uri: poster }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholder]} />
      )}
      <Text numberOfLines={1} style={styles.title}>
        {movie.title || movie.name}
      </Text>
      <Text style={styles.vote}>
        ⭐ {movie.vote_average?.toFixed(1) || "-"}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 140,
    marginRight: 12,
  },
  image: {
    width: 140,
    height: 210,
    borderRadius: 8,
    backgroundColor: "#222",
  },
  placeholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: colors.text,
    marginTop: 8,
    fontSize: 13,
  },
  vote: {
    color: colors.muted,
    fontSize: 12,
  },
});
