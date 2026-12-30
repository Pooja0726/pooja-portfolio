import { useRef, useState } from "react";

export default function TiltCard({
  children,
  className = "",
  maxTilt = 5,
  glareColor = "rgba(245, 185, 66, 0.15)",
  style = {},
  ...props
}) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState(
    "perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setTransform(
      `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform(
      "perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
    );
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        transform,
      }}
      {...props}
    >
      <div
        className="tilt-glare"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle 340px at ${glare.x}% ${glare.y}%, ${glareColor}, transparent 72%)`,
        }}
      />
      <div className="tilt-content">{children}</div>
    </div>
  );
}
