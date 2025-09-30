// import React, { useRef, useState } from 'react';
// import { View, Text, TouchableOpacity, Animated, ImageBackground, StyleSheet } from 'react-native';
// import { moderateScale, scale } from 'react-native-size-matters';
// // import { FontFamily, theme } from './yourConstants'; // replace with actual path
// import createBasicStyles from 'styles';
// import { useTheme } from '@theme/themeContext';
// import FontFamily from '@assets/Fonts/FontFamily';
// import CustomLucideIcon from './CustomLucideIcon'; // replace with actual path
// import FastImage from '@d11/react-native-fast-image';
// import IMAGES from '@assets/images';
// import CustomButton from './CustomButton';

// interface ElectricityBillComponentProps {
//     onPress?: any;
//     onChatPress?: any;
// }

// const ElectricityBillComponent: React.FC<ElectricityBillComponentProps> = ({ onPress, onChatPress }) => {

//     const { theme, isDark } = useTheme();
//     const basicStyles = createBasicStyles(theme);


//     return (
//         <View style={{ marginTop: moderateScale(5), backgroundColor: isDark ? theme.background : theme.white, borderWidth: 1, borderColor: '#0000001A', borderRadius: 12, paddingVertical: moderateScale(8), paddingHorizontal: scale(5) }}>
//             <View style={{ marginTop: moderateScale(5), backgroundColor: '#7AB0471A', borderWidth: 1, borderColor: '#7AB0474D', borderRadius: 5, paddingVertical: moderateScale(8), paddingHorizontal: scale(5), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
//                 <View style={{ borderRadius: 100, width: moderateScale(40), height: moderateScale(40), backgroundColor: '#64C0F4', alignItems: 'center', justifyContent: 'center' }}>
//                     <CustomLucideIcon name='User' color={theme.white} size={moderateScale(20)} />
//                 </View>
//                 <View style={{ width: '55%' }}>
//                     <Text style={{ fontSize: moderateScale(14), fontFamily: FontFamily.PoppinsSemiBold, color: theme.black, marginBottom: moderateScale(5) }}>Amith jack</Text>
//                     <Text style={{ fontSize: moderateScale(11), fontFamily: FontFamily.PoppinsRegular, color: theme.subtitleColor }}>{'+91 9123456780'}</Text>
//                 </View>

//                 <View style={{ alignItems: 'flex-end'}}>
//                 <Text style={{ fontSize: moderateScale(14), fontFamily: FontFamily.PoppinsSemiBold, color: theme.black }}>A-203</Text>

//                 <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

//                     <View style={{ borderRadius: 100, width: moderateScale(30), height: moderateScale(30), backgroundColor: '#FF832B1A', alignItems: 'center', justifyContent: 'center' }}>
//                         <CustomLucideIcon name='Phone' size={moderateScale(18)} color={'#FF832B'} />
//                     </View>
//                     <TouchableOpacity onPress={onChatPress} activeOpacity={0.7} style={{ borderRadius: 100, width: moderateScale(30), height: moderateScale(30), backgroundColor: '#00C9081A', alignItems: 'center', justifyContent: 'center', marginLeft: 5 }}>
//                         <CustomLucideIcon name='MessageCircleMore' size={moderateScale(18)} color={'#00C908'} />
//                     </TouchableOpacity>
//                 </View>
//                 </View>
//             </View>

//             <Text style={{ fontSize: moderateScale(14), fontFamily: FontFamily.PoppinsSemiBold, color: theme.themeColor, marginBottom: moderateScale(5), marginTop: moderateScale(15) }}>June’s rent payment</Text>

//             <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
//                 <Text style={{ fontSize: moderateScale(14), fontFamily: FontFamily.PoppinsSemiBold, color: theme.black, marginBottom: moderateScale(5) }}>Electricity Bill</Text>
//                 <Text style={{ fontSize: moderateScale(14), fontFamily: FontFamily.PoppinsMedium, color: theme.subtitleColor, marginBottom: moderateScale(5) }}>₹5000</Text>
//             </View>
//             <View style={{ height: 1.5, backgroundColor: theme.borderColor2, width: '100%' }} />

//             <View>
//                 <CustomButton
//                     text={'Pay to Power Station'}
//                     backgroundColor={theme.themeColor}
//                     onPress={onPress}
//                     height={moderateScale(45)}
//                     style={{ alignSelf: 'center', marginTop: moderateScale(15), borderRadius: moderateScale(100), }}
//                 />
//             </View>
//         </View>
//     );
// };

// export default ElectricityBillComponent;



import React, { useRef, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated, ImageBackground, StyleSheet } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';
import createBasicStyles from 'styles';
import { useTheme } from '@theme/themeContext';
import FontFamily from '@assets/Fonts/FontFamily';
import CustomLucideIcon from './CustomLucideIcon';
import FastImage from '@d11/react-native-fast-image';
import IMAGES from '@assets/images';
import CustomButton from './CustomButton';
import { apiRequest } from '@services/ApiServices';
import { ApiURL } from '@services/ApiConstants';

interface ElectricityBillComponentProps {
    onPress?: any;
    onChatPress?: any;
}

interface TenantProfileData {
    property_id?: {
        owner_name: string;
        owner_phone: string;
    };
    room_id?: string;
    electricity_info?: {
        unit_cost_electricity: number;
        current_unit: number;
    };
    month?: number;
    user_id?: {
        full_name: string;
        mob_no: string;
    };
}

const ElectricityBillComponent: React.FC<ElectricityBillComponentProps> = ({ onPress, onChatPress }) => {
    const { theme, isDark } = useTheme();
    const basicStyles = createBasicStyles(theme);
    const [tenantData, setTenantData] = useState<TenantProfileData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            setLoading(true);
            const res: any = await apiRequest(`${ApiURL.getTenantProfile}`, 'GET', null, true, false);
            
            if (!res?.error && res.data) {
                setTenantData(res.data);
            } else {
                console.log('Error fetching profile:', res?.message);
            }
        } catch (err) {
            console.log('Fetch Profile Error:', err);
        } finally {
            setLoading(false);
        }
    };

    // Format currency values
    const formatCurrency = (amount: number | undefined) => {
        if (amount === undefined) return '₹0';
        return `₹${amount.toLocaleString('en-IN')}`;
    };

    // Format phone number
    const formatPhoneNumber = (phone: string | undefined) => {
        if (!phone) return 'N/A';
        // Remove any non-digit characters and format
        const cleaned = phone.replace(/\D/g, '');
        if (cleaned.length === 10) {
            return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
        }
        return phone;
    };

    // Get month name from timestamp
    const getMonthName = (timestamp: number | undefined) => {
        if (!timestamp) return '';
        const date = new Date(timestamp);
        return date.toLocaleString('default', { month: 'long' });
    };

    // Calculate electricity bill
    const calculateElectricityBill = () => {
        if (!tenantData?.electricity_info) return 0;
        
        const { unit_cost_electricity, current_unit } = tenantData.electricity_info;
        return unit_cost_electricity * current_unit;
    };

    if (loading) {
        return (
            <View style={{ 
                marginTop: moderateScale(5), 
                backgroundColor: isDark ? theme.background : theme.white, 
                borderWidth: 1, 
                borderColor: '#0000001A', 
                borderRadius: 12, 
                paddingVertical: moderateScale(8), 
                paddingHorizontal: scale(5),
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: moderateScale(200)
            }}>
                <Text style={{ color: theme.textColor }}>Loading electricity bill information...</Text>
            </View>
        );
    }

    const electricityBill = calculateElectricityBill();

    return (
        <View style={{ marginTop: moderateScale(5), backgroundColor: isDark ? theme.background : theme.white, borderWidth: 1, borderColor: '#0000001A', borderRadius: 12, paddingVertical: moderateScale(8), paddingHorizontal: scale(5) }}>
            <View style={{ marginTop: moderateScale(5), backgroundColor: '#7AB0471A', borderWidth: 1, borderColor: '#7AB0474D', borderRadius: 5, paddingVertical: moderateScale(8), paddingHorizontal: scale(5), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                <View style={{ borderRadius: 100, width: moderateScale(40), height: moderateScale(40), backgroundColor: '#64C0F4', alignItems: 'center', justifyContent: 'center' }}>
                    <CustomLucideIcon name='User' color={theme.white} size={moderateScale(20)} />
                </View>
                <View style={{ width: '55%' }}>
                    <Text style={{ fontSize: moderateScale(14), fontFamily: FontFamily.PoppinsSemiBold, color: theme.black, marginBottom: moderateScale(5) }}>
                        {tenantData?.property_id?.owner_name || 'Ramesh Kumar'}
                    </Text>
                    <Text style={{ fontSize: moderateScale(11), fontFamily: FontFamily.PoppinsRegular, color: theme.subtitleColor }}>
                        {formatPhoneNumber(tenantData?.property_id?.owner_phone || '+91-9876543210')}
                    </Text>
                </View>

                <View style={{ alignItems: 'flex-end'}}>
                    {/* <Text style={{ fontSize: moderateScale(14), fontFamily: FontFamily.PoppinsSemiBold, color: theme.black }}>
                        {tenantData?.room_id || 'A-203'}
                    </Text> */}

                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <View style={{ borderRadius: 100, width: moderateScale(30), height: moderateScale(30), backgroundColor: '#FF832B1A', alignItems: 'center', justifyContent: 'center' }}>
                            <CustomLucideIcon name='Phone' size={moderateScale(18)} color={'#FF832B'} />
                        </View>
                        <TouchableOpacity onPress={onChatPress} activeOpacity={0.7} style={{ borderRadius: 100, width: moderateScale(30), height: moderateScale(30), backgroundColor: '#00C9081A', alignItems: 'center', justifyContent: 'center', marginLeft: 5 }}>
                            <CustomLucideIcon name='MessageCircleMore' size={moderateScale(18)} color={'#00C908'} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            <Text style={{ fontSize: moderateScale(14), fontFamily: FontFamily.PoppinsSemiBold, color: theme.themeColor, marginBottom: moderateScale(5), marginTop: moderateScale(15) }}>
                {getMonthName(tenantData?.month)}'s Electricity Bill
            </Text>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                <Text style={{ fontSize: moderateScale(14), fontFamily: FontFamily.PoppinsSemiBold, color: theme.black, marginBottom: moderateScale(5) }}>Electricity Bill</Text>
                <Text style={{ fontSize: moderateScale(14), fontFamily: FontFamily.PoppinsMedium, color: theme.subtitleColor, marginBottom: moderateScale(5) }}>
                    {formatCurrency(electricityBill)}
                </Text>
            </View>

            {tenantData?.electricity_info && (
                <View style={{ marginTop: moderateScale(5) }}>
                    <Text style={{ fontSize: moderateScale(12), fontFamily: FontFamily.PoppinsRegular, color: theme.subtitleColor }}>
                        {tenantData.electricity_info.current_unit} units × ₹{tenantData.electricity_info.unit_cost_electricity}/unit
                    </Text>
                </View>
            )}

            <View style={{ height: 1.5, backgroundColor: theme.borderColor2, width: '100%', marginTop: moderateScale(10) }} />

            <View>
                <CustomButton
                    text={'Pay to Power Station'}
                    backgroundColor={theme.themeColor}
                    onPress={onPress}
                    height={moderateScale(45)}
                    style={{ alignSelf: 'center', marginTop: moderateScale(15), borderRadius: moderateScale(100), }}
                />
            </View>
        </View>
    );
};

export default ElectricityBillComponent;