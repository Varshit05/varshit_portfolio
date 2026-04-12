import React from "react";

export default function ScrollSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [smoothProgress, setSmoothProgress] = useState(0);
  const [showSearchBar, setShowSearchBar] = useState(false);

  useEffect(() => {
    // On touch devices use a snappier lerp so momentum scrolling doesn't lag
    const isTouchDevice =
      'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const lerpFactor = isTouchDevice ? 0.14 : 0.07;

    const handleScroll = () => {
      if (!wrapperRef.current) return;
      const wrapperTop =
        wrapperRef.current.getBoundingClientRect().top + window.scrollY;
      const wrapperHeight = wrapperRef.current.offsetHeight;
      // prefer dvh-aware viewport height
      const windowHeight = window.visualViewport?.height ?? window.innerHeight;
      const scrollableRange = wrapperHeight - windowHeight;
      targetProgressRef.current = Math.max(
        0,
        Math.min(1, (window.scrollY - wrapperTop) / scrollableRange),
      );

      // Show search bar when ScrollSection comes into view and keep it visible
      const scrollY = window.scrollY;
      const sectionTop = wrapperTop;
      
      if (scrollY >= sectionTop - windowHeight * 0.2) {
        setShowSearchBar(true);
      } else {
        setShowSearchBar(false);
      }
    };

    const tick = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const next = current + (target - current) * lerpFactor;
      currentProgressRef.current =
        Math.abs(next - target) < 0.0002 ? target : next;
      setSmoothProgress(currentProgressRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Re-compute on viewport resize (address bar hide/show on mobile)
    window.visualViewport?.addEventListener('resize', handleScroll);
    handleScroll();
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.visualViewport?.removeEventListener('resize', handleScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const row1Translate = -smoothProgress * 60;
  const row2Translate = -60 + smoothProgress * 60;

  return (
    <div ref={wrapperRef} className="scroll-section-wrapper">
      {/* Search Bar - Fixed positioning */}
      <div className={`search-bar-wrapper ${showSearchBar ? 'visible' : ''}`}>
        <div className="search-bar-content">
          <input
            type="text"
            placeholder="Search for creators..."
            className="search-input"
          />
        </div>
      </div>

      <section className="scroll-section">
        <div className="scroll-section-content">

          {/* Heading block */}
          <div className="scroll-heading-block">
            <span className="scroll-eyebrow">Explore · Categories</span>
            <h2 className="scroll-heading">
              Find creators across<br />
              <span className="scroll-heading-accent">different categories</span>
            </h2>
          </div>

          {/* Row 1: scrolls left */}
          <div className="scroll-row">
            <div
              className="scroll-text"
              style={{ transform: `translateX(${row1Translate}%)` }}
            >
              {row1Items.map((item, i) =>
                item.type === 'text' ? (
                  <span key={i} className="text-item">
                    {item.content}
                  </span>
                ) : (
                  <span key={i} className="text-item-image">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="inline-showcase-image"
                    />
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Row 2: scrolls right */}
          <div className="scroll-row">
            <div
              className="scroll-text"
              style={{ transform: `translateX(${row2Translate}%)` }}
            >
              {row2Items.map((item, i) =>
                item.type === 'text' ? (
                  <span key={i} className="text-item">
                    {item.content}
                  </span>
                ) : (
                  <span key={i} className="text-item-image">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="inline-showcase-image"
                    />
                  </span>
                ),
              )}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
