"use client";
import { usePathname } from "next/navigation";
import Effects from "./Effects";
import Engine from "./Engine";

/** 3D canvas and page motion. Re-mounted on each route so they pick up the new page's sections. */
export default function Scene() {
  const pathname = usePathname();
  return (
    <div key={pathname}>
      <Engine />
      <Effects />
    </div>
  );
}
