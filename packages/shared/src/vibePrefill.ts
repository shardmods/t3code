export const nativePrefixModels = [
  { id: "mistral-5-0-flash", label: "Mistral 5 Flash" },
  { id: "mistral-5-0-nano", label: "Mistral 5 Nano" },
  { id: "mistral-medium-latest", label: "Medium 3.5" },
  { id: "deepseek-v4-1-flash-1017", label: "DeepSeek V4.1" },
] as const;

export type VibeNativePrefixModel = (typeof nativePrefixModels)[number]["id"];

export function automaticPrefixModel(model: string | null) {
  // Accept the canonical IDs and both spellings advertised by Vibe's catalog.
  const slug = model?.toLowerCase().split("/").at(-1);
  switch (slug) {
    case "mistral-5-0-flash":
    case "mistral-5-flash":
    case "mistral-flash-5-0":
      return "mistral-5-0-flash";
    case "mistral-5-0-nano":
    case "mistral-5-nano":
    case "mistral-nano-5-0":
      return "mistral-5-0-nano";
    default:
      return null;
  }
}

export interface VibeTurnPrefill {
  readonly reasoningPrefill: string;
  readonly replyPrefill: string;
  readonly stepByStep?: boolean;
  readonly reasoningPrefillPinned: boolean;
  readonly nativePrefixEnabled: boolean;
  readonly nativePrefixModel: VibeNativePrefixModel;
}

export function turnPrefill(state: VibeTurnPrefill): VibeTurnPrefill {
  return {
    reasoningPrefill: state.reasoningPrefill,
    replyPrefill: state.replyPrefill,
    stepByStep: state.stepByStep === true,
    reasoningPrefillPinned: state.reasoningPrefillPinned,
    nativePrefixEnabled: state.nativePrefixEnabled,
    nativePrefixModel: state.nativePrefixModel,
  };
}

export type VibeStepKind = "thought" | "response" | "tool";

export interface VibeStep {
  kind: VibeStepKind;
  id: string;
  number: number;
  tool: string | null;
  text: string;
  seed: string;
}

export interface VibeReview {
  pending: VibeStep | null;
  history: { kind: VibeStepKind; number: number; tool: string | null; edited: boolean }[];
  stopped: boolean;
}

export function validToolInput(text: string) {
  try {
    const args = JSON.parse(text);
    return args !== null && typeof args === "object" && !Array.isArray(args);
  } catch {
    return false;
  }
}
