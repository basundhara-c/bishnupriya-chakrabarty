import { guide } from "@/lib/llms";
export function GET() {
  return guide();
}
export const dynamic = "force-static";
