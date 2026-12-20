/** One continuous background behind the whole home page: glows, a faint grid and ring patterns. */
export default function HomeBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="home-glows absolute inset-0" />
      <div className="home-grid absolute inset-0" />
      {["26%", "58%", "88%"].map((top) => (
        <div
          key={top}
          className="home-rings"
          style={{ top, transform: "translateY(-50%)" }}
        />
      ))}
    </div>
  );
}
