/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // Professional Airport Theme Colors
                'board': {
                    'dark': '#0B1120',      // Background utama
                    'navy': '#1A2332',      // Header & cards
                    'blue': '#2D3E50',      // Borders
                    'accent': '#3B82F6',    // Highlights
                },
                'flight': {
                    'scheduled': '#64748B', // Scheduled (abu-abu)
                    'boarding': '#10B981',  // Boarding (hijau)
                    'delayed': '#EF4444',   // Delayed (merah)
                    'departed': '#6366F1',  // Departed (ungu)
                    'cancelled': '#DC2626', // Cancelled (merah tua)
                    'landed': '#8B5CF6',    // Landed (purple)
                },
                'admin': {
                    'sidebar': '#1E293B',
                    'hover': '#334155',
                    'accent': '#0EA5E9',
                }
            },
            fontFamily: {
                'display': ['Orbitron', 'sans-serif'],     // Untuk board display
                'mono': ['JetBrains Mono', 'monospace'],   // Untuk flight numbers
                'sans': ['Inter', 'sans-serif'],           // Untuk admin UI
            },
            fontSize: {
                'board-xl': ['3.5rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
                'board-lg': ['2.5rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
                'board-md': ['1.75rem', { lineHeight: '1.4' }],
            },
            boxShadow: {
                'board': '0 4px 20px rgba(0, 0, 0, 0.5)',
                'card': '0 2px 10px rgba(0, 0, 0, 0.3)',
                'glow-blue': '0 0 20px rgba(59, 130, 246, 0.3)',
                'glow-green': '0 0 20px rgba(16, 185, 129, 0.3)',
                'glow-red': '0 0 20px rgba(239, 68, 68, 0.3)',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'slide-up': 'slideUp 0.5s ease-out',
                'fade-in': 'fadeIn 0.3s ease-in',
                'blink': 'blink 1.5s infinite',
            },
            keyframes: {
                slideUp: {
                    '0%': { transform: 'translateY(10px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                blink: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.3' },
                },
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
    ],
}
