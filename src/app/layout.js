import { Hanken_Grotesk } from 'next/font/google';
import './globals.scss';
import MainLayout from '@/components/MainLayout';

const grotesk = Hanken_Grotesk({
	variable: '--font-grotesk',
	subsets: ['latin'],
});

export const metadata = {
	title: 'Mouse Hover Gallery –  GSAP Image Reveal Interaction',
	description:
		'A smooth mouse-follow gallery with fluid-feel interactions. GSAP-powered image reveals, clip-path transitions, and inertia-based parallax create an immersive hover experience.',
	keywords: [
		'mouse hover gallery',
		'GSAP animation',
		'hover effect',
		'parallax hover',
		'clip-path reveal',
		'Next.js gallery',
		'cursor follow image',
		'UI interactions',
		'web animation',
		'Illenium gallery',
	],
	authors: [{ name: 'Nishit Sarvaiiya', url: 'https://nishitsarvaiiya.com' }],
	creator: 'Nishit Sarvaiiya',
	publisher: 'Nishit Sarvaiiya',
	category: 'portfolio',
	openGraph: {
		title: 'Mouse Hover Gallery – GSAP Image Reveal Interaction',
		description:
			'A smooth mouse-follow gallery with fluid-feel interactions. GSAP-powered image reveals, clip-path transitions, and inertia-based parallax create an immersive hover experience.',
		type: 'website',
		siteName: 'Mouse Hover Gallery',
		images: [
			{
				url: '/images/alive.webp',
				width: 1200,
				height: 1600,
				alt: 'Mouse-follow image reveal using GSAP',
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Mouse Hover Gallery – GSAP Image Reveal Interaction',
		description:
			'A smooth mouse-follow gallery with fluid-feel interactions. GSAP-powered image reveals, clip-path transitions, and inertia-based parallax create an immersive hover experience.',
		images: ['/images/alive.webp'],
		creator: '@nishitsarvaiiya',
	},
	robots: { index: true, follow: true },
	alternates: { canonical: '/' },
};

export default function RootLayout({ children }) {
	return (
		<html lang='en'>
			<body className={`${grotesk.variable} ${grotesk.className}`}>
				<MainLayout>{children}</MainLayout>
			</body>
		</html>
	);
}
