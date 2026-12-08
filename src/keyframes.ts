export type CardName = 'income' | 'invoice' | 'transactions' | 'donut' | 'expense';
export type PoseName = 'opening' | 'income' | 'invoice' | 'transactions' | 'overview';
export type Quad = [number, number][];

export const CARD_SIZE: Record<CardName, [number, number]> = {
	income: [665, 334],
	invoice: [700, 625],
	transactions: [665, 554],
	donut: [230, 272],
	expense: [400, 250],
};

export const KEYS: {frame: number; pose: PoseName}[] = [
	{frame: 0, pose: 'opening'},
	{frame: 30, pose: 'opening'},
	{frame: 71, pose: 'income'},
	{frame: 112, pose: 'income'},
	{frame: 146, pose: 'invoice'},
	{frame: 181, pose: 'invoice'},
	{frame: 216, pose: 'transactions'},
	{frame: 247, pose: 'transactions'},
	{frame: 286, pose: 'overview'},
	{frame: 359, pose: 'overview'},
];

export const QUADS: Record<PoseName, Record<CardName, Quad>> = {
	opening: {
		income: [[300.0, 155.0], [694.0, 180.0], [699.0, 386.0], [297.0, 373.0]],
		invoice: [[333.0, 799.0], [651.0, 739.0], [650.0, 1009.0], [359.0, 1091.0]],
		transactions: [[-179.0, 767.0], [171.0, 759.0], [212.0, 1051.0], [-179.0, 1085.0]],
		donut: [[-168.0, 131.0], [49.0, 183.0], [38.0, 385.0], [-168.0, 473.0]],
		expense: [[662.4, 467.2], [825.6, 464.5], [807.7, 590.2], [653.1, 600.4]],
	},
	income: {
		income: [[35.0, 466.0], [668.0, 434.0], [670.0, 811.0], [37.0, 799.0]],
		invoice: [[118.9, 1810.7], [671.0, 1814.0], [650.9, 2340.4], [126.8, 2330.7]],
		transactions: [[-920.2, 1574.9], [-374.2, 1575.6], [-351.1, 2082.9], [-871.5, 2075.8]],
		donut: [[-621.0, 599.7], [-368.7, 595.0], [-352.8, 956.1], [-597.3, 958.5]],
		expense: [[666.0, 984.0], [973.0, 913.0], [973.0, 1225.0], [650.0, 1176.0]],
	},
	invoice: {
		income: [[-94.1, -1116.3], [553.2, -930.6], [555.9, -615.9], [-94.4, -756.2]],
		invoice: [[-5.0, 311.6], [623.0, 346.0], [628.0, 907.0], [-5.0, 953.7]],
		transactions: [[-1752.1, -111.9], [-726.4, -10.4], [-730.6, 647.4], [-1768.6, 670.1]],
		donut: [[-1008.6, -1220.4], [-623.7, -1118.4], [-626.0, -734.5], [-1013.4, -809.7]],
		expense: [[658.4, -395.6], [953.6, -339.9], [956.2, -133.3], [660.3, -174.3]],
	},
	transactions: {
		income: [[720.1, -257.5], [1148.4, -237.2], [1236.2, -64.6], [788.5, -76.6]],
		invoice: [[1100.0, 567.4], [1581.4, 552.5], [1816.3, 1006.3], [1290.5, 1054.6]],
		transactions: [[26.0, 403.0], [625.0, 326.0], [667.0, 863.0], [52.0, 884.0]],
		donut: [[234.0, -100.0], [441.0, -95.0], [436.0, 153.0], [229.0, 142.0]],
		expense: [[1367.5, 52.8], [1601.1, 57.0], [1677.8, 190.0], [1437.4, 189.8]],
	},
	overview: {
		income: [[317.0, 281.0], [625.0, 267.0], [634.0, 429.0], [311.0, 436.0]],
		invoice: [[348.0, 790.0], [659.0, 784.0], [654.0, 1056.0], [348.0, 1068.0]],
		transactions: [[-148.0, 682.0], [164.0, 690.0], [173.0, 950.0], [-148.0, 933.0]],
		donut: [[52.0, 324.0], [184.0, 325.0], [170.0, 483.0], [36.0, 480.0]],
		expense: [[636.0, 494.0], [812.0, 474.0], [812.0, 611.0], [636.0, 604.0]],
	},
};

export type Headline = {
	words: string[];
	start: number;
	end: number;
	cx: number;
	cy: number;
	rot: number;
	size: number;
	stacked?: boolean;
};

export const HEADLINES: Headline[] = [
	{words: ['Track', 'Income'], start: 56, end: 120, cx: 336, cy: 366, rot: -2.9, size: 60},
	{words: ['Manage', 'Invoices'], start: 140, end: 188, cx: 323, cy: 247, rot: 3, size: 58},
	{words: ['Organize', 'Transactions'], start: 216, end: 254, cx: 315, cy: 290, rot: -8.6, size: 56},
	{
		words: ['Understand', 'Business'],
		start: 262,
		end: 400,
		cx: 350,
		cy: 624,
		rot: 0,
		size: 52,
		stacked: true,
	},
];

export type PillKey = {frame: number; x: number; y: number; w: number; h: number; rot: number; opacity: number};

export const PILL: PillKey[] = [
	{frame: 0, x: 127, y: 413, w: 87, h: 41, rot: 10, opacity: 1},
	{frame: 15, x: 232, y: 454, w: 88, h: 56, rot: 25, opacity: 1},
	{frame: 30, x: 303, y: 497, w: 87, h: 64, rot: 35, opacity: 1},
	{frame: 45, x: 308, y: 536, w: 95, h: 64, rot: 35, opacity: 1},
	{frame: 56, x: 580, y: 239, w: 62, h: 44, rot: -25, opacity: 1},
	{frame: 65, x: 589, y: 272, w: 61, h: 44, rot: -25, opacity: 0.9},
	{frame: 80, x: 560, y: 310, w: 60, h: 30, rot: -20, opacity: 0.45},
	{frame: 95, x: 545, y: 330, w: 55, h: 26, rot: -18, opacity: 0},
];
