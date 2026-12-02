import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

type BackButtonProps = {
  href: string;
  label?: string;
};

export default function BackButton({ href, label = "Back" }: BackButtonProps) {
  return (
    <Button asChild variant="outline" size="sm" className="bg-white shadow-xs">
      <Link href={href}>
        <ArrowLeft />
        {label}
      </Link>
    </Button>
  );
}
