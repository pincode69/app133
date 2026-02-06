import React from 'react';
import { Path, Svg } from 'react-native-svg';

export function ChevronRightIcon({isLeft = false}: {isLeft?: boolean}) {
    return (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {!isLeft ? (
                <Path d="M9 18L15 12L9 6" stroke="#104EB3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            ) : (
                <Path d="M15 18L9 12L15 6" stroke="#104EB3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            )}
        </Svg>
    )
}