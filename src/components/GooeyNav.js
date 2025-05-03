import { useRef, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import "./GooeyNav.css";

const GooeyNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const navRef = useRef(null);
  const filterRef = useRef(null);
  const textRef = useRef(null);

  const items = [
    { label: "Professional", path: "/" },
    { label: "Personal", path: "/personal" },
    { label: "Blogs", path: "/blogs" },
  ];

  const [activeIndex, setActiveIndex] = useState(() => {
    const currentPath = location.pathname;
    const index = items.findIndex(item => item.path === currentPath);
    return index >= 0 ? index : 0;
  });

  const noise = (n = 1) => n / 2 - Math.random() * n;

  const getXY = (distance, pointIndex, totalPoints) => {
    const angle = ((360 + noise(8)) / totalPoints) * pointIndex * (Math.PI / 180);
    return [distance * Math.cos(angle), distance * Math.sin(angle)];
  };

  const createParticles = (element) => {
    const particleCount = 15;
    const particleDistances = [60, 8];
    const particleR = 80;
    const animationTime = 600;
    const timeVariance = 300;

    element.style.setProperty("--time", `${animationTime * 2 + timeVariance}ms`);

    for (let i = 0; i < particleCount; i++) {
      const t = animationTime * 2 + noise(timeVariance * 2);
      const p = {
        start: getXY(particleDistances[0], particleCount - i, particleCount),
        end: getXY(particleDistances[1] + noise(5), particleCount - i, particleCount),
        time: t,
        scale: 1 + noise(0.2),
        rotate: noise(particleR / 10) > 0 ? (noise(particleR / 10) + particleR / 20) * 10 : (noise(particleR / 10) - particleR / 20) * 10,
      };

      setTimeout(() => {
        const particle = document.createElement("span");
        const point = document.createElement("span");
        
        particle.classList.add("particle");
        particle.style.setProperty("--start-x", `${p.start[0]}px`);
        particle.style.setProperty("--start-y", `${p.start[1]}px`);
        particle.style.setProperty("--end-x", `${p.end[0]}px`);
        particle.style.setProperty("--end-y", `${p.end[1]}px`);
        particle.style.setProperty("--time", `${p.time}ms`);
        particle.style.setProperty("--scale", `${p.scale}`);
        particle.style.setProperty("--rotate", `${p.rotate}deg`);

        point.classList.add("point");
        particle.appendChild(point);
        element.appendChild(particle);
        
        requestAnimationFrame(() => {
          element.classList.add("active");
        });

        setTimeout(() => {
          try {
            element.removeChild(particle);
          } catch {
            // Do nothing
          }
        }, t);
      }, 30);
    }
  };

  const updateEffectPosition = (element) => {
    if (!containerRef.current || !filterRef.current || !textRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const pos = element.getBoundingClientRect();

    const styles = {
      left: `${pos.x - containerRect.x}px`,
      top: `${pos.y - containerRect.y}px`,
      width: `${pos.width}px`,
      height: `${pos.height}px`,
    };
    
    Object.assign(filterRef.current.style, styles);
    Object.assign(textRef.current.style, styles);
    textRef.current.innerText = element.innerText;
  };

  const handleClick = async (e, index, path) => {
    e.preventDefault(); // Prevent default Link behavior
    const liEl = e.currentTarget;
    if (activeIndex === index) return;

    setActiveIndex(index);
    updateEffectPosition(liEl);

    if (filterRef.current) {
      const particles = filterRef.current.querySelectorAll(".particle");
      particles.forEach((p) => filterRef.current.removeChild(p));
      createParticles(filterRef.current);
    }

    if (textRef.current) {
      textRef.current.classList.remove("active");
      void textRef.current.offsetWidth;
      textRef.current.classList.add("active");
    }

    // Use navigate instead of letting Link handle it
    navigate(path);
  };

  // Update effect position on mount and route change
  useEffect(() => {
    const currentPath = location.pathname;
    const index = items.findIndex(item => item.path === currentPath);
    if (index >= 0) {
      setActiveIndex(index);
      
      // Add a small delay to ensure DOM is ready
      setTimeout(() => {
        if (navRef.current) {
          const activeLi = navRef.current.querySelectorAll("li")[index];
          if (activeLi) {
            updateEffectPosition(activeLi);
            textRef.current?.classList.add("active");
            if (filterRef.current) {
              createParticles(filterRef.current);
            }
          }
        }
      }, 50);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (!navRef.current || !containerRef.current) return;
    const activeLi = navRef.current.querySelectorAll("li")[activeIndex];
    if (activeLi) {
      updateEffectPosition(activeLi);
      textRef.current?.classList.add("active");
    }

    const resizeObserver = new ResizeObserver(() => {
      const currentActiveLi = navRef.current?.querySelectorAll("li")[activeIndex];
      if (currentActiveLi) {
        updateEffectPosition(currentActiveLi);
      }
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, [activeIndex]);

  return (
    <div className="gooey-nav-container" ref={containerRef}>
      <nav>
        <ul ref={navRef}>
          {items.map((item, index) => (
            <li
              key={item.path}
              className={activeIndex === index ? "active" : ""}
              onClick={(e) => handleClick(e, index, item.path)}
            >
              <Link to={item.path}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <span className="effect filter" ref={filterRef} />
      <span className="effect text" ref={textRef} />
    </div>
  );
};

export default GooeyNav; 