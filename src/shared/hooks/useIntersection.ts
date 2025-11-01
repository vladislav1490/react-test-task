import { useEffect, useRef, RefObject } from 'react';

interface UseIntersectionObserverProps {
  onIntersect: () => void;
  enabled?: boolean;
  rootMargin?: string;
}

export const useIntersection = ({
  onIntersect,
  enabled = true,
  rootMargin = '200px',
}: UseIntersectionObserverProps): RefObject<HTMLDivElement> => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled || !ref.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          onIntersect();
        }
      },
      { rootMargin }
    );

    const element = ref.current;
    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [enabled, onIntersect, rootMargin]);

  return ref;
};
