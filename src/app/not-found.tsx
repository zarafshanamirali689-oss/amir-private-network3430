import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-surface-50">
      <div className="text-center space-y-6 max-w-md">
        <div className="text-metric-6xl text-surface-300 font-bold">404</div>
        <div className="space-y-2">
          <h1 className="text-h3 text-surface-950">Page not found</h1>
          <p className="text-body-md text-surface-700">
            The page you are looking for does not exist or has been moved.
          </p>
        </div>
        <Link href="/">
          <Button variant="secondary">Back to home</Button>
        </Link>
      </div>
    </div>
  );
}
