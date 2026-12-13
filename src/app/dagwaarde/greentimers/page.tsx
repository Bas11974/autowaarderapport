import { SegmentOverzicht, segmentMetadata } from "@/components/SegmentOverzicht";

export const metadata = segmentMetadata("greentimer");

export default function Page() {
  return <SegmentOverzicht segment="greentimer" />;
}
