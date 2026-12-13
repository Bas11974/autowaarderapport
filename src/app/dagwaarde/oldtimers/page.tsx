import { SegmentOverzicht, segmentMetadata } from "@/components/SegmentOverzicht";

export const metadata = segmentMetadata("oldtimer");

export default function Page() {
  return <SegmentOverzicht segment="oldtimer" />;
}
