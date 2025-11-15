import { MaterialIcons } from "@expo/vector-icons";
import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import tmdb from "../api/tmdb";
import { FavoritesContext } from "../context/FavoritesContext";
import colors from "../theme/colors";

export default function DetailsScreen({ route, navigation }) {
  const { id } = route.params;
  const [movie, setMovie] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addFavorite, removeFavorite, isFavorite } =
    useContext(FavoritesContext);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const m = await tmdb.getMovieDetails(id);
        setMovie(m);
        const v = await tmdb.getMovieVideos(id);
        setVideos(v.results || []);
      } catch (e) {
        console.warn(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading || !movie) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#000",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : null;
  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`
    : null;

  const trailer = videos.find(
    (v) => v.site === "YouTube" && v.type === "Trailer"
  );

  return (
    <ScrollView
      style={{ backgroundColor: "#000" }}
      contentContainerStyle={{ paddingBottom: 48 }}
    >
      {backdrop && <Image source={{ uri: backdrop }} style={styles.backdrop} />}
      <View style={styles.container}>
        {poster && <Image source={{ uri: poster }} style={styles.poster} />}
        <View style={styles.meta}>
          <Text style={styles.title}>{movie.title}</Text>
          <Text style={styles.genres}>
            {(movie.genres || []).map((g) => g.name).join(" • ")}
          </Text>
          <Text style={styles.overview}>{movie.overview}</Text>
          <Text style={styles.rating}>
            TMDB: ⭐ {movie.vote_average?.toFixed(1)}
          </Text>

          <View style={{ flexDirection: "row", marginTop: 12 }}>
            <TouchableOpacity
              style={styles.btn}
              onPress={() => {
                if (isFavorite(movie.id)) removeFavorite(movie.id);
                else
                  addFavorite({
                    id: movie.id,
                    title: movie.title,
                    poster_path: movie.poster_path,
                  });
              }}
            >
              <MaterialIcons
                name={isFavorite(movie.id) ? "favorite" : "favorite-border"}
                size={20}
                color={colors.accent}
              />
              <Text style={styles.btnText}> Favorite</Text>
            </TouchableOpacity>

            {trailer && (
              <TouchableOpacity
                style={[styles.btn, { marginLeft: 12 }]}
                onPress={() => {
                  // Scroll to trailer section or navigate
                  // For simplicity -- open YouTube link in browser if present
                  const url = `https://www.youtube.com/watch?v=${trailer.key}`;
                  Linking.openURL(url);
                }}
              >
                <MaterialIcons
                  name="play-circle-outline"
                  size={20}
                  color={colors.text}
                />
                <Text style={styles.btnText}> Play Trailer</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>

      {trailer && (
        <View style={{ marginTop: 12, paddingHorizontal: 12 }}>
          <Text style={{ color: "#fff", marginBottom: 8 }}>Trailer</Text>
          <View style={{ height: 220 }}>
            <YoutubePlayer height={220} play={false} videoId={trailer.key} />
          </View>
        </View>
      )}

      {/* Recommendations could go here: call /movie/{id}/recommendations */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  backdrop: { width: "100%", height: 200, opacity: 0.9 },
  container: { flexDirection: "row", padding: 12 },
  poster: { width: 120, height: 180, borderRadius: 8, marginRight: 12 },
  meta: { flex: 1 },
  title: { color: "#fff", fontSize: 20, fontWeight: "700" },
  genres: { color: "#999", marginTop: 6 },
  overview: { color: "#ddd", marginTop: 10 },
  rating: { color: "#fff", marginTop: 8 },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    backgroundColor: "#111",
    borderRadius: 8,
  },
  btnText: { color: "#fff" },
});
