'use client';

import { LIST_ITEMS } from '@/lib/constants';
import gsap from 'gsap';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

export default function List() {
	const containerRef = useRef(null);
	const imageContainerRef = useRef(null);
	const imagesRef = useRef([]);
	const itemsRef = useRef([]);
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
									{idx === 0 && <div className='separator'></div>}
									<div className='list__item-inner'>
										<div className='list__item-title'>{item.title}</div>
										<div className='list__item-artist'>{item.artist}</div>
									</div>
									<div className='separator'></div>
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
