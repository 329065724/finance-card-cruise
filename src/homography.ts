export const solveHomography = (src: number[][], dst: number[][]): number[] => {
	const A: number[][] = [];
	const b: number[] = [];
	for (let i = 0; i < 4; i++) {
		const [x, y] = src[i];
		const [u, v] = dst[i];
		A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
		b.push(u);
		A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
		b.push(v);
	}
	for (let i = 0; i < 8; i++) {
		let pivot = i;
		for (let r = i + 1; r < 8; r++) {
			if (Math.abs(A[r][i]) > Math.abs(A[pivot][i])) {
				pivot = r;
			}
		}
		[A[i], A[pivot]] = [A[pivot], A[i]];
		[b[i], b[pivot]] = [b[pivot], b[i]];
		const d = A[i][i];
		for (let c = i; c < 8; c++) {
			A[i][c] /= d;
		}
		b[i] /= d;
		for (let r = 0; r < 8; r++) {
			if (r === i) {
				continue;
			}
			const f = A[r][i];
			if (f === 0) {
				continue;
			}
			for (let c = i; c < 8; c++) {
				A[r][c] -= f * A[i][c];
			}
			b[r] -= f * b[i];
		}
	}
	return [...b, 1];
};

export const matrix3d = (h: number[]): string => {
	const [h11, h12, h13, h21, h22, h23, h31, h32, h33] = h;
	return `matrix3d(${h11},${h21},0,${h31},${h12},${h22},0,${h32},0,0,1,0,${h13},${h23},0,${h33})`;
};
