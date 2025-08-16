export const colors = {

        primary: {
            50: '#E8F5E8',
            100: '#C1E4C1',
            200: '#97D197',
            300: '#6DBE6D',
            400: '#4CAF4C',
            500: '#2E7D32', 
            600: '#2E7D32',
            700: '#1B5E20',
            800: '#1B5E20',
            900: '#0D4F0F'
          },

          secondary: {
            light: '#F5F5F5',
            lightHover: '#EEEEEE',
            lightActive: '#E0E0E0',
            normal: '#9E9E9E',
            normalHover: '#757575',
            normalActive: '#616161',
            dark: '#424242',
            darkHover: '#303030',
            darkActive: '#212121',
            darker: '#121212'
          },

          success: {
            50: '#E8F5E8',
            100: '#C8E6C9',
            200: '#A5D6A7',
            300: '#81C784',
            400: '#66BB6A',
            500: '#4CAF50',
            600: '#43A047',
            700: '#388E3C',
            800: '#2E7D32',
            900: '#1B5E20'
          },
          warning: {
            50: '#FFF8E1',
            100: '#FFECB3',
            200: '#FFE082',
            300: '#FFD54F',
            400: '#FFCA28',
            500: '#FFC107',
            600: '#FFB300',
            700: '#FFA000',
            800: '#FF8F00',
            900: '#FF6F00'
          },
          danger: {
            50: '#FFEBEE',
            100: '#FFCDD2',
            200: '#EF9A9A',
            300: '#E57373',
            400: '#EF5350',
            500: '#F44336',
            600: '#E53935',
            700: '#D32F2F',
            800: '#C62828',
            900: '#B71C1C'
          },
        
          neutrals: {
            50: '#FAFAFA',
            100: '#F5F5F5',
            200: '#EEEEEE',
            300: '#E0E0E0',
            400: '#BDBDBD',
            500: '#9E9E9E',
            600: '#757575',
            700: '#616161',
            800: '#424242',
            900: '#212121'
          },
    
          text: {
            primary: '#212121',
            secondary: '#757575',
            disabled: '#BDBDBD',
            hint: '#9E9E9E',
            white: '#FFFFFF'
          },
        
          // Backgrounds
          background: {
            default: '#FAFAFA',
            paper: '#FFFFFF',
            disabled: '#F5F5F5'
          }
        };
        
        export default {
          primary: colors.primary[500],
          secondary: colors.secondary.normal,
          success: colors.success[500],
          warning: colors.warning[500],
          danger: colors.danger[500],
          background: colors.background.default,
          white: '#FFFFFF',
          black: colors.neutrals[900],
          gray: colors.neutrals[500],
          lightGray: colors.neutrals[200],
          darkGray: colors.neutrals[700]
        };


