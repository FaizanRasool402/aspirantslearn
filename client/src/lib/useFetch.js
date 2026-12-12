import { useEffect, useState } from 'react';
import { api } from './api';

export function useFetch(path, deps = []) {
  const [state, set] = useState({ data: null, loading: true, error: null });
  useEffect(() => {
    if (!path) return;
    let alive = true;
    set((s) => ({ ...s, loading: true, error: null }));
    api.get(path)
      .then((data) => alive && set({ data, loading: false, error: null }))
      .catch((error) => alive && set({ data: null, loading: false, error: error.message }));
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, ...deps]);
  return state;
}
