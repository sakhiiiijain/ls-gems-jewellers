export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="wrap min-h-screen pt-40">
      <div className="skeleton h-16 w-2/3 max-w-xl" />
      <div className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className="skeleton aspect-[4/5]" />)}</div>
    </div>
  );
}
