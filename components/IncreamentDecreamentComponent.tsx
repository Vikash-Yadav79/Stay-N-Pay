import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Animated, ImageBackground, StyleSheet } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';
import createBasicStyles from 'styles';
import { useTheme } from '@theme/themeContext';
import FontFamily from '@assets/Fonts/FontFamily';
import FastImage from '@d11/react-native-fast-image';
import CustomLucideIcon from './CustomLucideIcon';

interface IncreamentDecreamentComponentProps {
    onIncrease?: any;
    onDecrease?: any;
    quantity?: any;
}
const IncreamentDecreamentComponent: React.FC<IncreamentDecreamentComponentProps> = ({ onIncrease, onDecrease, quantity }) => {

    const { theme, isDark } = useTheme();
    const basicStyles = createBasicStyles(theme);


    return (


        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', width: '100%' }}>
            <TouchableOpacity disabled={quantity > 0 ? false : true} onPress={onDecrease} activeOpacity={0.7} style={{ backgroundColor: quantity > 0 ? theme.themeRed : '#ff9999', width: moderateScale(25), height: moderateScale(moderateScale(25)), borderRadius: 100, marginRight: moderateScale(25), alignItems: 'center', justifyContent: 'center' }}>
                <CustomLucideIcon name='Minus' color={theme.white} size={moderateScale(18)} strokeWidth={4} />
            </TouchableOpacity>
            <View style={{ marginRight: moderateScale(25), backgroundColor: theme.white, borderWidth: 1, borderColor: "#00000033", borderStyle: 'dashed', borderRadius: 100, height: moderateScale(35), width: moderateScale(80), alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: moderateScale(14), color: theme.black, fontFamily: FontFamily.PoppinsMedium, marginBottom: -3  }}>{String(quantity)}</Text>
            </View>
            <TouchableOpacity onPress={onIncrease} activeOpacity={0.7} style={{ backgroundColor: '#00BA00', width: moderateScale(25), height: moderateScale(moderateScale(25)), borderRadius: 100, marginRight: moderateScale(25), alignItems: 'center', justifyContent: 'center' }}>
                <CustomLucideIcon name='Plus' color={theme.white} size={moderateScale(18)} strokeWidth={4} />
            </TouchableOpacity>
        </View>
    );
};

export default IncreamentDecreamentComponent;
