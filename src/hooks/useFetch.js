import { useState, useEffect, useCallback } from 'react';
import api from '../api/axiosInstance';

/**
 * @param {string} url - The API endpoint to call
 */
export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get(url);
      setData(response.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Return refetch to allow manual refreshing (e.g., after a status update)
  return { data, loading, error, refetch: fetchData };
}