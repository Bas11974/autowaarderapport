import { SegmentOverzicht, segmentMetadata } from "@/components/SegmentOverzicht";

export const metadata = segmentMetadata("klassieke-motor");

export default function Page() {
  return <SegmentOverzicht segment="klassieke-motor" />;
}
