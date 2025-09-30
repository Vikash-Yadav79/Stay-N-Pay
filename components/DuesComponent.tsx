// import React, { useRef, useState } from 'react';
// import { View, Text, TouchableOpacity, Animated } from 'react-native';
// import { moderateScale } from 'react-native-size-matters';
// // import { FontFamily, theme } from './yourConstants'; // replace with actual path
// import createBasicStyles from 'styles';
// import { useTheme } from '@theme/themeContext';
// import FontFamily from '@assets/Fonts/FontFamily';
// import CustomLucideIcon from './CustomLucideIcon'; // replace with actual path
// import FastImage from '@d11/react-native-fast-image';
// import IMAGES from '@assets/images';

// const DuesComponent = (props: any) => {
//     const { navigation } = props;
//     const { theme, isDark } = useTheme();
//     const basicStyles = createBasicStyles(theme);


//     return (
//         <View style={{ borderWidth: 1, borderColor: isDark ? theme.pageBackgroundColor : '#00000017', backgroundColor: isDark ? theme.pageBackgroundColor : theme.white, borderRadius: 8, padding: moderateScale(10) }}>

//             <View style={{flexDirection: 'row', alignItems: 'center'}}>
//                 <View style={{width: '20%'}}>
//                     <FastImage source={IMAGES.DueIcon} style={{ width: moderateScale(50), height: moderateScale(50) }} resizeMode='cover' />
//                 </View>
//                 <View style={{width: '50%'}}>
//                     <Text style={{ fontSize: moderateScale(16), color: theme.black, fontFamily: FontFamily.PoppinsSemiBold, marginRight: moderateScale(5), marginBottom: -3 }}>Building Name</Text>
//                     <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsMedium, marginRight: moderateScale(5), marginBottom: -3 }}>Royal Apartment</Text>

//                 </View>
//                 <View style={{width: '30%'}}>
//                     <View style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: theme.themeColor, borderRadius: 100, height: moderateScale(35) }}>
//                         <Text style={{ fontSize: moderateScale(12), color: theme.white, fontFamily: FontFamily.PoppinsMedium, marginRight: moderateScale(5), marginBottom: -3 }}>Current</Text>
//                     </View>
//                 </View>
//             </View>

//             <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: moderateScale(20) }}>
//                 <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsSemiBold, marginRight: moderateScale(5), marginBottom: -3 }}>Unpaid Dues</Text>
//                 <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsMedium, marginRight: moderateScale(5), marginBottom: -3 }}>₹20,000</Text>
//             </View>

//             <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: moderateScale(10) }}>
//                 <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsSemiBold, marginRight: moderateScale(5), marginBottom: -3 }}>Today’s Collection</Text>
//                 <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsMedium, marginRight: moderateScale(5), marginBottom: -3 }}>₹40,000</Text>
//             </View>

//             <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: moderateScale(10) }}>
//                 <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsSemiBold, marginRight: moderateScale(5), marginBottom: -3 }}>June’s Collection</Text>
//                 <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsMedium, marginRight: moderateScale(5), marginBottom: -3 }}>₹10,00,000</Text>
//             </View>

//             <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: moderateScale(20) }}>
//                 <TouchableOpacity activeOpacity={0.7} style={{ width: '48%', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: theme.themeColor, borderRadius: 100, height: moderateScale(45) }}>
//                     <Text style={{ fontSize: moderateScale(12), color: theme.white, fontFamily: FontFamily.PoppinsMedium, marginRight: moderateScale(5), marginBottom: -3 }}>Dues report</Text>
//                     <CustomLucideIcon name='FileText' color={theme.white} size={moderateScale(18)} />
//                 </TouchableOpacity>
//                 <TouchableOpacity activeOpacity={0.7} style={{ width: '48%', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: theme.themeColor, borderRadius: 100, height: moderateScale(45) }}>
//                     <Text style={{ fontSize: moderateScale(12), color: theme.white, fontFamily: FontFamily.PoppinsMedium, marginRight: moderateScale(5), marginBottom: -3 }}>Collection report</Text>
//                     <CustomLucideIcon name='FileText' color={theme.white} size={moderateScale(18)} />
//                 </TouchableOpacity>
//             </View>
//         </View>
//     );
// };

// export default DuesComponent;


import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import createBasicStyles from 'styles';
import { useTheme } from '@theme/themeContext';
import FontFamily from '@assets/Fonts/FontFamily';
import CustomLucideIcon from './CustomLucideIcon';
import FastImage from '@d11/react-native-fast-image';
import IMAGES from '@assets/images';

const DuesComponent = (props: any) => {
    const { analyticData } = props;
    const { theme, isDark } = useTheme();
    const basicStyles = createBasicStyles(theme);

    return (
        <View style={{
            borderWidth: 1,
            borderColor: isDark ? theme.pageBackgroundColor : '#00000017',
            backgroundColor: isDark ? theme.pageBackgroundColor : theme.white,
            borderRadius: 8,
            padding: moderateScale(10),
            margin: moderateScale(10)
        }}>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: '20%' }}>
                    <FastImage source={IMAGES.DueIcon} style={{ width: moderateScale(50), height: moderateScale(50) }} resizeMode='cover' />
                </View>
                <View style={{ width: '50%' }}>
                    <Text style={{ fontSize: moderateScale(16), color: theme.black, fontFamily: FontFamily.PoppinsSemiBold, marginRight: moderateScale(5), marginBottom: -3 }}>
                        {analyticData?.property?.name || 'Building Name'}
                    </Text>
                    <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsMedium, marginRight: moderateScale(5), marginBottom: -3 }}>
                        {analyticData?.property?.city || 'City'}, {analyticData?.property?.state || 'State'}
                    </Text>
                </View>
                <View style={{ width: '30%' }}>
                    <View style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: theme.themeColor, borderRadius: 100, height: moderateScale(35) }}>
                        <Text style={{ fontSize: moderateScale(12), color: theme.white, fontFamily: FontFamily.PoppinsMedium, marginRight: moderateScale(5), marginBottom: -3 }}>Current</Text>
                    </View>
                </View>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: moderateScale(20) }}>
                <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsSemiBold, marginRight: moderateScale(5), marginBottom: -3 }}>Unpaid Dues</Text>
                <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsMedium, marginRight: moderateScale(5), marginBottom: -3 }}>
                    ₹{analyticData?.totalDues?.toLocaleString() || '0'}
                </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: moderateScale(10) }}>
                <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsSemiBold, marginRight: moderateScale(5), marginBottom: -3 }}>Today's Collection</Text>
                <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsMedium, marginRight: moderateScale(5), marginBottom: -3 }}>
                    ₹{analyticData?.todaysCollection?.toLocaleString() || '0'}
                </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: moderateScale(10) }}>
                <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsSemiBold, marginRight: moderateScale(5), marginBottom: -3 }}>Monthly Collection</Text>
                <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsMedium, marginRight: moderateScale(5), marginBottom: -3 }}>
                    ₹{analyticData?.currentMonthCollection?.toLocaleString() || '0'}
                </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: moderateScale(20) }}>
                <TouchableOpacity activeOpacity={0.7} style={{ width: '48%', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: theme.themeColor, borderRadius: 100, height: moderateScale(45) }}>
                    <Text style={{ fontSize: moderateScale(12), color: theme.white, fontFamily: FontFamily.PoppinsMedium, marginRight: moderateScale(5), marginBottom: -3 }}>Dues report</Text>
                    <CustomLucideIcon name='FileText' color={theme.white} size={moderateScale(18)} />
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.7} style={{ width: '48%', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: theme.themeColor, borderRadius: 100, height: moderateScale(45) }}>
                    <Text style={{ fontSize: moderateScale(12), color: theme.white, fontFamily: FontFamily.PoppinsMedium, marginRight: moderateScale(5), marginBottom: -3 }}>Collection report</Text>
                    <CustomLucideIcon name='FileText' color={theme.white} size={moderateScale(18)} />
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default DuesComponent;