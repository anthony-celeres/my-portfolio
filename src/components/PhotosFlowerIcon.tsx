export function PhotosFlowerIcon({ size = 24 }: { size?: number }) {
  const petals = [
    { angle: 0, color: '#FF9500' },
    { angle: 45, color: '#FFCC00' },
    { angle: 90, color: '#4CD964' },
    { angle: 135, color: '#34C7B7' },
    { angle: 180, color: '#007AFF' },
    { angle: 225, color: '#8E44AD' },
    { angle: 270, color: '#FF2D55' },
    { angle: 315, color: '#FF5E3A' },
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      style={{ display: 'block', flexShrink: 0 }}
    >
      {petals.map((petal) => (
        <ellipse
          key={petal.angle}
          cx="32"
          cy="17"
          rx="8.5"
          ry="14"
          fill={petal.color}
          opacity="0.88"
          transform={`rotate(${petal.angle} 32 32)`}
        />
      ))}
    </svg>
  );
}
