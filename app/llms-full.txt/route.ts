import { guide } from "@/lib/llms";
export function GET() {
  return guide(true);
}
export const dynamic = "force-static";
