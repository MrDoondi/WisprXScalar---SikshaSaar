export type HpcBand = "good" | "developing" | "support";

export type HpcCue = {
  id: string;
  label: string;
  band: HpcBand;
  bandLabel: string;
  noteId: string;
};

const CUES: readonly (Omit<HpcCue, "noteId"> & { forms: readonly string[] })[] = [
  {
    id: "knowledgeable",
    label: "knowledgeable",
    forms: ["knowledgeable", "knowledge"],
    band: "good",
    bandLabel: "Good",
  },
  {
    id: "confident",
    label: "confident",
    forms: ["confident", "confidently", "confidence"],
    band: "good",
    bandLabel: "Good",
  },
  {
    id: "expressive",
    label: "expressive",
    forms: ["expressive"],
    band: "good",
    bandLabel: "Good",
  },
  {
    id: "thorough",
    label: "thorough",
    forms: ["thorough"],
    band: "good",
    bandLabel: "Good",
  },
  {
    id: "precise",
    label: "precise",
    forms: ["precise", "precisely"],
    band: "good",
    bandLabel: "Good",
  },
  {
    id: "curious",
    label: "curious",
    forms: ["curious"],
    band: "good",
    bandLabel: "Good",
  },
  {
    id: "independent",
    label: "independent",
    forms: ["independent", "independently"],
    band: "good",
    bandLabel: "Good",
  },
  {
    id: "developing",
    label: "developing",
    forms: ["developing"],
    band: "developing",
    bandLabel: "Developing",
  },
  {
    id: "improving",
    label: "improving",
    forms: ["improving"],
    band: "developing",
    bandLabel: "Developing",
  },
  {
    id: "practising",
    label: "practising",
    forms: ["practising", "practicing"],
    band: "developing",
    bandLabel: "Developing",
  },
  {
    id: "attempting",
    label: "attempting",
    forms: ["attempting"],
    band: "developing",
    bandLabel: "Developing",
  },
  {
    id: "partly",
    label: "partly",
    forms: ["partly"],
    band: "developing",
    bandLabel: "Developing",
  },
  {
    id: "unsure",
    label: "unsure",
    forms: ["unsure"],
    band: "support",
    bandLabel: "Needs more support",
  },
  {
    id: "hesitant",
    label: "hesitant",
    forms: ["hesitant"],
    band: "support",
    bandLabel: "Needs more support",
  },
  {
    id: "needed-help",
    label: "needed help",
    forms: ["needed help"],
    band: "support",
    bandLabel: "Needs more support",
  },
  {
    id: "confused",
    label: "confused",
    forms: ["confused"],
    band: "support",
    bandLabel: "Needs more support",
  },
  {
    id: "unfinished",
    label: "unfinished",
    forms: ["unfinished"],
    band: "support",
    bandLabel: "Needs more support",
  },
];

export function findHpcCues(notes: readonly { id: string; text: string }[]): HpcCue[] {
  const found: HpcCue[] = [];
  for (const cue of CUES) {
    const note = notes.find((item) => cue.forms.some((form) => new RegExp(`\\b${form}\\b`, "i").test(item.text)));
    if (!note) {
      continue;
    }
    found.push({
      id: cue.id,
      label: cue.label,
      band: cue.band,
      bandLabel: cue.bandLabel,
      noteId: note.id,
    });
  }
  return found;
}
