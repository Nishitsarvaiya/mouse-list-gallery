'use client';

import { LIST_ITEMS } from '@/lib/constants';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

export default function List() {
	const containerRef = useRef(null);
	const imageContainerRef = useRef(null);
	const imagesRef = useRef([]);
	const itemsRef = useRef([]);
	const titlesRef = useRef([]);
	const artistsRef = useRef([]);
	const separatorsRef = useRef([]);
	const zCount = useRef(0);
	const currIndex = useRef(0);

	const animate = (e) => {
		const container = containerRef.current;
		const imageContainer = imageContainerRef.current;
		const images = imagesRef.current;
		if (!container || !images) return;

		if (e.type === 'mouseenter') {
			gsap.to(imageContainer, {
				scale: 1,
				ease: 'expo.out',
				duration: 1,
			});
		}

		if (e.type === 'mouseleave') {
			gsap.to(imageContainer, {
				scale: 0,
				ease: 'expo.out',
				duration: 1,
			});
		}
		const rect = container.getBoundingClientRect();
		const y = e.clientY - rect.top - imageContainer.offsetHeight / 2;

		let x = e.clientX - rect.left - rect.width / 2;
		let normalizedX = x / (rect.width / 2);
		let scaledX = normalizedX * 100;
		let clampedX = Math.max(-100, Math.min(100, scaledX));

		gsap.to(imageContainer, {
			x: clampedX,
			y,
			ease: 'power3.out',
			duration: 1,
			force3D: true,
		});
	};

	const activeImageHandler = (idx) => {
		if (window.innerWidth < 992) return;
		zCount.current++;
		const image = imagesRef.current[idx];

		gsap.set(image, { css: { zIndex: zCount.current } });

		gsap.fromTo(
			image,
			{ clipPath: 'inset(100%)', scale: 2, filter: 'brightness(300%)' },
			{
				clipPath: 'inset(0%)',
				scale: 1,
				filter: 'brightness(100%)',
				duration: 1.6,
				ease: 'expo.out',
			}
		);
		currIndex.current = idx;
	};

	useEffect(() => {
		if (window.innerWidth < 992) return;
		const container = containerRef.current;
		if (!container) return;

		zCount.current = imagesRef.current.length;

		container.addEventListener('mouseenter', animate);
		container.addEventListener('mousemove', animate);
		container.addEventListener('mouseleave', animate);

		return () => {
			container.removeEventListener('mouseenter', animate);
			container.removeEventListener('mousemove', animate);
			container.removeEventListener('mouseleave', animate);
		};
	}, []);

	// Run text and separator animations on mount
	useEffect(() => {
		if (window.innerWidth < 992) return;
		gsap.registerPlugin(SplitText);

		const titleEls = titlesRef.current.filter(Boolean);
		const artistEls = artistsRef.current.filter(Boolean);
		const separatorEls = separatorsRef.current.filter(Boolean);

		const titleSplits = titleEls.map(
			(el) => el.__splitInstance || new SplitText(el, { type: 'words, chars', autoSplit: true, mask: 'words' })
		);
		titleEls.forEach((el, i) => {
			if (!el.__splitInstance) el.__splitInstance = titleSplits[i];
		});
		const artistSplits = artistEls.map(
			(el) => el.__splitInstance || new SplitText(el, { type: 'words, chars', autoSplit: true, mask: 'words' })
		);
		artistEls.forEach((el, i) => {
			if (!el.__splitInstance) el.__splitInstance = artistSplits[i];
		});

		const titleCharsArr = titleSplits.map((s) => s.chars);
		const artistCharsArr = artistSplits.map((s) => s.chars);

		titleCharsArr.forEach((chars) => gsap.set(chars, { yPercent: 100 }));
		artistCharsArr.forEach((chars) => gsap.set(chars, { yPercent: 100 }));
		gsap.set(separatorEls, { width: '0%' });

		const master = gsap.timeline({ defaults: { ease: 'expo.inOut' } });
		const itemStagger = 0.08;

		titleCharsArr.forEach((chars, idx) => {
			master.to(chars, { yPercent: 0, stagger: 0.016, duration: 2.4 }, idx * itemStagger);
			master.to(artistCharsArr[idx], { yPercent: 0, stagger: 0.016, duration: 2.4 }, idx * itemStagger + 0.05);
			master.to(separatorEls[idx], { width: '100%', duration: 2.4 }, idx * itemStagger);
		});
	}, []);

	return (
		<section className='list__section'>
			<div className='container'>
				<div className='list__wrapper' ref={containerRef}>
					<ul className='list'>
						{LIST_ITEMS.map((item, idx) => {
							return (
								<li
									key={item.id}
									className='list__item'
									ref={(ref) => (itemsRef.current[idx] = ref)}
									onMouseEnter={() => activeImageHandler(idx)}
								>
									{idx === 0 && (
										<div
											className='separator'
											ref={(ref) => (separatorsRef.current[0] = ref)}
										></div>
									)}
									<div className='list__item-inner'>
										<div className='list__item-title' ref={(ref) => (titlesRef.current[idx] = ref)}>
											{item.title}
										</div>
										<div
											className='list__item-artist'
											ref={(ref) => (artistsRef.current[idx] = ref)}
										>
											{item.artist}
										</div>
									</div>
									<div
										className='separator'
										ref={(ref) => (separatorsRef.current[idx + 1] = ref)}
									></div>
								</li>
							);
						})}
					</ul>
					<div className='images__wrapper' ref={imageContainerRef}>
						{LIST_ITEMS.map((item, idx) => {
							return (
								<div
									className='image'
									key={item.id}
									ref={(ref) => (imagesRef.current[idx] = ref)}
									style={{ zIndex: idx, clipPath: idx != zCount && 'inset(100%)' }}
								>
									<Image
										src={item.image}
										alt=''
										fill
										style={{ objectFit: 'cover', objectPosition: 'center' }}
									/>
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</section>
	);
}
