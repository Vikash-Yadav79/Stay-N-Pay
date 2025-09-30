import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Animated, ImageBackground, StyleSheet } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';
import createBasicStyles from 'styles';
import { useTheme } from '@theme/themeContext';
import FontFamily from '@assets/Fonts/FontFamily';
import FastImage from '@d11/react-native-fast-image';

interface ImageSelectionComponentProps {
    onPress?: (value: string) => void;
    iconDetails?: {
        label: string;
        value: string;
        backgroundColor: string;
        image: any;
    }[];
    selectedValue?: string | null;
}
const ImageSelectionComponent: React.FC<ImageSelectionComponentProps> = ({ onPress, iconDetails, selectedValue }) => {

    const { theme, isDark } = useTheme();
    const basicStyles = createBasicStyles(theme);


    return (
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start' }}>
            {iconDetails?.map((item, index) => {
                const isSelected = item.value === selectedValue;

                return (
                    <TouchableOpacity
                        key={index}
                        activeOpacity={0.7}
                        onPress={() => onPress?.(item.value)}
                        style={{
                            backgroundColor: item.backgroundColor,
                            borderWidth: 2,
                            borderColor: isSelected ? theme.themeRed : item.backgroundColor,
                            marginRight: moderateScale(15),
                            height: moderateScale(80),
                            width: moderateScale(80),
                            borderRadius: 100,
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <FastImage
                            source={item.image}
                            style={{
                                width: moderateScale(35),
                                height: moderateScale(35),
                            }}
                        />
                        <Text
                            style={{
                                fontSize: moderateScale(9),
                                color: theme.black,
                                fontFamily: FontFamily.PoppinsSemiBold,
                            }}
                        >
                            {item.label}
                        </Text>
                    </TouchableOpacity>
                );
            })}


        </View>
    );
};

export default ImageSelectionComponent;
