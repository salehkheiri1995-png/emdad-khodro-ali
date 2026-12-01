import { displayPhone } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function PersianPhone({ value, className }: { value: string; className?: string }) {
  return <span dir="ltr" className={cn(className)}>{displayPhone(value)}</span>;
}
