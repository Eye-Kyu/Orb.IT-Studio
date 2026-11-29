import { ReactNode } from "react";
import Rule from "./rule";

interface wordloopProps {
  children: ReactNode;
}
export default function Wordloop({ children }: wordloopProps) {
  return (
    <div className="my-20">
      <Rule />
      <div className="text-4xl sm:text-5xl lg:text-7xl">{children}</div>
      <Rule />
    </div>
  );
}
