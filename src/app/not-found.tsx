import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const LIGHT_IMG =
  "https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png";
const DARK_IMG =
  "https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-6 bg-background">
      <Image
        src={LIGHT_IMG}
        alt="Page not found"
        width={400}
        height={300}
        unoptimized
        className="dark:hidden"
      />
      <Image
        src={DARK_IMG}
        alt="Page not found"
        width={400}
        height={300}
        unoptimized
        className="hidden dark:block"
      />
      <h1 className="text-2xl font-bold text-foreground">Page Not Found</h1>
      <p className="text-muted-foreground text-center max-w-md">
        we are sorry, the page you requested could not be found.
      </p>
      <Button asChild>
        <Link href="/">Back to Home</Link>
      </Button>
    </div>
  );
}
