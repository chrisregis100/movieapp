import { LinearGradient } from "expo-linear-gradient";
import {
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from "react-native";
import colors from "../theme/colors";

const { width } = Dimensions.get("window");

// Simple hero banner that shows a backdrop with gradient overlay. Replace with a carousel library for snapping.
export default function HeroCarousel({ movie }) {
  const backdrop = movie?.backdrop_path
    ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`
    : null;

  return (
    <View style={styles.container}>
      {backdrop ? (
        <ImageBackground
          source={{ uri: backdrop }}
          style={styles.bg}
          imageStyle={{ borderRadius: 12 }}
        >
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.85)"]}
            style={styles.gradient}
          />
          <View style={styles.info}>
            <Text numberOfLines={2} style={styles.title}>
              {movie.title || movie.name}
            </Text>
            <Text style={styles.overview} numberOfLines={3}>
              {movie.overview}
            </Text>
          </View>
        </ImageBackground>
      ) : (
        <View style={[styles.bg, { backgroundColor: "#222" }]} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width,
    paddingHorizontal: 12,
    marginBottom: 18,
  },
  bg: {
    width: width - 24,
    height: (width - 24) * 0.45,
    borderRadius: 12,
    overflow: "hidden",
    justifyContent: "flex-end",
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  info: {
    padding: 16,
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
  },
  overview: {
    color: colors.muted,
    marginTop: 6,
  },
});
