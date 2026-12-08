import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {
	DonutCard,
	ExpenseCard,
	FONT_STACK,
	IncomeCard,
	InvoiceCard,
	TransactionsCard,
} from './cards';
import {matrix3d, solveHomography} from './homography';
import {
	CARD_SIZE,
	CardName,
	HEADLINES,
	Headline,
	KEYS,
	PILL,
	PoseName,
	Quad,
	QUADS,
} from './keyframes';

const ease = Easing.bezier(0.55, 0, 0.3, 1);
const BLUR_GAIN = 0.08;
const MAX_SIGMA = 30;

const CARD_NAMES: CardName[] = ['income', 'invoice', 'transactions', 'donut', 'expense'];

const CARDS: Record<CardName, React.FC> = {
	income: IncomeCard,
	invoice: InvoiceCard,
	transactions: TransactionsCard,
	donut: DonutCard,
	expense: ExpenseCard,
};

const ANCHOR: Record<PoseName, CardName> = {
	opening: 'invoice',
	income: 'income',
	invoice: 'invoice',
	transactions: 'transactions',
	overview: 'income',
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const lerpQuad = (a: Quad, b: Quad, t: number): Quad =>
	a.map((p, i) => [lerp(p[0], b[i][0], t), lerp(p[1], b[i][1], t)]);

const segmentAt = (frame: number) => {
	const f = Math.max(KEYS[0].frame, Math.min(KEYS[KEYS.length - 1].frame, frame));
	for (let i = 0; i < KEYS.length - 1; i++) {
		const a = KEYS[i];
		const b = KEYS[i + 1];
		if (f >= a.frame && f <= b.frame) {
			const raw = (f - a.frame) / (b.frame - a.frame);
			return {a: a.pose, b: b.pose, e: ease(raw)};
		}
	}
	const last = KEYS[KEYS.length - 1].pose;
	return {a: last, b: last, e: 0};
};

const quadAt = (card: CardName, frame: number): Quad => {
	const {a, b, e} = segmentAt(frame);
	return lerpQuad(QUADS[a][card], QUADS[b][card], e);
};

const velocityAt = (card: CardName, frame: number) => {
	const p = quadAt(card, frame + 0.5);
	const q = quadAt(card, frame - 0.5);
	let vx = 0;
	let vy = 0;
	for (let i = 0; i < 4; i++) {
		vx += p[i][0] - q[i][0];
		vy += p[i][1] - q[i][1];
	}
	return {vx: vx / 4, vy: vy / 4};
};

const sigmaAt = (card: CardName, frame: number) => {
	const {vx, vy} = velocityAt(card, frame);
	return Math.min(MAX_SIGMA, Math.hypot(vx, vy) * BLUR_GAIN);
};

const quadCenter = (q: Quad) => [
	(q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4,
	(q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4,
];

const quadSize = (q: Quad) => {
	const e = (i: number, j: number) => Math.hypot(q[i][0] - q[j][0], q[i][1] - q[j][1]);
	return (e(0, 1) + e(1, 2) + e(2, 3) + e(3, 0)) / 4;
};

const backgroundAt = (frame: number) => {
	const {a, b, e} = segmentAt(frame);
	const one = (pose: PoseName) => {
		const anchor = ANCHOR[pose];
		const q = QUADS[pose][anchor];
		const o = QUADS.overview[anchor];
		const c = quadCenter(q);
		const oc = quadCenter(o);
		const s = quadSize(q) / quadSize(o);
		return {
			s,
			tx: c[0] - 360 - s * (oc[0] - 360),
			ty: c[1] - 640 - s * (oc[1] - 640),
		};
	};
	const p = one(a);
	const q = one(b);
	return {s: lerp(p.s, q.s, e), tx: lerp(p.tx, q.tx, e), ty: lerp(p.ty, q.ty, e)};
};

const BACKGROUND_SIZE = 3600;

const Background: React.FC<{frame: number}> = ({frame}) => {
	const bg = backgroundAt(frame);
	return (
		<div
			style={{
				position: 'absolute',
				left: 360 - BACKGROUND_SIZE / 2,
				top: 640 - BACKGROUND_SIZE / 2,
				width: BACKGROUND_SIZE,
				height: BACKGROUND_SIZE,
				transformOrigin: `${BACKGROUND_SIZE / 2}px ${BACKGROUND_SIZE / 2}px`,
				transform: `translate(${bg.tx.toFixed(2)}px, ${bg.ty.toFixed(2)}px) scale(${bg.s.toFixed(4)})`,
				background: [
					'radial-gradient(1100px 1100px at 1400px 1200px, rgba(88, 162, 58, 0.62), rgba(88, 162, 58, 0) 72%)',
					'radial-gradient(1000px 1000px at 2250px 2350px, rgba(30, 98, 50, 0.5), rgba(30, 98, 50, 0) 70%)',
					'linear-gradient(180deg, #0A3A22 0%, #052E1E 55%, #032E1E 100%)',
				].join(', '),
			}}
		/>
	);
};

const BlurShell: React.FC<{id: string; vx: number; vy: number; children: React.ReactNode}> = ({
	id,
	vx,
	vy,
	children,
}) => {
	const sigma = Math.min(MAX_SIGMA, Math.hypot(vx, vy) * BLUR_GAIN);
	if (sigma < 0.6) {
		return <>{children}</>;
	}
	const theta = Math.atan2(vy, vx);
	return (
		<div
			style={{
				position: 'absolute',
				left: -440,
				top: -160,
				width: 1600,
				height: 1600,
				transformOrigin: '800px 800px',
				transform: `rotate(${theta.toFixed(4)}rad)`,
				filter: `url(#${id})`,
			}}
		>
			<div
				style={{
					position: 'absolute',
					left: 440,
					top: 160,
					width: 720,
					height: 1280,
					transformOrigin: '360px 640px',
					transform: `rotate(${(-theta).toFixed(4)}rad)`,
				}}
			>
				{children}
			</div>
		</div>
	);
};

const CardLayer: React.FC<{card: CardName; frame: number}> = ({card, frame}) => {
	const quad = quadAt(card, frame);
	const [w, h] = CARD_SIZE[card];
	const m = matrix3d(
		solveHomography(
			[
				[0, 0],
				[w, 0],
				[w, h],
				[0, h],
			],
			quad,
		),
	);
	const {vx, vy} = velocityAt(card, frame);
	const Comp = CARDS[card];
	return (
		<BlurShell id={`blur-${card}`} vx={vx} vy={vy}>
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 0,
					width: w,
					height: h,
					transformOrigin: '0 0',
					transform: m,
				}}
			>
				<Comp />
			</div>
		</BlurShell>
	);
};

const HeadlineLayer: React.FC<{h: Headline; frame: number}> = ({h, frame}) => {
	if (frame < h.start || frame > h.end) {
		return null;
	}
	const fadeOut = interpolate(frame, [h.end - 8, h.end], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	return (
		<div
			style={{
				position: 'absolute',
				left: h.cx,
				top: h.cy,
				transform: `translate(-50%, -50%) rotate(${h.rot}deg)`,
			}}
		>
			<div
				style={{
					display: 'flex',
					flexDirection: h.stacked ? 'column' : 'row',
					alignItems: 'center',
					gap: h.stacked ? 0 : h.size * 0.3,
					fontFamily: FONT_STACK,
					fontSize: h.size,
					fontWeight: 700,
					lineHeight: 1.15,
					letterSpacing: -0.6,
					color: '#DCFF8F',
					textShadow:
						'0 0 22px rgba(190, 255, 96, 0.65), 0 0 60px rgba(120, 220, 60, 0.45)',
					whiteSpace: 'nowrap',
					opacity: fadeOut,
				}}
			>
				{h.words.map((w, i) => {
					const at = h.start + i * 9;
					const opacity = interpolate(frame, [at, at + 8], [0, 1], {
						extrapolateLeft: 'clamp',
						extrapolateRight: 'clamp',
					});
					const lift = interpolate(frame, [at, at + 11], [14, 0], {
						extrapolateLeft: 'clamp',
						extrapolateRight: 'clamp',
					});
					const soften = interpolate(frame, [at, at + 12], [12, 0], {
						extrapolateLeft: 'clamp',
						extrapolateRight: 'clamp',
					});
					return (
						<span
							key={w}
							style={{
								opacity,
								transform: `translateY(${lift}px)`,
								filter: soften > 0.3 ? `blur(${soften.toFixed(2)}px)` : undefined,
							}}
						>
							{w}
						</span>
					);
				})}
			</div>
		</div>
	);
};

const PillLayer: React.FC<{frame: number}> = ({frame}) => {
	const last = PILL[PILL.length - 1];
	if (frame >= last.frame) {
		return null;
	}
	let a = PILL[0];
	let b = PILL[0];
	for (let i = 0; i < PILL.length - 1; i++) {
		if (frame >= PILL[i].frame && frame <= PILL[i + 1].frame) {
			a = PILL[i];
			b = PILL[i + 1];
			break;
		}
	}
	const t = b.frame === a.frame ? 0 : (frame - a.frame) / (b.frame - a.frame);
	const w = lerp(a.w, b.w, t);
	const h = lerp(a.h, b.h, t);
	return (
		<div
			style={{
				position: 'absolute',
				left: lerp(a.x, b.x, t) - w / 2,
				top: lerp(a.y, b.y, t) - h / 2,
				width: w,
				height: h,
				borderRadius: h / 2,
				background: 'linear-gradient(90deg, #E9FF8A 0%, #D4F56E 100%)',
				boxShadow: '0 0 26px rgba(205, 255, 110, 0.85), 0 0 60px rgba(150, 235, 70, 0.45)',
				transform: `rotate(${lerp(a.rot, b.rot, t)}deg)`,
				opacity: lerp(a.opacity, b.opacity, t),
			}}
		/>
	);
};

export const FinanceCardCruise: React.FC = () => {
	const frame = useCurrentFrame();
	const {height} = useVideoConfig();
	const scale = height / 1280;

	return (
		<AbsoluteFill style={{backgroundColor: '#032E1E'}}>
			<svg width={0} height={0} style={{position: 'absolute'}}>
				{CARD_NAMES.map((c) => (
					<filter key={c} id={`blur-${c}`} x="-20%" y="-20%" width="140%" height="140%">
						<feGaussianBlur stdDeviation={`${sigmaAt(c, frame).toFixed(2)} 0`} />
					</filter>
				))}
			</svg>
			<AbsoluteFill
				style={{
					width: 720,
					height: 1280,
					transform: `scale(${scale})`,
					transformOrigin: '0 0',
					overflow: 'hidden',
				}}
			>
				<Background frame={frame} />
				{PILL.length > 0 ? <PillLayer frame={frame} /> : null}
				{CARD_NAMES.map((c) => (
					<CardLayer key={c} card={c} frame={frame} />
				))}
				{HEADLINES.map((h) => (
					<HeadlineLayer key={h.words.join(' ')} h={h} frame={frame} />
				))}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
