export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-32 px-4 text-center">
      <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">{title}</h1>
      <p className="text-neutral-400 max-w-lg text-lg">
        This page is under construction. Check back soon for updates.
      </p>
    </div>
  );
}
