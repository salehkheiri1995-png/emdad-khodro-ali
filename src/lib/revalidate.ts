import { revalidatePath } from "next/cache";

/**
 * Invalidate every statically cached page after an admin mutation.
 * Public pages use ISR (`revalidate = 300`), so without this an edit in the
 * panel could take up to five minutes to appear on the site.
 */
export function revalidateSite(): void {
  revalidatePath("/", "layout");
}
