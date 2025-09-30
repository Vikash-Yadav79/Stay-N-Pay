import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useTheme } from '@theme/themeContext';
import { moderateScale } from 'react-native-size-matters';
import CustomLucideIcon from './CustomLucideIcon';
import CustomVectorIcons from './CustomVectorIcons';
import FastImage from '@d11/react-native-fast-image';
import { apiRequest } from '@services/ApiServices';
import { ApiURL } from '@services/ApiConstants';
import Clipboard from '@react-native-clipboard/clipboard';

type CustomTenantHeaderProps = {
  title?: string;
  data?: any;
  value?: any;
  onChangeItem?: any;
  onChangeFocus?: any;
  onPress1?: any;
  onPress2?: any;
  onPress?: any;
};

interface TenantProfileData {
  user_id?: {
    full_name: string;
    mob_no: string;
    profile_picture_url?: string; // This is the correct path
  };
  tenant_id?: string;
  property_id?: {
    owner_name: string;
    owner_phone: string;
  };
}

const CustomTenantHeader: React.FC<CustomTenantHeaderProps> = ({
  title,
  data,
  value,
  onChangeItem,
  onChangeFocus,
  onPress,
  onPress1,
  onPress2,
}) => {
  const { theme, isDark } = useTheme();
  const styles = getStyles(theme, isDark);

  const [tenantData, setTenantData] = useState<TenantProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res: any = await apiRequest(`${ApiURL.getTenantProfile}`, 'GET', null, true, false);
      console.log("Tenant Profile Data:", res);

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

  // Fallback image source
  const defaultProfileImage = 'https://www.perfocal.com/blog/content/images/size/w960/2021/01/Perfocal_17-11-2019_TYWFAQ_100_standard-3.jpg';

  return (
    <View style={styles.container}>
      <View style={styles.headCont}>
        <View style={{ paddingVertical: moderateScale(10) }}>
          <FastImage
            source={{
              uri: tenantData?.user_id?.profile_picture_url || defaultProfileImage
            }}
            style={{
              width: moderateScale(35),
              height: moderateScale(35),
              borderRadius: 100
            }}
            resizeMode='cover'
            onError={() => console.log('Error loading profile image')}
          />
        </View>

        <View style={{ marginLeft: moderateScale(15) }}>
          <Text style={{ fontSize: moderateScale(16), color: theme.black, fontFamily: 'PoppinsSemiBold' }}>
            {tenantData?.user_id?.full_name || 'Guest'}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ fontSize: moderateScale(10), color: theme.black, fontFamily: 'PoppinsMedium' }}>
              {tenantData?.tenant_id || 'TEN-XXXX-XXXX-XXX'}
            </Text>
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
        </View>
      </View>

      <View style={{ width: '32%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <TouchableOpacity
          onPress={onPress1}
          activeOpacity={0.7}
          style={{
            height: moderateScale(30),
            width: moderateScale(30),
            alignItems: 'center',
            borderRadius: 100,
            backgroundColor: theme.white,
            borderWidth: 1,
            borderColor: theme.borderColor2,
            justifyContent: 'center',
          }}
        >
          <CustomLucideIcon name='Bell' color={isDark ? theme.pageBackgroundColor : theme.black} size={moderateScale(20)} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onPress2}
          activeOpacity={0.7}
          style={{
            height: moderateScale(30),
            width: moderateScale(30),
            alignItems: 'center',
            borderRadius: 100,
            backgroundColor: theme.white,
            borderWidth: 1,
            borderColor: theme.borderColor2,
            justifyContent: 'center',
          }}
        >
          <CustomVectorIcons name='support-agent' iconSet='MaterialIcons' color={isDark ? theme.pageBackgroundColor : theme.black} size={moderateScale(20)} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onPress}
          activeOpacity={0.7}
          style={{
            height: moderateScale(30),
            width: moderateScale(30),
            alignItems: 'center',
            borderRadius: 100,
            backgroundColor: theme.white,
            borderWidth: 1,
            borderColor: theme.borderColor2,
            justifyContent: 'center',
          }}
        >
          <CustomLucideIcon name='MessageSquareMore' color={isDark ? theme.pageBackgroundColor : theme.black} size={moderateScale(20)} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const getStyles = (theme: any, isDark: any) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: isDark ? theme.backgound : theme.background,
      marginTop: moderateScale(0),
      height: moderateScale(70),
      borderBottomWidth: 1,
      borderColor: theme.grayBox,
      paddingHorizontal: moderateScale(15),
      elevation: 5
    },
    headCont: {
      width: '70%',
      alignItems: 'flex-start',
      flexDirection: 'row',
    },
    logoContainer: {
      width: '80%',
      marginLeft: moderateScale(10),
    },
    logo: {
      width: moderateScale(150),
      height: moderateScale(52),
      resizeMode: 'contain',
    },
    title: {
      fontSize: moderateScale(16),
      fontFamily: 'PoppinsSemiBold',
      color: theme.text,
    },
    iconsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
  });

export default CustomTenantHeader;