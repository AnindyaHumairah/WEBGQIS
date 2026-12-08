interface ColorConfig {
  background: string;
  foreground: string;
}

interface SidebarConfig {
  background: string;
  foreground: string;
  primary: ColorConfig;
  accent: ColorConfig;
  border: string;
  ring: string;
}

interface MapSymbolConfig {
  tile: string;
  tileBorder: string;
  garduInduk: string;
  kit: string;
  kitMark: string;
  pltdRing: string;
  pltdFill: string;
  pltdMark: string;
  ebtFill: string;
  ebtOutline: string;
}

interface ThemeConfig {
  light: {
    background: string;
    foreground: string;
    card: ColorConfig;
    popover: ColorConfig;
    primary: ColorConfig;
    secondary: ColorConfig;
    muted: ColorConfig;
    accent: ColorConfig;
    destructive: ColorConfig;
    warning: ColorConfig;
    success: ColorConfig;
    info: ColorConfig;
    sidebar: SidebarConfig;
    mapSymbols: MapSymbolConfig;
    border: string;
    input: string;
    ring: string;
  };
  dark: {
    background: string;
    foreground: string;
    card: ColorConfig;
    popover: ColorConfig;
    primary: ColorConfig;
    secondary: ColorConfig;
    muted: ColorConfig;
    accent: ColorConfig;
    destructive: ColorConfig;
    warning: ColorConfig;
    success: ColorConfig;
    info: ColorConfig;
    sidebar: SidebarConfig;
    mapSymbols: MapSymbolConfig;
    border: string;
    input: string;
    ring: string;
  };
}

export const themeConfig: ThemeConfig = {
  light: {
    background: '#F2F8FC',
    foreground: '#102A43',
    card: {
      background: '#FFFFFF',
      foreground: '#102A43',
    },
    popover: {
      background: '#FFFFFF',
      foreground: '#102A43',
    },
    primary: {
      background: '#005EB8',
      foreground: '#FFFFFF',
    },
    secondary: {
      background: '#E5F1F9',
      foreground: '#123B59',
    },
    muted: {
      background: '#EAF1F6',
      foreground: '#53677A',
    },
    accent: {
      background: '#FFF1B8',
      foreground: '#523D00',
    },
    destructive: {
      background: '#B42318',
      foreground: '#FFFFFF',
    },
    warning: {
      background: '#FEF0C7',
      foreground: '#7A2E0E',
    },
    success: {
      background: '#DCFCE7',
      foreground: '#166534',
    },
    info: {
      background: '#DFF4FC',
      foreground: '#075985',
    },
    sidebar: {
      background: '#0B3A66',
      foreground: '#F5FAFF',
      primary: { background: '#2787CF', foreground: '#FFFFFF' },
      accent: { background: '#174F7D', foreground: '#FFFFFF' },
      border: 'rgba(245, 250, 255, 0.16)',
      ring: '#9BD5FF',
    },
    mapSymbols: {
      tile: '#D6E0EA',
      tileBorder: '#FFFFFF',
      garduInduk: '#F00000',
      kit: '#050505',
      kitMark: '#FFFFFF',
      pltdRing: '#0759D6',
      pltdFill: '#F00000',
      pltdMark: '#FFFFFF',
      ebtFill: '#39B54A',
      ebtOutline: '#101810',
    },
    border: 'rgba(16, 42, 67, 0.14)',
    input: 'rgba(16, 42, 67, 0.20)',
    ring: 'rgba(0, 94, 184, 0.42)',
  },
  dark: {
    background: '#0B1726',
    foreground: '#EAF3FA',
    card: {
      background: '#13263B',
      foreground: '#EAF3FA',
    },
    popover: {
      background: '#13263B',
      foreground: '#EAF3FA',
    },
    primary: {
      background: '#58A6E7',
      foreground: '#061B2E',
    },
    secondary: {
      background: '#1E3852',
      foreground: '#E5F2FF',
    },
    muted: {
      background: '#1A2D40',
      foreground: '#A8BBCD',
    },
    accent: {
      background: '#5A4715',
      foreground: '#FFE7A3',
    },
    destructive: {
      background: '#7F1D1D',
      foreground: '#FEE4E2',
    },
    warning: {
      background: '#594311',
      foreground: '#FFE7A1',
    },
    success: {
      background: '#123F2A',
      foreground: '#BBF7D0',
    },
    info: {
      background: '#123A50',
      foreground: '#B8EAFF',
    },
    sidebar: {
      background: '#081624',
      foreground: '#EAF3FA',
      primary: { background: '#58A6E7', foreground: '#061B2E' },
      accent: { background: '#183149', foreground: '#EAF3FA' },
      border: 'rgba(202, 224, 242, 0.14)',
      ring: '#8CC8F7',
    },
    mapSymbols: {
      tile: '#CBD5E1',
      tileBorder: '#FFFFFF',
      garduInduk: '#F00000',
      kit: '#050505',
      kitMark: '#FFFFFF',
      pltdRing: '#0759D6',
      pltdFill: '#F00000',
      pltdMark: '#FFFFFF',
      ebtFill: '#39B54A',
      ebtOutline: '#101810',
    },
    border: 'rgba(202, 224, 242, 0.16)',
    input: 'rgba(202, 224, 242, 0.22)',
    ring: 'rgba(88, 166, 231, 0.52)',
  },
};

type ThemeValues = ThemeConfig['light'];

export function getThemeCssVariables(theme: ThemeValues): Record<`--${string}`, string> {
  return {
    '--background': theme.background,
    '--foreground': theme.foreground,
    '--card': theme.card.background,
    '--card-foreground': theme.card.foreground,
    '--popover': theme.popover.background,
    '--popover-foreground': theme.popover.foreground,
    '--primary': theme.primary.background,
    '--primary-foreground': theme.primary.foreground,
    '--secondary': theme.secondary.background,
    '--secondary-foreground': theme.secondary.foreground,
    '--muted': theme.muted.background,
    '--muted-foreground': theme.muted.foreground,
    '--accent': theme.accent.background,
    '--accent-foreground': theme.accent.foreground,
    '--destructive': theme.destructive.background,
    '--destructive-foreground': theme.destructive.foreground,
    '--warning': theme.warning.background,
    '--warning-foreground': theme.warning.foreground,
    '--success': theme.success.background,
    '--success-foreground': theme.success.foreground,
    '--info': theme.info.background,
    '--info-foreground': theme.info.foreground,
    '--border': theme.border,
    '--input': theme.input,
    '--ring': theme.ring,
    '--sidebar': theme.sidebar.background,
    '--sidebar-foreground': theme.sidebar.foreground,
    '--sidebar-primary': theme.sidebar.primary.background,
    '--sidebar-primary-foreground': theme.sidebar.primary.foreground,
    '--sidebar-accent': theme.sidebar.accent.background,
    '--sidebar-accent-foreground': theme.sidebar.accent.foreground,
    '--sidebar-border': theme.sidebar.border,
    '--sidebar-ring': theme.sidebar.ring,
    '--map-symbol-tile': theme.mapSymbols.tile,
    '--map-symbol-tile-border': theme.mapSymbols.tileBorder,
    '--map-symbol-gi': theme.mapSymbols.garduInduk,
    '--map-symbol-kit': theme.mapSymbols.kit,
    '--map-symbol-kit-mark': theme.mapSymbols.kitMark,
    '--map-symbol-pltd-ring': theme.mapSymbols.pltdRing,
    '--map-symbol-pltd-fill': theme.mapSymbols.pltdFill,
    '--map-symbol-pltd-mark': theme.mapSymbols.pltdMark,
    '--map-symbol-ebt-fill': theme.mapSymbols.ebtFill,
    '--map-symbol-ebt-outline': theme.mapSymbols.ebtOutline,
    '--chart-1': theme.primary.background,
    '--chart-2': theme.info.background,
    '--chart-3': theme.success.background,
    '--chart-4': theme.warning.background,
    '--chart-5': theme.destructive.background,
  };
}
