import React, { useRef, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated, ImageBackground, StyleSheet, Alert, Share } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';
import createBasicStyles from 'styles';
import { useTheme } from '@theme/themeContext';
import FontFamily from '@assets/Fonts/FontFamily';
import CustomLucideIcon from './CustomLucideIcon';
import CustomButton from './CustomButton';
import { apiRequest } from '@services/ApiServices';
import { ApiURL } from '@services/ApiConstants';
import Clipboard from '@react-native-clipboard/clipboard';
import CustomVectorIcons from './CustomVectorIcons';

interface RentInfoComponentProps {
    onPress?: any;
    onChatPress?: any;
}

interface TenantProfileData {
    property_id?: {
        property_name: string;
        address_line1: string;
        address_line2: string;
    };
    room_id?: string;
    payment_info?: {
        monthly_rent: number;
        security_deposit: number;
        advance_rent?: number;
    };
    move_in?: number;
    user_id?: {
        full_name: string;
    };
}

const RentInfoComponent: React.FC<RentInfoComponentProps> = ({ onPress, onChatPress }) => {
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

    // Convert timestamp to formatted date
    const formatDate = (timestamp: number | undefined) => {
        if (!timestamp) return 'N/A';
        const date = new Date(timestamp);
        return date.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    // Calculate staying duration
    const calculateStayingDuration = () => {
        if (!tenantData?.move_in) return 'N/A';

        const moveInDate = new Date(tenantData.move_in * 1000); // Convert from seconds to milliseconds
        const currentDate = new Date();

        const diffTime = Math.abs(currentDate.getTime() - moveInDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays < 30) {
            return `${diffDays} Days`;
        } else {
            const months = Math.floor(diffDays / 30);
            return `${months} Month${months !== 1 ? 's' : ''}`;
        }
    };

    if (loading) {
        return (
            <View style={{
                marginTop: moderateScale(5),
                backgroundColor: isDark ? theme.pageBackgroundColor : theme.white,
                borderWidth: 1,
                borderColor: '#0000001A',
                borderRadius: 12,
                paddingVertical: moderateScale(8),
                paddingHorizontal: scale(10),
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: moderateScale(200)
            }}>
                <Text style={{ color: theme.textColor }}>Loading property information...</Text>
            </View>
        );
    }

    return (
        <View style={{ marginTop: moderateScale(5), backgroundColor: isDark ? theme.pageBackgroundColor : theme.white, borderWidth: 1, borderColor: '#0000001A', borderRadius: 12, paddingVertical: moderateScale(8), paddingHorizontal: scale(10) }}>
            <View style={{ marginTop: moderateScale(5), backgroundColor: '#7AB0471A', borderWidth: 1, borderColor: theme.themeColor, borderRadius: 5, paddingVertical: moderateScale(8), paddingHorizontal: scale(5), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                <View style={{ borderRadius: 100, width: moderateScale(40), height: moderateScale(40), backgroundColor: '#7AB0471A', alignItems: 'center', justifyContent: 'center' }}>
                    <CustomLucideIcon name='Building' color={theme.themeColor} size={moderateScale(24)} />
                </View>
                <View style={{ width: '55%' }}>
                    <Text style={{ fontSize: moderateScale(14), fontFamily: FontFamily.PoppinsSemiBold, color: theme.black, marginBottom: moderateScale(0) }}>
                        {tenantData?.property_id?.property_name || 'Property Name'}
                    </Text>
                    <Text style={{ fontSize: moderateScale(12), fontFamily: FontFamily.PoppinsRegular, color: theme.subtitleColor }}>
                        {tenantData?.property_id?.address_line1 || 'Address not available'}
                    </Text>
                </View>

                <View style={{ alignItems: 'flex-end' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <View style={{ borderRadius: 100, width: moderateScale(30), height: moderateScale(30), backgroundColor: theme.white, alignItems: 'center', justifyContent: 'center' }}>
                            {/* <CustomLucideIcon name='Copy' size={moderateScale(18)} color={isDark ? theme.background : theme.black} />
                             */}
                            <TouchableOpacity
                                activeOpacity={0.7}
                                style={{ marginLeft: moderateScale(5) }}
                                onPress={() => {
                                    if (tenantData?.tenant_id) {
                                        Clipboard.setString(tenantData.tenant_id);
                                        Alert.alert('Copied', 'Tenant ID copied to clipboard');
                                    }

                                }}
                            >
                                <CustomLucideIcon
                                    name="Copy"
                                    size={moderateScale(18)}
                                    color={theme.grayLight}
                                />
                            </TouchableOpacity>
                        </View>
                        <TouchableOpacity onPress={onChatPress} activeOpacity={0.7} style={{ borderRadius: 100, width: moderateScale(30), height: moderateScale(30), backgroundColor: theme.white, alignItems: 'center', justifyContent: 'center', marginLeft: 5 }}>
                            {/* <CustomLucideIcon name='Share2' size={moderateScale(18)} color={isDark ? theme.background : theme.black} />
                             */}
                            <TouchableOpacity
                                onPress={async () => {
                                    try {
                                        const message = tenantData?.tenant_id
                                            ? `Tenant ID: ${tenantData.tenant_id}`
                                            : 'Check out this property!';
                                        await Share.share({
                                            message,
                                            url: 'https://your-app-link.com', // optional
                                            title: 'Tenant Details'
                                        });
                                    } catch (error) {
                                        console.log('Share error:', error);
                                    }
                                }}
                                style={{
                                    borderWidth: 1,
                                    borderColor: theme.borderColor2,
                                    backgroundColor: theme.white,
                                    width: 38,
                                    height: 38,
                                    borderRadius: 100,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <CustomVectorIcons
                                    name="share-2"
                                    iconSet="Feather"
                                    size={20}
                                    color={isDark ? theme.pageBackgroundColor : theme.black}
                                />
                            </TouchableOpacity>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            <View style={{}}>
                <View style={{ marginTop: moderateScale(10), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsSemiBold }}>Room Number</Text>
                    <Text style={{ fontSize: moderateScale(11), color: theme.black, fontFamily: FontFamily.PoppinsMedium }}>
                        {tenantData?.room_id || 'N/A'}
                    </Text>
                </View>
                <View style={{ marginTop: moderateScale(0), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsSemiBold }}>Monthly Rent</Text>
                    <Text style={{ fontSize: moderateScale(11), color: theme.black, fontFamily: FontFamily.PoppinsMedium }}>
                        {formatCurrency(tenantData?.payment_info?.monthly_rent)}
                    </Text>
                </View>
                <View style={{ marginTop: moderateScale(0), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsSemiBold }}>Security Deposit</Text>
                    <Text style={{ fontSize: moderateScale(11), color: theme.black, fontFamily: FontFamily.PoppinsMedium }}>
                        {formatCurrency(tenantData?.payment_info?.security_deposit)}
                    </Text>
                </View>
                <View style={{ marginTop: moderateScale(0), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsSemiBold }}>Advance Rent</Text>
                    <Text style={{ fontSize: moderateScale(11), color: theme.black, fontFamily: FontFamily.PoppinsMedium }}>
                        {formatCurrency(tenantData?.payment_info?.advance_rent)}
                    </Text>
                </View>
                <View style={{ marginTop: moderateScale(0), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsSemiBold }}>Joining Date</Text>
                    {/* <Text style={{ fontSize: moderateScale(11), color: theme.black, fontFamily: FontFamily.PoppinsMedium }}>
                        {formatDate(tenantData?.move_in ? tenantData.move_in * 1000 : undefined)}
                    </Text> */}
                    <Text style={{ fontSize: moderateScale(11), color: theme.black, fontFamily: FontFamily.PoppinsMedium }}>
                        {formatDate(tenantData?.move_in ? tenantData.move_in * 1000 : undefined)}
                    </Text>

                </View>
                <View style={{ marginTop: moderateScale(0), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: moderateScale(12), color: theme.black, fontFamily: FontFamily.PoppinsSemiBold }}>Staying Since</Text>
                    <Text style={{ fontSize: moderateScale(11), color: theme.black, fontFamily: FontFamily.PoppinsMedium }}>
                        {calculateStayingDuration()}
                    </Text>
                </View>
            </View>
        </View>
    );
};

export default RentInfoComponent;