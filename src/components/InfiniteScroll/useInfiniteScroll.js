// src/components/InfiniteScroll/useInfiniteScroll.js
import { useState, useEffect, useCallback, useRef } from 'react';

const useInfiniteScroll = (loadMore, hasMore, threshold = 200) => {
  const [isLoading, setIsLoading] = useState(false);
  const observerRef = useRef();
  const lastElementRef = useRef();

  const handleObserver = useCallback((entries) => {
    const [target] = entries;
    if (target.isIntersecting && hasMore && !isLoading) {
      setIsLoading(true);
      loadMore().finally(() => {
        setIsLoading(false);
      });
    }
  }, [hasMore, isLoading, loadMore]);

  useEffect(() => {
    if (!lastElementRef.current) return;

    const options = {
      root: null,
      rootMargin: `0px 0px ${threshold}px 0px`,
      threshold: 0.1
    };

    observerRef.current = new IntersectionObserver(handleObserver, options);
    observerRef.current.observe(lastElementRef.current);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [handleObserver, threshold]);

  return { lastElementRef, isLoading };
};

export default useInfiniteScroll;