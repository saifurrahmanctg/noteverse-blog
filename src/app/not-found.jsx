import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-bold text-primary">404</h1>

      <h2 className="text-2xl font-semibold mt-4">Page Not Found</h2>

      <p className="text-muted-foreground mt-2 max-w-md">
        The page you are looking for doesn't exist or has been moved.
      </p>

      <div className="mt-6 flex gap-4">
        <Link href="/" className="btn btn-primary">
          Go Home
        </Link>

        <Link href="/posts" className="btn btn-outline">
          View Posts
        </Link>
      </div>
    </div>
  );
}
