import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";

export default function Home() {
  return (
    <div className={cn("text-5xl font-light")}>Sudi
      <Button>Click</Button>
    </div>
  );
}
