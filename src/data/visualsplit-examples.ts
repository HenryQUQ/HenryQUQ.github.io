const asset = (name: string) => `/images/projects/visualsplit/${name}.webp`;

export type VisualSplitImage = {
  src: string;
  alt: string;
};

export type VisualSplitExample = {
  id: "colour" | "light" | "rebuild";
  label: string;
  title: string;
  description: string;
  original: VisualSplitImage;
  result: VisualSplitImage;
  resultLabel: string;
  ingredients: (VisualSplitImage & { label: string })[];
  ingredientNote: string;
};

// Published examples, kept separate from the interactive presentation.
// Exact original asset paths and encoding details are recorded in docs/sources.md.
export const visualSplitExamples: VisualSplitExample[] = [
  {
    id: "colour",
    label: "Colour",
    title: "A red egret",
    description:
      "We painted the egret red in the colour map. Look down at its feet and you’ll see that they’ve gone from yellow to orange too.",
    original: {
      src: asset("egret-original"),
      alt: "Original photograph of a white egret standing on sunlit rocks",
    },
    result: {
      src: asset("egret-result"),
      alt: "Published VisualSplit colour-editing result: the egret is red against the rocks",
    },
    resultLabel: "Recoloured",
    ingredients: [
      {
        label: "Original map",
        src: asset("egret-colour-before"),
        alt: "Original colour map of the egret and rocks",
      },
      {
        label: "Edited map",
        src: asset("egret-colour-after"),
        alt: "Edited colour map with the egret region painted red",
      },
    ],
    ingredientNote: "We kept the original edges and brightness histogram.",
  },
  {
    id: "light",
    label: "Light",
    title: "The bridge in the valley",
    description:
      "We changed the brightness histogram for each version of the valley. Even as the ridge fades into the sky, you can still pick out the bridge over the river.",
    original: {
      src: asset("valley-original"),
      alt: "Original research image of a river winding through a wooded mountain valley",
    },
    result: {
      src: asset("valley-bright"),
      alt: "Published VisualSplit result with brighter light across the mountain valley",
    },
    resultLabel: "Brighter",
    ingredients: [],
    ingredientNote:
      "The bars count pixels from dark on the left to light on the right.",
  },
  {
    id: "rebuild",
    label: "Rebuild",
    title: "Grass on the flying disc",
    description:
      "Drag across the pink disc by the dog’s paws. The model picked up the clump of grass on it, though the individual blades blur together.",
    original: {
      src: asset("dog-original"),
      alt: "Original photograph of a black and white dog beside a pink flying disc on grass",
    },
    result: {
      src: asset("dog-result"),
      alt: "Published VisualSplit reconstruction of the dog and flying disc from three visual descriptors",
    },
    resultLabel: "Rebuilt",
    ingredients: [
      {
        label: "Shape",
        src: asset("dog-edges"),
        alt: "Edge map tracing the dog, grass and flying disc",
      },
      {
        label: "Colour",
        src: asset("dog-colour"),
        alt: "Colour map separating the dog, green grass and pink flying disc into regions",
      },
      {
        label: "Light",
        src: asset("dog-light"),
        alt: "Brightness histogram recording the balance of dark and light pixels in the dog photograph",
      },
    ],
    ingredientNote:
      "The model rebuilt the photograph from these three inputs alone.",
  },
];

export const visualSplitLighting = [
  {
    id: "dark",
    label: "Darker",
    image: {
      src: asset("valley-dark"),
      alt: "Published VisualSplit result with darker light across the mountain valley",
    },
    histogram: asset("valley-histogram-dark"),
  },
  {
    id: "balanced",
    label: "Balanced",
    image: {
      src: asset("valley-balanced"),
      alt: "Published VisualSplit result with balanced light across the mountain valley",
    },
    histogram: asset("valley-histogram-balanced"),
  },
  {
    id: "bright",
    label: "Brighter",
    image: {
      src: asset("valley-bright"),
      alt: "Published VisualSplit result with brighter light across the mountain valley",
    },
    histogram: asset("valley-histogram-bright"),
  },
];
