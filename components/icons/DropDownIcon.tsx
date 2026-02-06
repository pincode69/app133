import React from 'react';
import { Path, Svg } from 'react-native-svg';

export function DropDownIcon({isUp = false}: {isUp?: boolean}) {
    return (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {isUp ?
                (<Path d="M18 15L12 9L6 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>) :
                (<Path d="M6 9L12 15L18 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>)
            }
            
        </Svg>
    )
}