// import React, { useEffect, useRef, useState } from 'react';
// import { View, Text, TouchableOpacity, Animated, ImageBackground, StyleSheet } from 'react-native';
// import { moderateScale, scale } from 'react-native-size-matters';
// // import { FontFamily, theme } from './yourConstants'; // replace with actual path
// import createBasicStyles from 'styles';
// import { useTheme } from '@theme/themeContext';
// import FontFamily from '@assets/Fonts/FontFamily';
// import CustomLucideIcon from './CustomLucideIcon'; // replace with actual path
// import IMAGES from '@assets/images';
// import { apiRequest } from '@services/ApiServices';
// import { ApiURL } from '@services/ApiConstants';

// const OwnerDashboardCard = ({ onPress1, onPress2, onpress3, title1, title2, title3, heading,  total,
//   newThisWeek,
//   noticePeriod }) => {
//     const[tenantData,setTenantData] = useState('')
//     const[loading,setLoading] = useState(false)

//     const { theme, isDark } = useTheme();
//     const basicStyles = createBasicStyles(theme);

//       useEffect(() => {
//     fetchProfile();
//   }, []);

//   const fetchProfile = async () => {
//     try {
//       setLoading(true);
//       const res: any = await apiRequest(`${ApiURL.totalTenantData}`, 'GET', null, true, false);
//       console.log("dashboardData", res)
//       if (!res?.error && res.data) {
//         setTenantData(res.data);
//       } else {
//         console.log('Error fetching profile:', res?.message);
//       }
//     } catch (err) {
//       console.log('Fetch Profile Error:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//     return (
//         <View style={{ backgroundColor: isDark ? theme.background : theme.white, width: '95%', alignSelf: 'center', padding: moderateScale(10), borderRadius: 5, marginTop: moderateScale(15), elevation: 2 }}>
//             <View>
//                 <Text style={{ fontSize: moderateScale(15), fontFamily: FontFamily.PoppinsSemiBold, color: theme.black, marginBottom: moderateScale(15) }}>{heading}</Text>

//                 <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

//                     <TouchableOpacity style={{ width: 80, height: moderateScale(90), borderRadius: 5, overflow: 'hidden',  marginHorizontal: moderateScale(5), marginLeft:0}} activeOpacity={0.7}                    >
//                         <ImageBackground source={IMAGES.backgroundCard} style={{ flex: 1, alignItems: 'center', justifyContent: 'center', }} resizeMode="cover"  >
//                             <View
//                                 style={{
//                                     ...StyleSheet.absoluteFillObject,
//                                     backgroundColor: 'rgba(0,0,0,0.8)',
//                                 }}
//                             />
//                             <Text style={{ fontSize: moderateScale(14), color: theme.white, fontFamily: FontFamily.PoppinsMedium, textAlign: 'center' }}>20</Text>
//                             <Text style={{ fontSize: moderateScale(10), color: theme.white, fontFamily: FontFamily.PoppinsMedium, textAlign: 'center' }}>{title1}</Text>
//                         </ImageBackground>
//                     </TouchableOpacity>
//                     <TouchableOpacity style={{ width: 115, height: moderateScale(90), borderRadius: 5, overflow: 'hidden', marginHorizontal: moderateScale(5) }} activeOpacity={0.7}>
//                         <ImageBackground source={IMAGES.backgroundCard} style={{ flex: 1, alignItems: 'center', justifyContent: 'center', }} resizeMode="cover">
//                             <View
//                                 style={{
//                                     ...StyleSheet.absoluteFillObject,
//                                     backgroundColor: 'rgba(0,0,0,0.8)',
//                                 }}
//                             />
//                             <Text style={{ fontSize: moderateScale(14), color: theme.white, fontFamily: FontFamily.PoppinsMedium, textAlign: 'center' }}>20</Text>
//                             <Text style={{ fontSize: moderateScale(10), color: theme.white, fontFamily: FontFamily.PoppinsMedium, textAlign: 'center' }}>{title2}</Text>
//                         </ImageBackground>
//                     </TouchableOpacity>

//                     <TouchableOpacity style={{ width: 115, height: moderateScale(90), borderRadius: 5, overflow: 'hidden', }} activeOpacity={0.7}>
//                         <ImageBackground source={IMAGES.backgroundCard} style={{ flex: 1, alignItems: 'center', justifyContent: 'center', }} resizeMode="cover">
//                             <View
//                                 style={{
//                                     ...StyleSheet.absoluteFillObject,
//                                     backgroundColor: 'rgba(0,0,0,0.8)',
//                                 }}
//                             />
//                             <Text style={{ fontSize: moderateScale(14), color: theme.white, fontFamily: FontFamily.PoppinsMedium, textAlign: 'center' }}>20</Text>
//                             <Text style={{ fontSize: moderateScale(10), color: theme.white, fontFamily: FontFamily.PoppinsMedium, textAlign: 'center' }}>{title3}</Text>
//                         </ImageBackground>
//                     </TouchableOpacity>
//                 </View>
//             </View>
//         </View>
//     );
// };

// export default OwnerDashboardCard;

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
} from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { useTheme } from '@theme/themeContext';
import FontFamily from '@assets/Fonts/FontFamily';
import IMAGES from '@assets/images';

const OwnerDashboardCard = ({
  onPress1,
  onPress2,
  onPress3,
  title1,
  title2,
  title3,
  heading,
  total,
  newThisWeek,
  noticePeriod,
}) => {
  const { theme, isDark } = useTheme();

  return (
    <View
      style={{
        backgroundColor: isDark ? theme.background : theme.white,
        width: '95%',
        alignSelf: 'center',
        padding: moderateScale(10),
        borderRadius: 5,
        marginTop: moderateScale(15),
        elevation: 2,
      }}
    >
      <View>
        <Text
          style={{
            fontSize: moderateScale(15),
            fontFamily: FontFamily.PoppinsSemiBold,
            color: theme.black,
            marginBottom: moderateScale(15),
          }}
        >
          {heading}
        </Text>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* First Card */}
          <TouchableOpacity
            onPress={onPress1}
            style={{
              width: 80,
              height: moderateScale(90),
              borderRadius: 5,
              overflow: 'hidden',
              marginHorizontal: moderateScale(5),
              marginLeft: 0,
            }}
            activeOpacity={0.7}
          >
            <ImageBackground
              source={IMAGES.backgroundCard}
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              resizeMode="cover"
            >
              <View
                style={{
                  ...StyleSheet.absoluteFillObject,
                  backgroundColor: 'rgba(0,0,0,0.8)',
                }}
              />
              <Text
                style={{
                  fontSize: moderateScale(14),
                  color: theme.white,
                  fontFamily: FontFamily.PoppinsMedium,
                  textAlign: 'center',
                }}
              >
                {total || 0}
              </Text>
              <Text
                style={{
                  fontSize: moderateScale(10),
                  color: theme.white,
                  fontFamily: FontFamily.PoppinsMedium,
                  textAlign: 'center',
                }}
              >
                {title1}
              </Text>
            </ImageBackground>
          </TouchableOpacity>

          {/* Second Card */}
          <TouchableOpacity
            onPress={onPress2}
            style={{
              width: 115,
              height: moderateScale(90),
              borderRadius: 5,
              overflow: 'hidden',
              marginHorizontal: moderateScale(5),
            }}
            activeOpacity={0.7}
          >
            <ImageBackground
              source={IMAGES.backgroundCard}
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              resizeMode="cover"
            >
              <View
                style={{
                  ...StyleSheet.absoluteFillObject,
                  backgroundColor: 'rgba(0,0,0,0.8)',
                }}
              />
              <Text
                style={{
                  fontSize: moderateScale(14),
                  color: theme.white,
                  fontFamily: FontFamily.PoppinsMedium,
                  textAlign: 'center',
                }}
              >
                {newThisWeek || 0}
              </Text>
              <Text
                style={{
                  fontSize: moderateScale(10),
                  color: theme.white,
                  fontFamily: FontFamily.PoppinsMedium,
                  textAlign: 'center',
                }}
              >
                {title2}
              </Text>
            </ImageBackground>
          </TouchableOpacity>

          {/* Third Card */}
          <TouchableOpacity
            onPress={onPress3}
            style={{
              width: 115,
              height: moderateScale(90),
              borderRadius: 5,
              overflow: 'hidden',
            }}
            activeOpacity={0.7}
          >
            <ImageBackground
              source={IMAGES.backgroundCard}
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              resizeMode="cover"
            >
              <View
                style={{
                  ...StyleSheet.absoluteFillObject,
                  backgroundColor: 'rgba(0,0,0,0.8)',
                }}
              />
              <Text
                style={{
                  fontSize: moderateScale(14),
                  color: theme.white,
                  fontFamily: FontFamily.PoppinsMedium,
                  textAlign: 'center',
                }}
              >
                {noticePeriod || 0}
              </Text>
              <Text
                style={{
                  fontSize: moderateScale(10),
                  color: theme.white,
                  fontFamily: FontFamily.PoppinsMedium,
                  textAlign: 'center',
                }}
              >
                {title3}
              </Text>
            </ImageBackground>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default OwnerDashboardCard;
