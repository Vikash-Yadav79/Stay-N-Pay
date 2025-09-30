import React, { useEffect, useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, View, ActivityIndicator, Linking, Alert, Image } from 'react-native';
import FontFamily from '@assets/Fonts/FontFamily';
import { moderateScale } from 'react-native-size-matters';
import CustomLucideIcon from '@components/CustomLucideIcon';
import { useTheme } from '@theme/themeContext';
import CustomButton from '@components/CustomButton';
import { apiRequest } from '@services/ApiServices';
import { ApiURL } from '@services/ApiConstants';
import { useNavigation } from '@react-navigation/native';


interface TenantDashboardComponentProps {
  text?: string;
  backgroundColor?: any;
  textColor?: string;
  icon?: any;
  onPress?: any;
  width?: any;
  height?: any;
  style?: any;
  btnTxtStyle?: any;
  marginTop?: number;
}

interface TenantProfileData {
  advance_rent?: number;
  city?: string;
  createdAt?: number;
  created_by?: string;
  date?: number;
  electricity_info?: {
    unit_cost_electricity: number;
    current_unit: number;
  };
  isDeleted?: boolean;
  isDisable?: boolean;
  month?: number;
  move_in?: number;
  move_out?: number;
  payment_due_date?: string;
  payment_info?: {
    late_charge: number;
    maintenance_fee: number;
    monthly_rent: number;
    notice_month: number;
    security_deposit: number;
  };
  property_id?: {
    address_line1: string;
    address_line2: string;
    avg_rooms_per_floor: number;
    city: string;
    createdAt: number;
    date: number;
    electricity_fee: number;
    isDeleted: boolean;
    isDisable: boolean;
    landlord_id: string;
    maintenance_fee: number;
    manager_id: string;
    month: number;
    owner_name: string;
    owner_phone: string;
    pin_code: string;
    preferred_gender: string;
    property_name: string;
    property_type: string;
    rooms: any[];
    rooms_per_floor: number;
    state: string;
    total_floors: number;
    updatedAt: number;
    water_fee: number;
    year: number;
    _id: string;
  };
  room_id?: string;
  state?: string;
  tenant_id?: string;
  updatedAt?: number;
  user_id?: string;
  utility?: {
    meter_type: string;
    water_supply: string;
  };
  year?: number;
  _id?: string;
}

const TenantDashboardComponent: React.FC<TenantDashboardComponentProps> = ({
  text,
  backgroundColor,
  textColor = '#FFFFFF',
  icon,
  marginTop,
  onPress,
  width = '100%',
  height = moderateScale(45),
  style,
  btnTxtStyle,
}) => {
  const [tenantData, setTenantData] = useState<TenantProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const { theme, isDark } = useTheme();
  const navigation = useNavigation();



  const config = {
    upiId: '9284844006@timecosmos',
    name: 'SaiOnline',
    note: 'Test payment',
    amount: '1',
    targetPackage: 'com.google.android.apps.nbu.paisa.user', // Google Pay (Optional)
    chooserText: 'Pay with' // chooser ka title
  }

  const onSuccess = (e: any) => {
    Alert.alert('Payment successful');
  }

  const onFailure = () => {
    Alert.alert('Payment failed');
  }

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res: any = await apiRequest(`${ApiURL.getTenantProfile}`, 'GET', null, true, false);
      console.log("asddhask", res)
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

  // Calculate total amount
  const calculateTotal = () => {
    if (!tenantData?.payment_info) return 0;

    const { monthly_rent, maintenance_fee } = tenantData.payment_info;
    const electricityFee = tenantData.property_id?.electricity_fee || 0;
    const waterFee = tenantData.property_id?.water_fee || 0;

    return monthly_rent + maintenance_fee + electricityFee + waterFee;
  };

  // Get month name from timestamp
  const getMonthName = (timestamp: number | undefined) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleString('default', { month: 'long' });
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: isDark ? theme.pageBackgroundColor : theme.white }]}>
        <ActivityIndicator size="large" color={theme.themeColor} />
        <Text style={{ marginTop: moderateScale(10), color: theme.textColor }}>
          Loading tenant data...
        </Text>
      </View>
    );
  }

  const defaultProfileImage = 'https://www.perfocal.com/blog/content/images/size/w960/2021/01/Perfocal_17-11-2019_TYWFAQ_100_standard-3.jpg';

  return (
    <View style={[styles.container, { borderColor: theme.borderColor2, backgroundColor: isDark ? theme.pageBackgroundColor : theme.white }]}>
      {/* Tenant Info Card */}
      <View style={[styles.tenantCard, { backgroundColor: '#7AB0471A', borderColor: '#7AB0474D' }]}>
        {/* <View style={[styles.avatar, { backgroundColor: '#64C0F4' }]}>
          <CustomLucideIcon name='User' color={theme.white} size={moderateScale(20)} />
        </View> */}
        <View style={[styles.avatar, { backgroundColor: '#64C0F4' }]}>
          {tenantData?.user_id?.profile_picture_url ? (
            <Image
              source={{ uri: tenantData.user_id.profile_picture_url }}
              style={styles.profileImage}
              resizeMode="cover"
            />
          ) : (
            // Optional fallback: show an icon or initials if image not available
            <Text style={styles.initials}>{defaultProfileImage}</Text> // or use your CustomLucideIcon
          )}
        </View>


        <View style={styles.tenantInfo}>
          <Text style={[styles.tenantName, { color: theme.black }]}>
            {tenantData?.property_id?.owner_name || 'Guest'}
          </Text>
          <Text style={[styles.tenantPhone, { color: theme.subtitleColor }]}>
            {tenantData?.property_id?.owner_phone || 'No phone number'}
          </Text>
        </View>

        <View style={styles.tenantActions}>
          {/* <Text style={[styles.roomNumber, { color: theme.black }]}>
            {tenantData?.room_id || 'Room Number'}
          </Text> */}

          {/* <View style={styles.actionButtons}>
            <View style={[styles.iconButton, { backgroundColor: '#FF832B1A' }]}>
              <CustomLucideIcon name='Phone' size={moderateScale(18)} color={'#FF832B'} />
            </View>

            <TouchableOpacity
              activeOpacity={0.7}
              style={[styles.iconButton, { backgroundColor: '#00C9081A', marginLeft: 5 }]}
            >
              <CustomLucideIcon name='MessageCircleMore' size={moderateScale(18)} color={'#00C908'} />
            </TouchableOpacity>
          </View> */}

          <View style={styles.actionButtons}>
            {/* Phone call button */}
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                const ownerPhone = tenantData?.property_id?.owner_phone;
                if (ownerPhone) {
                  Linking.openURL(`tel:${ownerPhone}`).catch(err => {
                    Alert.alert('Error', 'Unable to make a call');
                    console.log('Call error:', err);
                  });
                } else {
                  Alert.alert('No Number', 'Owner phone number not available');
                }
              }}
              style={[styles.iconButton, { backgroundColor: '#FF832B1A' }]}
            >
              <CustomLucideIcon
                name="Phone"
                size={moderateScale(18)}
                color="#FF832B"
              />
            </TouchableOpacity>

            {/* Message button (unchanged) */}
            {/* <TouchableOpacity
              onPress={() => navigation.navigate('TenantSupportChat')}
              activeOpacity={0.7}
              style={[styles.iconButton, { backgroundColor: '#00C9081A', marginLeft: 5 }]}
            >
              <CustomLucideIcon
                name="MessageCircleMore"
                size={moderateScale(18)}
                color="#00C908"
              />
            </TouchableOpacity> */}
          </View>
        </View>
      </View>

      {/* Rent Payment Section */}
      <Text style={[styles.sectionTitle, { color: theme.themeColor }]}>
        {getMonthName(tenantData?.month)}'s rent payment
      </Text>

      {/* Rent Details */}
      <View style={styles.detailRow}>
        <Text style={[styles.detailLabel, { color: theme.black }]}>Rent</Text>
        <Text style={[styles.detailValue, { color: theme.black }]}>
          {formatCurrency(tenantData?.payment_info?.monthly_rent)}
        </Text>
      </View>

      <View style={styles.detailRow}>
        <Text style={[styles.detailLabel, { color: theme.black }]}>Maintenance Charges</Text>
        <Text style={[styles.detailValue, { color: theme.black }]}>
          {formatCurrency(tenantData?.payment_info?.maintenance_fee)}
        </Text>
      </View>

      <View style={styles.detailRow}>
        <Text style={[styles.detailLabel, { color: theme.black }]}>Security Charges</Text>
        <Text style={[styles.detailValue, { color: theme.black }]}>
          {formatCurrency(tenantData?.payment_info?.security_deposit)}
        </Text>
      </View>

      <View style={styles.detailRow}>
        <Text style={[styles.detailLabel, { color: theme.black }]}>Electricity Charges</Text>
        <Text style={[styles.detailValue, { color: theme.black }]}>
          {formatCurrency(tenantData?.property_id?.electricity_fee)}
        </Text>
      </View>

      <View style={styles.detailRow}>
        <Text style={[styles.detailLabel, { color: theme.black }]}>Water Charges</Text>
        <Text style={[styles.detailValue, { color: theme.black }]}>
          {formatCurrency(tenantData?.property_id?.water_fee)}
        </Text>
      </View>

      {/* Total Amount */}
      <View style={styles.totalRow}>
        <Text style={[styles.totalLabel, { color: theme.themeColor }]}>Total Amount</Text>
        <Text style={[styles.totalValue, { color: theme.themeColor }]}>
          {formatCurrency(calculateTotal())}
        </Text>
      </View>

      {/* Pay Now Button */}
      <View>
        {/* <CustomButton
          text={'Pay Now'}
          backgroundColor={theme.themeColor}
          onPress={onPress}
          height={moderateScale(42)}
          style={styles.payButton}
        /> */}
        {/* <CustomButton
          text={`Pay Now `}
          backgroundColor={theme.themeColor}
          //  onPress={() => navigation.navigate('PaymentProofScreen')}
          onPress={() => null}
          onPress={() =>
            OneReactNativeUpi.initiatePayment(
              config,
              (res: any) => {
                console.log('Payment success:', res);
                onSuccess();
              },
              (err: any) => {
                console.log('Payment failed:', err);
                onFailure();
              }
            )
          }
          height={moderateScale(42)}
          style={{ alignSelf: 'center', marginTop: moderateScale(15), borderRadius: moderateScale(100), }}
        /> */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 12,
    padding: moderateScale(10),
  },
  tenantCard: {
    marginTop: moderateScale(5),
    borderWidth: 1,
    borderRadius: 5,
    paddingVertical: moderateScale(8),
    paddingHorizontal: moderateScale(5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%'
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  initials: {
    color: '#fff',
    fontSize: 18,
  },
  tenantPhone: {
    fontSize: moderateScale(11),
    fontFamily: FontFamily.PoppinsRegular,
  },
  tenantActions: {
    alignItems: 'flex-end'
  },
  roomNumber: {
    fontSize: moderateScale(14),
    fontFamily: FontFamily.PoppinsSemiBold,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: moderateScale(5)
  },
  iconButton: {
    borderRadius: 100,
    width: moderateScale(30),
    height: moderateScale(30),
    alignItems: 'center',
    justifyContent: 'center'
  },
  sectionTitle: {
    fontSize: moderateScale(15),
    fontFamily: FontFamily.PoppinsSemiBold,
    marginTop: moderateScale(10)
  },
  detailRow: {
    marginTop: moderateScale(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  detailLabel: {
    fontSize: moderateScale(14),
    fontFamily: FontFamily.PoppinsMedium
  },
  detailValue: {
    fontSize: moderateScale(14),
    fontFamily: FontFamily.PoppinsRegular
  },
  totalRow: {
    marginTop: moderateScale(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  totalLabel: {
    fontSize: moderateScale(15),
    fontFamily: FontFamily.PoppinsSemiBold
  },
  totalValue: {
    fontSize: moderateScale(15),
    fontFamily: FontFamily.PoppinsSemiBold
  },
  payButton: {
    alignSelf: 'center',
    marginTop: moderateScale(15),
    borderRadius: moderateScale(100),
  }
});

export default TenantDashboardComponent;