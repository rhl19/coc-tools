import { createTheme, alpha } from '@mui/material/styles';

// --- Clash Color Palette ---
const colors = {
  // Brand
  clashPurple: '#1a0533', // Deep base
  clashDark: '#0d0015',   // Background
  clashGold: '#d4af37',   // Primary accent
  clashGoldLight: '#f4d03f',
  clashGoldDark: '#b8960c',
  clashElixir: '#c52695', // Secondary accent (Elixir Pink)
  clashElixirLight: '#e040ae',
  clashDarkElixir: '#2b2b2b', // Dark Elixir Black
  
  // UI Status
  success: '#4caf50',     // Green gem
  warning: '#ff9800',     // Upgrade timer orange
  error: '#f44336',       // Red alert
  info: '#2196f3',        // Clan blue

  // Text
  textPrimary: '#ffffff',
  textSecondary: 'rgba(255, 255, 255, 0.7)',
  textDisabled: 'rgba(255, 255, 255, 0.5)',

  // Surfaces
  surface: '#2d1b69',     // Card bg
  surfacePaper: '#1e0a3e', // Dialog bg
  divider: 'rgba(212, 175, 55, 0.12)', // Subtle gold divider
};

// --- Fonts ---
const fontFamilies = {
  heading: '"Orbitron", "Roboto", "Helvetica", "Arial", sans-serif',
  body: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  magic: '"Supercell Magic", "Orbitron", cursive',
};

// --- Theme Factory Function ---
export const getTheme = (mode = 'dark') => {
  // We force dark mode as the primary aesthetic, but structure supports toggle if needed later.
  // The 'light' mode would just be a lighter variant of the Clash theme (e.g., "Day Mode" village).
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode: 'dark', // Always dark base for Clash aesthetic
      primary: {
        main: colors.clashGold,
        light: colors.clashGoldLight,
        dark: colors.clashGoldDark,
        contrastText: '#000000',
      },
      secondary: {
        main: colors.clashElixir,
        light: colors.clashElixirLight,
        dark: '#8e1c6b',
        contrastText: '#ffffff',
      },
      background: {
        default: colors.clashDark,
        paper: colors.surfacePaper,
        glass: alpha(colors.surfacePaper, 0.7),
      },
      text: {
        primary: colors.textPrimary,
        secondary: colors.textSecondary,
        disabled: colors.textDisabled,
      },
      divider: colors.divider,
      error: { main: colors.error },
      warning: { main: colors.warning },
      info: { main: colors.info },
      success: { main: colors.success },
      action: {
        active: colors.clashGold,
        hover: alpha(colors.clashGold, 0.08),
        selected: alpha(colors.clashGold, 0.16),
        disabled: alpha(colors.textDisabled, 0.3),
        disabledBackground: alpha(colors.textDisabled, 0.12),
      },
    },
    typography: {
      fontFamily: fontFamilies.body,
      h1: { fontFamily: fontFamilies.heading, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase' },
      h2: { fontFamily: fontFamilies.heading, fontWeight: 700, letterSpacing: 1.2 },
      h3: { fontFamily: fontFamilies.heading, fontWeight: 600, letterSpacing: 1 },
      h4: { fontFamily: fontFamilies.heading, fontWeight: 600 },
      h5: { fontFamily: fontFamilies.heading, fontWeight: 500 },
      h6: { fontFamily: fontFamilies.heading, fontWeight: 500, letterSpacing: 0.5 },
      subtitle1: { fontFamily: fontFamilies.body, fontWeight: 500 },
      subtitle2: { fontFamily: fontFamilies.body, fontWeight: 500, letterSpacing: 0.5, textTransform: 'uppercase', color: colors.clashGold },
      body1: { fontFamily: fontFamilies.body, fontSize: '1rem' },
      body2: { fontFamily: fontFamilies.body, fontSize: '0.875rem', color: colors.textSecondary },
      button: { fontFamily: fontFamilies.heading, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 },
      caption: { fontFamily: fontFamilies.body, fontSize: '0.75rem', color: colors.textDisabled },
      overline: { fontFamily: fontFamilies.heading, fontSize: '0.75rem', letterSpacing: 1.5 },
    },
    shape: {
      borderRadius: 16, // Modern rounded corners
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            scrollbarColor: `${colors.clashGoldDark} ${colors.clashDark}`,
            '&::-webkit-scrollbar, & *::-webkit-scrollbar': {
              backgroundColor: 'transparent',
              width: 8,
              height: 8,
            },
            '&::-webkit-scrollbar-thumb, & *::-webkit-scrollbar-thumb': {
              borderRadius: 8,
              backgroundColor: alpha(colors.clashGold, 0.3),
              minHeight: 24,
            },
            '&::-webkit-scrollbar-thumb:focus, & *::-webkit-scrollbar-thumb:focus': {
              backgroundColor: alpha(colors.clashGold, 0.5),
            },
            '&::-webkit-scrollbar-thumb:active, & *::-webkit-scrollbar-thumb:active': {
              backgroundColor: alpha(colors.clashGold, 0.5),
            },
            '&::-webkit-scrollbar-corner, & *::-webkit-scrollbar-corner': {
              backgroundColor: 'transparent',
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: colors.surfacePaper,
            border: `1px solid ${alpha(colors.clashGold, 0.1)}`,
          },
          elevation1: {
            boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          },
          elevation8: {
            boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
            border: `1px solid ${alpha(colors.clashGold, 0.3)}`,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            padding: '10px 24px',
            boxShadow: 'none',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:active': {
              transform: 'scale(0.96)',
            },
          },
          containedPrimary: {
            background: `linear-gradient(180deg, ${colors.clashGoldLight} 0%, ${colors.clashGold} 100%)`,
            color: '#1a0533',
            border: `1px solid ${colors.clashGoldDark}`,
            boxShadow: '0 4px 0 #b8960c, 0 5px 10px rgba(0,0,0,0.4)',
            '&:hover': {
              background: `linear-gradient(180deg, #ffe066 0%, #f4d03f 100%)`,
              boxShadow: '0 4px 0 #b8960c, 0 5px 15px rgba(212, 175, 55, 0.4)',
            },
            '&:active': {
              boxShadow: '0 1px 0 #b8960c, inset 0 2px 5px rgba(0,0,0,0.2)',
              transform: 'translateY(3px)',
            },
          },
          containedSecondary: {
            background: `linear-gradient(180deg, ${colors.clashElixirLight} 0%, ${colors.clashElixir} 100%)`,
            color: '#ffffff',
            border: '1px solid #8e1c6b',
            boxShadow: '0 4px 0 #8e1c6b, 0 5px 10px rgba(0,0,0,0.4)',
            '&:hover': {
              background: `linear-gradient(180deg, #ff6bd6 0%, #e040ae 100%)`,
              boxShadow: '0 4px 0 #8e1c6b, 0 5px 15px rgba(197, 38, 149, 0.4)',
            },
            '&:active': {
              boxShadow: '0 1px 0 #8e1c6b, inset 0 2px 5px rgba(0,0,0,0.2)',
              transform: 'translateY(3px)',
            },
          },
          outlinedPrimary: {
            borderColor: colors.clashGold,
            color: colors.clashGold,
            borderWidth: 2,
            '&:hover': {
              borderWidth: 2,
              backgroundColor: alpha(colors.clashGold, 0.08),
              borderColor: colors.clashGoldLight,
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: alpha(colors.surface, 0.6),
            backdropFilter: 'blur(12px)',
            borderRadius: 16,
            border: `1px solid ${alpha(colors.clashGold, 0.15)}`,
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: alpha(colors.clashDark, 0.9),
            backdropFilter: 'blur(12px)',
            borderBottom: `1px solid ${alpha(colors.clashGold, 0.1)}`,
            boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          },
        },
      },
      MuiBottomNavigation: {
        styleOverrides: {
          root: {
            backgroundColor: alpha(colors.clashPurple, 0.95),
            backdropFilter: 'blur(10px)',
            borderTop: `1px solid ${alpha(colors.clashGold, 0.15)}`,
            height: 70,
          },
        },
      },
      MuiBottomNavigationAction: {
        styleOverrides: {
          root: {
            color: colors.textDisabled,
            '&.Mui-selected': {
              color: colors.clashGold,
            },
          },
          label: {
            fontFamily: fontFamilies.heading,
            fontSize: '0.7rem',
            '&.Mui-selected': {
              fontSize: '0.75rem',
            },
          },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            height: 10,
            borderRadius: 5,
            backgroundColor: alpha(colors.clashDark, 0.5),
            border: `1px solid ${alpha(colors.textDisabled, 0.1)}`,
          },
          bar: {
            borderRadius: 5,
            background: `linear-gradient(90deg, ${colors.clashGold} 0%, ${colors.clashGoldLight} 100%)`,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontFamily: fontFamilies.heading,
            fontWeight: 600,
            borderRadius: 8,
            border: `1px solid ${alpha(colors.clashGold, 0.2)}`,
          },
          filled: {
            backgroundColor: alpha(colors.clashGold, 0.1),
            color: colors.clashGold,
          },
          outlined: {
            borderColor: alpha(colors.clashGold, 0.3),
            color: colors.textSecondary,
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            backgroundColor: colors.surfacePaper,
            border: `2px solid ${colors.clashGold}`,
            boxShadow: `0 0 0 4px ${colors.clashDark}, 0 20px 50px rgba(0,0,0,0.8)`,
            borderRadius: 20,
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: colors.clashPurple,
            borderRight: `1px solid ${alpha(colors.clashGold, 0.2)}`,
          },
        },
      },
    },
  });
};

export default getTheme;
