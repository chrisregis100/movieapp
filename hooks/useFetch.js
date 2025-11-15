import axios from "axios";
import { useCallback, useEffect, useState } from "react";

// Minimal useFetch hook with loading / error / data and manual reload
export default function useFetch(initialUrl = null, initialParams = {}) {
  const [url, setUrl] = useState(initialUrl);
  const [params, setParams] = useState(initialParams);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    if (!url) return;
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(url, { params });
      setData(res.data);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, [url, params]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, setUrl, setParams, refetch: fetchData };
}
