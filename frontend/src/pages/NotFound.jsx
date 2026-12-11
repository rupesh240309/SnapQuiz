
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background
    text-foreground flex flex-col
    items-center justify-center gap-5">

      <h1 className="text-8xl font-heading
      font-bold text-primary">
        404
      </h1>

      <h2 className="text-2xl font-semibold">
        Page Not Found
      </h2>

      <p className="text-muted">
        The page you requested does not exist.
      </p>

      <Link
        to="/"
        className="bg-primary text-background
        px-6 py-3 rounded-xl font-semibold"
      >
        Back to Home
      </Link>

    </div>
  );
}
