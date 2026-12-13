import { SegmentOverzicht, segmentMetadata } from "@/components/SegmentOverzicht";

export const metadata = segmentMetadata("youngtimer");

export default function Page() {
  return <SegmentOverzicht segment="youngtimer" />;
}
