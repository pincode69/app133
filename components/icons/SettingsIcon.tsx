import React from 'react';
import { Path, Svg } from 'react-native-svg';

export function SettingsIcon({color = '#104EB3'}: {color?: string}) {
    return (
        <Svg width="4" height="12" viewBox="0 0 4 12" fill="none">
            <Path d="M2 2.00351V1.99453" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <Path d="M2 6.00449V5.9955" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <Path d="M2 10.0055V9.99648" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </Svg>
    )
}