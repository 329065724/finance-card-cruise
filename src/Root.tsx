import React from 'react';
import {Composition} from 'remotion';
import {FinanceCardCruise} from './FinanceCardCruise';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="FinanceCardCruise"
				component={FinanceCardCruise}
				durationInFrames={360}
				fps={60}
				width={720}
				height={1280}
			/>
			<Composition
				id="FinanceCardCruise1080"
				component={FinanceCardCruise}
				durationInFrames={360}
				fps={60}
				width={1080}
				height={1920}
			/>
		</>
	);
};
