import { useEffect, useState } from 'react';

export function useProcessingEventsSSE(processId?: string) {
  const [data, setData] = useState<number>(0);
  const [completed, setCompleted] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!processId) return;

    const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    const source = new EventSource(`${apiBaseUrl}/events/${processId}`);

    source.onmessage = (event) => {
      try {
        const parsed: { type: string; value: string } = JSON.parse(event.data);
        setIsFetching(true);
        setData(+parsed.value);
        if (parsed.type === 'complete') {
          setCompleted(true);
          setIsFetching(false);
          source.close();
        }
      } catch (err) {
        setIsFetching(false);
        console.error('[SSE] Parse error:', err);
      }
    };

    source.onerror = (err) => {
      console.error('[SSE] Connection error:', err);
      setError(new Error('SSE Connection error'));
      setIsFetching(false);
      source.close();
    };

    return () => {
      setIsFetching(false);
      source.close();
    };
  }, [processId]);

  return { data, completed, isFetching, error };
}
