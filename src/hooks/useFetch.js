import { useEffect, useState } from 'react';

/**
 * Runs an async function and tracks { data, error, loading }.
 * The AbortController cancels the request if the component unmounts
 * or the inputs change, so a slow old response can never overwrite a new one.
 */
export function useFetch(fetcher, deps) {
  const [state, setState] = useState({ data: null, error: null, loading: true });

  useEffect(() => {
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));

    fetcher(controller.signal)
      .then((data) => setState({ data, error: null, loading: false }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ data: null, error, loading: false });
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}
