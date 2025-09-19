import CustomEase from 'gsap/CustomEase';
import Header from './Header';
import { SplitText } from 'gsap/SplitText';
import gsap from 'gsap';
import { ReactLenis } from '@/lib/lenis';

gsap.registerPlugin(SplitText);

export default function MainLayout({ children }) {
	return (
		<ReactLenis root>
			<div className='site'>
				<Header />
				{children}
			</div>
		</ReactLenis>
	);
}
