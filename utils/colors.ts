const primitives = {
  AbyssalDepths: {
    0: "#F0F8FF",
    50: "#E0F2F7",
    100: "#B3DDF2",
    200: "#86CBED",
    300: "#5BA8DE",
    400: "#3285CC",
    500: "#0062B2",
    600: "#004C8A",
    700: "#003662",
    800: "#00203B",
    900: "#00101E",
  },
  CrimsonBloom: {
    0: "#FFF0F5",
    50: "#FEE8F0",
    100: "#FDC0D0",
    200: "#FB98B1",
    300: "#FA7091",
    400: "#F84972",
    500: "#F62053",
    600: "#CF003C",
    700: "#A8002F",
    800: "#810022",
    900: "#5A0015",
  },
  EmberGlow: {
    0: "#FFF5EE",
    50: "#FFEDDF",
    100: "#FFD6BB",
    200: "#FFBF98",
    300: "#FFA876",
    400: "#FF9153",
    500: "#FF7A30",
    600: "#E06522",
    700: "#C15014",
    800: "#A23B06",
    900: "#832600",
  },
  GoldenHour: {
    0: "#FFFFF0",
    50: "#FFFBE0",
    100: "#FFF7C1",
    200: "#FFF3A3",
    300: "#FFEF84",
    400: "#FFEBA0",
    500: "#FFDD00",
    600: "#E6C600",
    700: "#CDAF00",
    800: "#B49800",
    900: "#9B8100",
  },
  MalignantMoss: {
    0: "#F0FFF0",
    50: "#E0FFE0",
    100: "#C0FFC0",
    200: "#A0FFA0",
    300: "#80FF80",
    400: "#60FF60",
    500: "#40C040",
    600: "#30A030",
    700: "#208020",
    800: "#106010",
    900: "#004000",
  },
  ObsidianWhisper: {
    0: "#F8F8F8",
    50: "#EFEFEF",
    100: "#DFDFDF",
    200: "#CFCFCF",
    300: "#BFBFBF",
    400: "#AFAFAF",
    500: "#808080",
    600: "#6A6A6A",
    700: "#545454",
    800: "#3E3E3E",
    900: "#282828",
  },
  neutral: {
    0: "#FFFFFF",
    50: "#F5F5F8",
    100: "#DCDCDF",
    200: "#AFAFB3",
    300: "#8E8E93",
    400: "#6D6D72",
    500: "#4B4B53",
    600: "#3B3B41",
    700: "#2B2B30",
    800: "#1B1B1E",
    900: "#0B0B0D",
  },
};

const commonSemanticColorsLight = {
  // Base Colors (Background, Stroke, Text, Icons)
  "background-void": primitives.neutral[800],
  "background-rich": primitives.neutral[600],
  "background-standard": primitives.neutral[200],
  "background-subtle": primitives.neutral[100],
  "background-bare": primitives.neutral[50],
  "background-pure": primitives.neutral[0],

  "stroke-void": primitives.neutral[700],
  "stroke-rich": primitives.neutral[300],
  "stroke-standard": primitives.neutral[200],
  "stroke-subtle": primitives.neutral[100],
  "stroke-pure": primitives.neutral[0],

  "text-void": primitives.neutral[800],
  "text-rich": primitives.neutral[700],
  "text-standard": primitives.neutral[500],
  "text-subtle": primitives.neutral[300],
  "text-bare": primitives.neutral[200],
  "text-pure": primitives.neutral[0],

  "icon-rich": primitives.neutral[700],
  "icon-standard": primitives.neutral[400],
  "icon-subtle": primitives.neutral[300],
  "icon-bare": primitives.neutral[100],
  "icon-pure": primitives.neutral[0],

  "static-white": primitives.neutral[0],
  "static-black": primitives.neutral[900],

  // General page and card backgrounds
  "surface-primary": primitives.neutral[0],
  "surface-secondary": primitives.neutral[50],
};

const commonSemanticColorsDark = {
  "background-void": primitives.neutral[50],
  "background-rich": primitives.neutral[200],
  "background-standard": primitives.neutral[600],
  "background-subtle": primitives.neutral[700],
  "background-bare": primitives.neutral[800],
  "background-pure": primitives.neutral[900],

  "stroke-void": primitives.neutral[100],
  "stroke-rich": primitives.neutral[600],
  "stroke-standard": primitives.neutral[700],
  "stroke-subtle": primitives.neutral[800],
  "stroke-pure": primitives.neutral[900],

  "text-void": primitives.neutral[0],
  "text-rich": primitives.neutral[100],
  "text-standard": primitives.neutral[400],
  "text-subtle": primitives.neutral[600],
  "text-bare": primitives.neutral[700],
  "text-pure": primitives.neutral[900],

  "icon-rich": primitives.neutral[100],
  "icon-standard": primitives.neutral[500],
  "icon-subtle": primitives.neutral[600],
  "icon-bare": primitives.neutral[800],
  "icon-pure": primitives.neutral[900],

  "static-white": primitives.neutral[900],
  "static-black": primitives.neutral[0],

  "surface-primary": primitives.neutral[900],
  "surface-secondary": primitives.neutral[800],
};

const buildBrand = (primaryColorScale: any, secondaryColorScale: any) => ({
  "brand-primary-bare": primaryColorScale[50],
  "brand-primary-subtle": primaryColorScale[100],
  "brand-primary-standard": primaryColorScale[200],
  "brand-primary-base": primaryColorScale[500],
  "brand-primary-rich": primaryColorScale[600],
  "brand-primary-void": primaryColorScale[700],
  "brand-primary-abyss": primaryColorScale[800],
  "brand-primary-nothingness": primaryColorScale[900],

  "brand-secondary-bare": secondaryColorScale[50],
  "brand-secondary-subtle": secondaryColorScale[100],
  "brand-secondary-standard": secondaryColorScale[200],
  "brand-secondary-base": secondaryColorScale[500],
  "brand-secondary-rich": secondaryColorScale[600],
  "brand-secondary-void": secondaryColorScale[700],
  "brand-secondary-gore": secondaryColorScale[800],
  "brand-secondary-viscera": secondaryColorScale[900],
});

// Theme-Specific Mappings
export const themes = {
  // Our default theme will be AbyssalDepths (navy) as primary, with EmberGlow (orange) as secondary.
  default: {
    light: {
      ...commonSemanticColorsLight,
      ...buildBrand(primitives.AbyssalDepths, primitives.EmberGlow),
    },
    dark: {
      ...commonSemanticColorsDark,
      ...buildBrand(primitives.AbyssalDepths, primitives.EmberGlow),
    },
  },
  ember: {
    light: {
      ...commonSemanticColorsLight,
      ...buildBrand(primitives.EmberGlow, primitives.ObsidianWhisper),
    },
    dark: {
      ...commonSemanticColorsDark,
      ...buildBrand(primitives.EmberGlow, primitives.ObsidianWhisper),
    },
  },
  abyssal: {
    light: {
      ...commonSemanticColorsLight,
      ...buildBrand(primitives.AbyssalDepths, primitives.ObsidianWhisper),
    },
    dark: {
      ...commonSemanticColorsDark,
      ...buildBrand(primitives.AbyssalDepths, primitives.ObsidianWhisper),
    },
  },
  moss: {
    light: {
      ...commonSemanticColorsLight,
      ...buildBrand(primitives.MalignantMoss, primitives.ObsidianWhisper),
    },
    dark: {
      ...commonSemanticColorsDark,
      ...buildBrand(primitives.MalignantMoss, primitives.ObsidianWhisper),
    },
  },
  crimson: {
    light: {
      ...commonSemanticColorsLight,
      ...buildBrand(primitives.CrimsonBloom, primitives.ObsidianWhisper),
    },
    dark: {
      ...commonSemanticColorsDark,
      ...buildBrand(primitives.CrimsonBloom, primitives.ObsidianWhisper),
    },
  },
  golden: {
    light: {
      ...commonSemanticColorsLight,
      ...buildBrand(primitives.GoldenHour, primitives.ObsidianWhisper),
    },
    dark: {
      ...commonSemanticColorsDark,
      ...buildBrand(primitives.GoldenHour, primitives.ObsidianWhisper),
    },
  },
};

module.exports = {
  primitives,
  themes,
};
