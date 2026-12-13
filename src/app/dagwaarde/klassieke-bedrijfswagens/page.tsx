import { SegmentOverzicht, segmentMetadata } from "@/components/SegmentOverzicht";

export const metadata = segmentMetadata("klassieke-bedrijfswagen");

export default function Page() {
  return <SegmentOverzicht segment="klassieke-bedrijfswagen" />;
}
