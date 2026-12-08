import React from 'react';

export const FONT_STACK =
	"'Inter', 'Segoe UI', 'Helvetica Neue', Arial, 'PingFang SC', 'Microsoft YaHei', sans-serif";

const INK = '#1E1E1A';
const MUTED = '#9A9A96';
const SUB = '#B0B2B0';
const GREEN = '#82D60C';
const LINK = '#7CB518';
const TRACK = '#EDEFE9';
const LINE = '#E9E9E4';
const CARD_BG = '#FFFFFB';

const cardBase: React.CSSProperties = {
	boxSizing: 'border-box',
	background: CARD_BG,
	borderRadius: 26,
	boxShadow: '0 34px 90px rgba(0, 0, 0, 0.38)',
	fontFamily: FONT_STACK,
	color: INK,
};

const ViewAll: React.FC = () => (
	<div style={{fontSize: 15, fontWeight: 600, color: LINK}}>View All ›</div>
);

export const IncomeCard: React.FC = () => {
	const rows = [
		{name: 'Acme Corp', amount: '+$50,268', pct: 95},
		{name: 'Gamma LLC', amount: '+$41,631', pct: 79},
		{name: 'Beta Studio', amount: '+$34,572', pct: 66},
	];
	return (
		<div style={{...cardBase, width: 665, height: 334, padding: '19px 40px 22px 26px'}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
				<div style={{fontSize: 22, fontWeight: 700}}>Top Income Sources</div>
				<ViewAll />
			</div>
			{rows.map((r, i) => (
				<div key={r.name} style={{marginTop: i === 0 ? 20 : 8}}>
					<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
						<div style={{fontSize: 19, fontWeight: 500}}>{r.name}</div>
						<div style={{fontSize: 19, fontWeight: 600}}>{r.amount}</div>
					</div>
					<div style={{height: 8, borderRadius: 4, background: TRACK, marginTop: 11}}>
						<div
							style={{
								width: `${r.pct}%`,
								height: '100%',
								borderRadius: 4,
								background: GREEN,
							}}
						/>
					</div>
					<div style={{fontSize: 10, color: SUB, marginTop: 7}}>Total received</div>
				</div>
			))}
		</div>
	);
};

export const InvoiceCard: React.FC = () => {
	const cell: React.CSSProperties = {fontSize: 15, fontWeight: 500};
	const head: React.CSSProperties = {fontSize: 13, color: MUTED};
	return (
		<div style={{...cardBase, width: 700, height: 625, padding: '22px 40px 16px 36px'}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
				<div style={{fontSize: 26, fontWeight: 700}}>Rivera Creative</div>
				<div style={{textAlign: 'right'}}>
					<div style={{fontSize: 23, fontWeight: 700, letterSpacing: 0.5}}>INVOICE</div>
					<div style={{fontSize: 12, color: MUTED, marginTop: 8}}>
						INV-2025-001 <span style={{color: '#FF9A1E'}}>•</span> Pending
					</div>
				</div>
			</div>

			<div
				style={{
					marginTop: 33,
					background: '#F4F4F1',
					borderRadius: 8,
					padding: '24px 24px 22px',
					display: 'flex',
					gap: 120,
				}}
			>
				{[
					{
						label: 'Bill to',
						name: 'Acme Corp',
						lines: ['New York, NY', 'contact@acme.com'],
					},
					{
						label: 'From',
						name: 'Alex Rivera',
						lines: ['San Francisco, CA', 'alex@rivera.co'],
					},
				].map((c) => (
					<div key={c.label}>
						<div style={{fontSize: 12, color: MUTED}}>{c.label}</div>
						<div style={{fontSize: 15, fontWeight: 700, marginTop: 10}}>{c.name}</div>
						{c.lines.map((l) => (
							<div key={l} style={{fontSize: 14, marginTop: 9}}>
								{l}
							</div>
						))}
					</div>
				))}
			</div>

			<div style={{display: 'flex', gap: 120, marginTop: 33}}>
				{[
					{label: 'Issue date', value: '2025-06-01'},
					{label: 'Due date', value: '2025-06-30'},
				].map((d) => (
					<div key={d.label}>
						<div style={{fontSize: 12, color: MUTED}}>{d.label}</div>
						<div style={{fontSize: 15, marginTop: 12}}>{d.value}</div>
					</div>
				))}
			</div>

			<div
				style={{
					display: 'grid',
					gridTemplateColumns: '1fr 90px 120px 120px',
					marginTop: 44,
					paddingBottom: 12,
					borderBottom: `1px solid ${LINE}`,
				}}
			>
				<div style={head}>Description</div>
				<div style={{...head, textAlign: 'right'}}>Qty</div>
				<div style={{...head, textAlign: 'right'}}>Rate</div>
				<div style={{...head, textAlign: 'right'}}>Amount</div>
			</div>
			<div
				style={{
					display: 'grid',
					gridTemplateColumns: '1fr 90px 120px 120px',
					padding: '26px 0',
					borderBottom: `1px solid ${LINE}`,
				}}
			>
				<div style={{...cell, fontWeight: 600}}>Brand identity design</div>
				<div style={{...cell, textAlign: 'right'}}>1</div>
				<div style={{...cell, textAlign: 'right'}}>$3,500</div>
				<div style={{...cell, textAlign: 'right'}}>$3,500</div>
			</div>

			<div style={{marginTop: 22, display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
				{[
					{label: 'Subtotal', value: '$3,500', bold: false},
					{label: 'Tax (0%)', value: '$0', bold: false},
					{label: 'Total', value: '$3,500', bold: true},
				].map((t) => (
					<div
						key={t.label}
						style={{
							display: 'flex',
							gap: 40,
							marginTop: t.bold ? 16 : 14,
							fontSize: t.bold ? 19 : 14,
							fontWeight: t.bold ? 700 : 500,
						}}
					>
						<div style={{color: t.bold ? INK : MUTED}}>{t.label}</div>
						<div style={{minWidth: 62, textAlign: 'right'}}>{t.value}</div>
					</div>
				))}
			</div>
		</div>
	);
};

const TxIcon: React.FC<{kind: 'gear' | 'diamond' | 'globe' | 'spark' | 'dot'; bg: string; fg: string}> = ({
	kind,
	bg,
	fg,
}) => (
	<svg width={42} height={42} viewBox="0 0 42 42" style={{flexShrink: 0}}>
		<rect width={42} height={42} rx={11} fill={bg} />
		{kind === 'gear' && (
			<g stroke={fg} strokeWidth={2} fill="none" strokeLinecap="round">
				<circle cx={21} cy={21} r={5} />
				<path d="M21 12v3M21 27v3M12 21h3M27 21h3M14.6 14.6l2.1 2.1M25.3 25.3l2.1 2.1M14.6 27.4l2.1-2.1M25.3 16.7l2.1-2.1" />
			</g>
		)}
		{kind === 'diamond' && (
			<path d="M21 13l7 8-7 8-7-8z" stroke={fg} strokeWidth={2} fill="none" strokeLinejoin="round" />
		)}
		{kind === 'globe' && (
			<g stroke={fg} strokeWidth={2} fill="none">
				<circle cx={21} cy={21} r={8} />
				<path d="M13 21h16M21 13c3 3 3 13 0 16M21 13c-3 3-3 13 0 16" />
			</g>
		)}
		{kind === 'spark' && (
			<path
				d="M21 12l2.2 6.8L30 21l-6.8 2.2L21 30l-2.2-6.8L12 21l6.8-2.2z"
				stroke={fg}
				strokeWidth={2}
				fill="none"
				strokeLinejoin="round"
			/>
		)}
		{kind === 'dot' && (
			<g stroke={fg} strokeWidth={2} fill="none">
				<circle cx={21} cy={21} r={7.5} />
				<circle cx={21} cy={21} r={2} fill={fg} />
			</g>
		)}
	</svg>
);

export const TransactionsCard: React.FC = () => {
	const rows: {
		name: string;
		sub: string;
		amount: string;
		positive: boolean;
		kind: 'gear' | 'diamond' | 'globe' | 'spark' | 'dot';
		bg: string;
	}[] = [
		{name: 'Gamma LLC', sub: 'Technology', amount: '+$4,249', positive: true, kind: 'gear', bg: '#D6DDC9'},
		{name: 'Tools', sub: 'Subscriptions', amount: '-$143', positive: false, kind: 'diamond', bg: '#D6DDC9'},
		{name: 'Beta Studio', sub: 'Freelancing', amount: '+$1,956', positive: true, kind: 'globe', bg: '#D6DDC9'},
		{name: 'Marketing', sub: 'Advertising', amount: '-$381', positive: false, kind: 'spark', bg: '#F3D9DE'},
		{name: 'Acme Corp', sub: 'Consulting', amount: '+$4,757', positive: true, kind: 'dot', bg: '#D6DDC9'},
	];
	return (
		<div style={{...cardBase, width: 665, height: 554, padding: '19px 40px 20px 40px'}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
				<div style={{fontSize: 26, fontWeight: 700}}>Recent Transactions</div>
				<ViewAll />
			</div>
			{rows.map((r, i) => (
				<div
					key={r.name}
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: 18,
						padding: '18px 0',
						borderTop: i === 0 ? 'none' : `1px solid ${LINE}`,
						marginTop: i === 0 ? 23 : 0,
					}}
				>
					<TxIcon kind={r.kind} bg={r.bg} fg={r.positive ? '#5C6B4A' : '#B4657A'} />
					<div style={{flex: 1}}>
						<div style={{fontSize: 20, fontWeight: 500}}>{r.name}</div>
						<div style={{fontSize: 12, color: MUTED, marginTop: 6}}>{r.sub}</div>
					</div>
					<div
						style={{
							fontSize: 20,
							fontWeight: 600,
							color: r.positive ? '#323D36' : '#D9778A',
						}}
					>
						{r.amount}
					</div>
				</div>
			))}
		</div>
	);
};

export const DonutCard: React.FC = () => {
	const r = 48;
	const c = 2 * Math.PI * r;
	const segments = [
		{label: 'Marketing', amount: '$4,920', color: '#FF9A1E', share: 0.375},
		{label: 'Tools', amount: '$4,363', color: '#82D60C', share: 0.332},
		{label: 'Software', amount: '$3,988', color: '#3F72FD', share: 0.293},
	];
	let offset = 0;
	return (
		<div style={{...cardBase, width: 230, height: 272, padding: '18px 20px 16px', borderRadius: 22}}>
			<div style={{fontSize: 12, fontWeight: 700}}>Expense breakdown</div>
			<div style={{position: 'relative', width: 140, height: 140, margin: '8px auto 0'}}>
				<svg width={140} height={140} viewBox="0 0 140 140">
					<g transform="translate(70 70) rotate(-90)">
						<circle r={r} fill="none" stroke={TRACK} strokeWidth={20} />
						{segments.map((s) => {
							const dash = c * s.share;
							const el = (
								<circle
									key={s.label}
									r={r}
									fill="none"
									stroke={s.color}
									strokeWidth={20}
									strokeDasharray={`${dash} ${c - dash}`}
									strokeDashoffset={-offset}
								/>
							);
							offset += dash;
							return el;
						})}
					</g>
				</svg>
				<div
					style={{
						position: 'absolute',
						inset: 0,
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						justifyContent: 'center',
					}}
				>
					<div style={{fontSize: 8, color: MUTED}}>Total expenses</div>
					<div style={{fontSize: 19, fontWeight: 700, marginTop: 2}}>$13,271</div>
				</div>
			</div>
			{segments.map((s, i) => (
				<div
					key={s.label}
					style={{
						display: 'flex',
						alignItems: 'center',
						fontSize: 11,
						marginTop: i === 0 ? 10 : 6,
					}}
				>
					<div style={{width: 16, height: 7, borderRadius: 4, background: s.color}} />
					<div style={{marginLeft: 9}}>{s.label}</div>
					<div style={{marginLeft: 'auto', fontWeight: 600}}>{s.amount}</div>
				</div>
			))}
		</div>
	);
};

export const ExpenseCard: React.FC = () => (
	<div style={{...cardBase, width: 400, height: 250, padding: '30px 32px'}}>
		<div style={{fontSize: 13, fontWeight: 600, color: MUTED, letterSpacing: 1.6}}>
			EXPENSE CATEGORIES
		</div>
		<div style={{height: 46, borderRadius: 13, background: '#3A75FF', marginTop: 24, width: '78%'}} />
		<div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 26}}>
			<div style={{width: 11, height: 11, borderRadius: 6, background: '#3A75FF'}} />
			<div style={{fontSize: 15, fontWeight: 500}}>Software 50%</div>
		</div>
	</div>
);
