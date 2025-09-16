import { useEffect, useRef } from 'react';

export function useAutoScroll(
  containerRef: React.RefObject<HTMLElement | null>,
  isThinking: boolean,
  dependencies: unknown[] = []
) {
  const shouldAutoScrollRef = useRef(true);
  const observerRef = useRef<MutationObserver>(null);

  const scrollToBottom = (container: HTMLElement) => {
    requestAnimationFrame(() => {
      setTimeout(() => {
        container.scrollTop = container.scrollHeight;
      }, 30);
    });
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const isBottom = scrollHeight - (scrollTop + clientHeight) <= 50;
      shouldAutoScrollRef.current = isBottom;
    };

    container.addEventListener('scroll', handleScroll);

    const observer = new MutationObserver(() => {
      if (isThinking && shouldAutoScrollRef.current) {
        scrollToBottom(container);
      }
    });

    observer.observe(container, { childList: true, subtree: true, characterData: true });
    observerRef.current = observer;

    return () => {
      container.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [isThinking]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (isThinking && shouldAutoScrollRef.current) {
      scrollToBottom(container);
    }
  }, [isThinking, ...dependencies]);
}
