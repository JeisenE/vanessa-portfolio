import { videoArtifacts, writingArtifacts } from "@/data/artifacts";

export const stats = [
  { value: writingArtifacts.length + videoArtifacts.length, label: "Artifacts" },
  { value: writingArtifacts.length, label: "Writing pieces" },
  { value: videoArtifacts.length, label: "Videos" },
  { value: 100, suffix: "%", label: "Reflected on" },
];
