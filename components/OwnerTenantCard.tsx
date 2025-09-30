import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Animated, Linking, Alert } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';
// import { FontFamily, theme } from './yourConstants'; // replace with actual path
import createBasicStyles from 'styles';
import { useTheme } from '@theme/themeContext';
import FontFamily from '@assets/Fonts/FontFamily';
import CustomLucideIcon from './CustomLucideIcon'; // replace with actual path
import FastImage from '@d11/react-native-fast-image';

const OwnerTenantCard = ({ onPress, onChatPress, tenant }) => {

    const { theme, isDark } = useTheme();
    const basicStyles = createBasicStyles(theme);


    return (
        <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
            <View style={{ marginTop: moderateScale(5), backgroundColor: isDark ? theme.background : theme.white, borderWidth: 1, borderColor: '#0000001A', borderRadius: 5, paddingVertical: moderateScale(8), paddingHorizontal: scale(5), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                {/* <View style={{ borderRadius: 100, width: moderateScale(40), height: moderateScale(40), backgroundColor: '#64C0F4', alignItems: 'center', justifyContent: 'center' }}>
                    <CustomLucideIcon name='User' color={theme.white} size={moderateScale(20)} />
                </View> */}
                <View
                    style={{
                        borderRadius: 100,
                        width: moderateScale(40),
                        height: moderateScale(40),
                        backgroundColor: '#64C0F4',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    {tenant?.user_id?.profile_picture_url ? (
                        <FastImage
                            source={{ uri: tenant.user_id.profile_picture_url }}
                            style={{
                                width: moderateScale(35),
                                height: moderateScale(35),
                                borderRadius: 100,
                            }}
                            resizeMode="cover"
                            onError={() => console.log('Error loading profile image')}
                        />
                    ) : (
                        <CustomLucideIcon name="User" color={theme.white} size={moderateScale(20)} />
                    )}
                </View>

                <View style={{ width: '55%' }}>
                    <Text style={{ fontSize: moderateScale(14), fontFamily: FontFamily.PoppinsSemiBold, color: theme.black, marginBottom: moderateScale(5) }}>{tenant?.user_id?.full_name}</Text>
                    <Text style={{ fontSize: moderateScale(11), fontFamily: FontFamily.PoppinsRegular, color: theme.subtitleColor }}>Rent : {tenant?.payment_info?.monthly_rent}/ Monthly</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

                    {/* <View style={{ borderRadius: 100, width: moderateScale(30), height: moderateScale(30), backgroundColor: '#FF832B1A', alignItems: 'center', justifyContent: 'center' }}>
                        <CustomLucideIcon name='Phone' size={moderateScale(18)} color={'#FF832B'} />
                    </View> */}

                    <TouchableOpacity
                        onPress={() => {
                            const phone = tenant?.user_id?.mob_no;
                            if (phone) {
                                Linking.openURL(`tel:${phone}`).catch(err => {
                                    Alert.alert('Error', 'Unable to make a call');
                                    console.log('Call error:', err);
                                });
                            } else {
                                Alert.alert('No Number', 'Phone number not available');
                            }
                        }}
                        activeOpacity={0.7}
                        style={{
                            borderRadius: 100,
                            width: moderateScale(30),
                            height: moderateScale(30),
                            backgroundColor: '#FF832B1A',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <CustomLucideIcon name="Phone" size={moderateScale(18)} color="#FF832B" />
                    </TouchableOpacity>
                    {/* 
                    <TouchableOpacity onPress={onChatPress} activeOpacity={0.7} style={{ borderRadius: 100, width: moderateScale(30), height: moderateScale(30), backgroundColor: '#00C9081A', alignItems: 'center', justifyContent: 'center', marginLeft: 5 }}>
                        <CustomLucideIcon name='MessageCircleMore' size={moderateScale(18)} color={'#00C908'} />
                    </TouchableOpacity>
                    <View style={{ borderRadius: 100, width: moderateScale(30), height: moderateScale(30), backgroundColor: '#64C0F41A', alignItems: 'center', justifyContent: 'center', marginLeft: 5 }}>
                        <CustomLucideIcon name='LayoutDashboard' size={moderateScale(18)} color={'#64C0F4'} />
                    </View> */}
                </View>
            </View>
        </TouchableOpacity>
    );
};

export default OwnerTenantCard;
