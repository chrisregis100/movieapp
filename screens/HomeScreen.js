import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import tmdb from "../api/tmdb";
import HeroCarousel from "../components/HeroCarousel";
import HorizontalList from "../components/HorizontalList";

export default function HomeScreen({ navigation }) {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);
  const [popularPage, setPopularPage] = useState(1);
  const [topRatedPage, setTopRatedPage] = useState(1);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const t = await tmdb.getTrending();
        setTrending(t.results || []);

        const p = await tmdb.getPopular(1);
        setPopular(p.results || []);

        const top = await tmdb.getTopRated(1);
        setTopRated(top.results || []);

        const up = await tmdb.getUpcoming(1);
        setUpcoming(up.results || []);
      } catch (e) {
        console.warn(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const loadMorePopular = async () => {
    const next = popularPage + 1;
    try {
      const res = await tmdb.getPopular(next);
      setPopular((prev) => [...prev, ...(res.results || [])]);
      setPopularPage(next);
    } catch (e) {
      console.warn(e);
    }
  };

  const loadMoreTop = async () => {
    const next = topRatedPage + 1;
    try {
      const res = await tmdb.getTopRated(next);
      setTopRated((prev) => [...prev, ...(res.results || [])]);
      setTopRatedPage(next);
    } catch (e) {
      console.warn(e);
    }
  };

  const openDetails = (movie) =>
    navigation.navigate("Details", { id: movie.id });

  if (loading) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: "#000",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="#e50914" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#000" }}>
      <ScrollView>
        <HeroCarousel movie={trending[0]} />
        <HorizontalList
          title="Trending"
          data={trending}
          onPressItem={openDetails}
        />
        <HorizontalList
          title="Popular"
          data={popular}
          onPressItem={openDetails}
          onEndReached={loadMorePopular}
        />
        <HorizontalList
          title="Top Rated"
          data={topRated}
          onPressItem={openDetails}
          onEndReached={loadMoreTop}
        />
        <HorizontalList
          title="Upcoming"
          data={upcoming}
          onPressItem={openDetails}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
