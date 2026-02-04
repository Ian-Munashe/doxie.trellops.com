import React from "react";
import { Link } from "@heroui/react";

export const Footer: React.FC = () => {
  return (
    <footer className="mt-24 text-default-400 text-sm flex flex-col items-center gap-2">
      <p>© {new Date().getFullYear()} Doxie Conversion Engine by Trellops</p>
      <div className="flex gap-6">
        <Link href="https://github.com" size="sm" color="foreground" isExternal>
          GitHub
        </Link>
        <Link href="/docs" size="sm" color="foreground">
          Documentation
        </Link>
        <Link href="/api" size="sm" color="foreground">
          API Status
        </Link>
      </div>
    </footer>
  );
};
