// import React, { useState } from 'react';
// import { SafeAreaView, ScrollView, Text, View, StyleSheet, TouchableOpacity } from 'react-native';
// import CustomVectorIcons from './CustomVectorIcons';
// import DrawerItem from './DrawerItem'; // ensure this is the .tsx version
// import { useTheme } from '@theme/themeContext';
// import createBasicStyles from 'styles';
// import CustomLucideIcon from './CustomLucideIcon';
// import { moderateScale } from 'react-native-size-matters';
// import FontFamily from '@assets/Fonts/FontFamily';
// import FastImage from '@d11/react-native-fast-image';
// import IMAGES from '@assets/images';
// import Popup from './Popup';
// import ToggleSwitch from 'toggle-switch-react-native'
// import AsyncStorage from '@react-native-async-storage/async-storage';


// const MyDrawer = (props: any) => {
//     const { theme, isDark, toggleTheme, setThemeToLight } = useTheme();

//     const styles = getStyles(theme);
//     const basicStyles = createBasicStyles(theme);
//     const { navigation } = props;
//     const [logoutPopup, setlogoutPopup] = useState(false);
//     const [deleteAccPopup, setdeleteAccPopup] = useState(false);
//     const [themeState, setthemeState] = useState(false);


//     function handleLogout() {
//         setThemeToLight();
//         setlogoutPopup(false);

//         // Remove both userToken and userType
//         AsyncStorage.multiRemove(['userToken', 'userType'])
//             .then(() => {
//                 props.navigation.reset({
//                     index: 0,
//                     routes: [{ name: 'ChooseProfile', params: { screen: 'ChooseProfile' } }],
//                 });
//             })
//             .catch(error => {
//                 console.error('AsyncStorage error during logout:', error);
//                 // Optionally still navigate
//                 props.navigation.reset({
//                     index: 0,
//                     routes: [{ name: 'ChooseProfile', params: { screen: 'ChooseProfile' } }],
//                 });
//             });
//     }

//     function handleDeleteAcc() {
//         setThemeToLight()
//         setdeleteAccPopup(false)
//         props.navigation.reset({
//             index: 0,
//             routes: [{ name: 'ChooseProfile', params: { screen: 'ChooseProfile' } }],
//         });
//     }

//     return (
//         <SafeAreaView style={styles.container}>
//             <View style={styles.profileContainer}>
//                 <TouchableOpacity onPress={() => props.navigation.closeDrawer()} activeOpacity={0.7} style={styles.iconCircle}>
//                     <CustomLucideIcon name='ChevronLeft' size={moderateScale(25)} color={isDark ? theme.background : theme.black} />
//                 </TouchableOpacity>
//             </View>
//             {/* <View style={styles.divider} /> */}
//             <ScrollView showsVerticalScrollIndicator={false}>

//                 <View style={{ width: '95%', alignSelf: 'center' }}>
//                     <Text style={{ fontSize: moderateScale(15), color: theme.authentTitle, fontFamily: FontFamily.PoppinsSemiBold }}>PERSONAL DETAILS</Text>
//                     <DrawerItem
//                         icon={<FastImage source={IMAGES.profileIcon} tintColor={isDark && theme.white || undefined} style={{ width: moderateScale(30), height: moderateScale(30) }} resizeMode='contain' />}
//                         title="Profile"
//                         onPress={() => { props.navigation.closeDrawer(), navigation.navigate('OwnerProfile') }}
//                     />
//                 </View>


//                 <View style={{ width: '95%', alignSelf: 'center', marginTop: moderateScale(25) }}>
//                     <Text style={{ fontSize: moderateScale(15), color: theme.authentTitle, fontFamily: FontFamily.PoppinsSemiBold }}>GENERAL</Text>
//                     {/* <DrawerItem
//                         icon={<FastImage source={IMAGES.propertyIcon} style={{ width: moderateScale(30), height: moderateScale(30) }} tintColor={isDark && theme.white || undefined} resizeMode='contain' />}
//                         title="Property Settings"
//                         onPress={() => props.navigation.closeDrawer()}
//                     /> */}
//                     <DrawerItem
//                         icon={
//                             <FastImage
//                                 source={IMAGES.propertyIcon}
//                                 style={{ width: moderateScale(30), height: moderateScale(30) }}
//                                 tintColor={isDark && theme.white || undefined}
//                                 resizeMode="contain"
//                             />
//                         }
//                         title="Property Settings"
//                         onPress={() => {
//                             props.navigation.closeDrawer();
//                             props.navigation.navigate('PropertyListScreen');
//                         }}
//                     />

//                     {/* <DrawerItem
//                         icon={<FastImage source={IMAGES.electricityIcon} style={{ width: moderateScale(30), height: moderateScale(30) }} tintColor={isDark && theme.white || undefined} resizeMode='contain' />}
//                         title="Pay Electricity Bills"
//                         onPress={() => { props.navigation.navigate('OwnerElectricityBills'), props.navigation.closeDrawer() }}
//                     /> */}
//                     <DrawerItem
//                         icon={<FastImage source={IMAGES.notificationIcon} style={{ width: moderateScale(30), height: moderateScale(30) }} tintColor={isDark && theme.white || undefined} resizeMode='contain' />}
//                         title="Notifications & Message"
//                         onPress={() => { props.navigation.navigate('OwnerNotifcations'), props.navigation.closeDrawer() }}
//                     />
//                     <DrawerItem
//                         icon={<FastImage source={IMAGES.premiumIcon} style={{ width: moderateScale(30), height: moderateScale(30) }} tintColor={isDark && theme.white || undefined} resizeMode='contain' />}
//                         title="Premium Plan"
//                         onPress={() => { props.navigation.navigate('OwnerPlans'), props.navigation.closeDrawer() }}
//                     />
//                     {/* <DrawerItem
//                         icon={<FastImage source={IMAGES.settingsIcon} style={{ width: moderateScale(30), height: moderateScale(30) }} tintColor={isDark && theme.white || undefined} resizeMode='contain' />}
//                         title="Security Settings"
//                         onPress={() => { props.navigation.closeDrawer(), props.navigation.navigate('OwnerSettings') }}
//                     /> */}
//                     <View style={styles.footer}>
//                         <View style={styles.themeToggle}>
//                             <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                                 {isDark ? (
//                                     <CustomLucideIcon name='Moon' size={moderateScale(25)} color={theme.white} />
//                                 ) : (
//                                     <CustomLucideIcon name='SunMedium' size={moderateScale(25)} color={theme.themeColor} />
//                                 )}
//                                 <Text style={{ color: theme.black, fontFamily: FontFamily.PoppinsMedium, fontSize: moderateScale(13), marginBottom: -3, marginLeft: moderateScale(20) }}>
//                                     {isDark ? 'Dark' : 'Light'} Theme
//                                 </Text>
//                             </View>
//                             <ToggleSwitch
//                                 isOn={isDark}
//                                 onColor={theme.themeGreen}
//                                 offColor={theme.borderColor}
//                                 size="small"
//                                 onToggle={toggleTheme}
//                             />
//                         </View>

//                         <DrawerItem
//                             icon={
//                                 <FastImage
//                                     source={IMAGES.logoutIcon}
//                                     style={{ width: moderateScale(30), height: moderateScale(30) }}
//                                     tintColor={isDark && theme.white || undefined}
//                                     resizeMode='contain'
//                                 />
//                             }
//                             title="Logout"
//                             onPress={() => {
//                                 props.navigation.closeDrawer();
//                                 setlogoutPopup(true);
//                             }}
//                         />

//                         <TouchableOpacity
//                             onPress={() => {
//                                 props.navigation.closeDrawer();
//                                 setdeleteAccPopup(true);
//                             }}
//                             activeOpacity={0.6}
//                             style={styles.deleteAccBtn}
//                         >
//                             <Text style={{ color: theme.themeRed, fontFamily: FontFamily.PoppinsMedium, fontSize: 16 }}>
//                                 Delete Account
//                             </Text>
//                         </TouchableOpacity>
//                     </View>


//                 </View>
//                 <View style={{ marginBottom: 30 }} />
//             </ScrollView>
//             <Popup visible={logoutPopup} type={'logout'} onClose={() => setlogoutPopup(false)} handleLogout={() => handleLogout()} />
//             <Popup visible={deleteAccPopup} type={'deleteAccount'} onClose={() => setdeleteAccPopup(false)} handleLogout={() => handleDeleteAcc()} />


//         </SafeAreaView>
//     );
// };

// export default MyDrawer;

// const getStyles = (theme: any) =>
//     StyleSheet.create({
//         container: {
//             flex: 1,
//             backgroundColor: theme.background,
//             paddingHorizontal: moderateScale(10)
//         },
//         profileContainer: {
//             flexDirection: 'row',
//             width: '100%',
//             alignItems: 'center',
//             marginVertical: 20,
//             padding: 10,
//         },
//         iconCircle: {
//             height: moderateScale(40),
//             width: moderateScale(40),
//             alignItems: 'center',
//             borderRadius: 100,
//             backgroundColor: theme.white,
//             borderWidth: 1,
//             borderColor: theme.borderColor2,
//             justifyContent: 'center',
//         },
//         divider: {
//             borderBottomWidth: 0.5,
//             borderColor: theme.themeColor,
//             elevation: 5,
//             marginBottom: 5,
//         },
//         footer: {
//             width: '95%',
//             alignSelf: 'center',
//             paddingVertical: moderateScale(10),
//             borderTopWidth: 0.5,
//             borderColor: theme.borderColor,
//             marginBottom: moderateScale(10),
//         },

//         themeToggle: {
//             width: '100%',
//             height: moderateScale(45),
//             borderRadius: 8,
//             justifyContent: 'space-between',
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginBottom: moderateScale(15),
//             paddingHorizontal: moderateScale(10),
//         },

//         deleteAccBtn: {
//             padding: 10,
//             flexDirection: 'row',
//             alignItems: 'center',
//         },

//     });





import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Text, View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import CustomVectorIcons from './CustomVectorIcons';
import DrawerItem from './DrawerItem';
import { useTheme } from '@theme/themeContext';
import createBasicStyles from 'styles';
import CustomLucideIcon from './CustomLucideIcon';
import { moderateScale } from 'react-native-size-matters';
import FontFamily from '@assets/Fonts/FontFamily';
import FastImage from '@d11/react-native-fast-image';
import IMAGES from '@assets/images';
import Popup from './Popup';
import ToggleSwitch from 'toggle-switch-react-native'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiRequest } from '@services/ApiServices';
import { ApiURL } from '@services/ApiConstants';

const MyDrawer = (props: any) => {
    const { theme, isDark, toggleTheme, setThemeToLight } = useTheme();
    const styles = getStyles(theme);
    const basicStyles = createBasicStyles(theme);
    const { navigation } = props;
    const [logoutPopup, setlogoutPopup] = useState(false);
    const [deleteAccPopup, setdeleteAccPopup] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleLogout = () => {
        setThemeToLight();
        setlogoutPopup(false);

        AsyncStorage.multiRemove(['userToken', 'userType'])
            .then(() => {
                console.log('🔹 AsyncStorage cleared successfully');
                props.navigation.reset({
                    index: 0,
                    routes: [{ name: 'ChooseProfile', params: { screen: 'ChooseProfile' } }],
                });
            })
            .catch(error => {
                console.error('🔹 AsyncStorage error during logout:', error);
                props.navigation.reset({
                    index: 0,
                    routes: [{ name: 'ChooseProfile', params: { screen: 'ChooseProfile' } }],
                });
            });
    }

    async function handleDeleteAcc() {
        try {
            setIsDeleting(true);

            const response = await apiRequest(
                ApiURL.DeleteAccount,
                'DELETE',
                {},
                true
            );

            // Handle successful response based on the new format
            if (response?.error === false) {
                await completeAccountDeletion(response?.message || 'Account deleted successfully.');
            } else {
                throw new Error(response?.message || 'Failed to delete account');
            }
        } catch (error: any) {
            handleDeleteError(error);
        } finally {
            setIsDeleting(false);
            setdeleteAccPopup(false);
        }
    }

    async function completeAccountDeletion(successMessage: string) {

        // Reset theme
        setThemeToLight();

        // Clear all local storage
        await AsyncStorage.multiRemove(['userToken', 'userType', 'userData']);

        props.navigation.reset({
            index: 0,
            routes: [{ name: 'ChooseProfile', params: { screen: 'ChooseProfile' } }],
        });

        // Show success message

        Alert.alert('Success', successMessage);
    }

    function handleDeleteError(error: any) {

        let errorMsg = 'An unexpected error occurred. Please try again.';

        if (error.message) {
            errorMsg = error.message;
        }

        Alert.alert('Error', errorMsg);
    }

    const handleLogoutPress = () => {
        props.navigation.closeDrawer();
        setlogoutPopup(true);
    }

    const handleDeleteAccountPress = () => {
        props.navigation.closeDrawer();
        setdeleteAccPopup(true);
    }

    const handleCloseLogoutPopup = () => {
        setlogoutPopup(false);
    }

    const handleCloseDeletePopup = () => {
        setdeleteAccPopup(false);
        setIsDeleting(false);
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.profileContainer}>
                <TouchableOpacity onPress={() => props.navigation.closeDrawer()} activeOpacity={0.7} style={styles.iconCircle}>
                    <CustomLucideIcon name='ChevronLeft' size={moderateScale(25)} color={isDark ? theme.background : theme.black} />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={{ width: '95%', alignSelf: 'center' }}>
                    <Text style={{ fontSize: moderateScale(15), color: theme.authentTitle, fontFamily: FontFamily.PoppinsSemiBold }}>PERSONAL DETAILS</Text>
                    <DrawerItem
                        icon={<FastImage source={IMAGES.profileIcon} tintColor={isDark && theme.white || undefined} style={{ width: moderateScale(30), height: moderateScale(30) }} resizeMode='contain' />}
                        title="Profile"
                        onPress={() => {
                            console.log('🔹 Profile button pressed');
                            props.navigation.closeDrawer();
                            navigation.navigate('OwnerProfile');
                        }}
                    />
                </View>

                <View style={{ width: '95%', alignSelf: 'center', marginTop: moderateScale(25) }}>
                    <Text style={{ fontSize: moderateScale(15), color: theme.authentTitle, fontFamily: FontFamily.PoppinsSemiBold }}>GENERAL</Text>

                    <DrawerItem
                        icon={
                            <FastImage
                                source={IMAGES.propertyIcon}
                                style={{ width: moderateScale(30), height: moderateScale(30) }}
                                tintColor={isDark && theme.white || undefined}
                                resizeMode="contain"
                            />
                        }
                        title="Property Settings"
                        onPress={() => {
                            console.log('🔹 Property Settings button pressed');
                            props.navigation.closeDrawer();
                            props.navigation.navigate('PropertyListScreen');
                        }}
                    />

                    <DrawerItem
                        icon={<FastImage source={IMAGES.notificationIcon} style={{ width: moderateScale(30), height: moderateScale(30) }} tintColor={isDark && theme.white || undefined} resizeMode='contain' />}
                        title="Notifications & Message"
                        onPress={() => {
                            console.log('🔹 Notifications button pressed');
                            props.navigation.navigate('OwnerNotifcations');
                            props.navigation.closeDrawer();
                        }}
                    />

                    <DrawerItem
                        icon={<FastImage source={IMAGES.premiumIcon} style={{ width: moderateScale(30), height: moderateScale(30) }} tintColor={isDark && theme.white || undefined} resizeMode='contain' />}
                        title="Premium Plan"
                        onPress={() => {
                            console.log('🔹 Premium Plan button pressed');
                            props.navigation.navigate('OwnerPlans');
                            props.navigation.closeDrawer();
                        }}
                    />

                    <View style={styles.footer}>
                        <View style={styles.themeToggle}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                {isDark ? (
                                    <CustomLucideIcon name='Moon' size={moderateScale(25)} color={theme.white} />
                                ) : (
                                    <CustomLucideIcon name='SunMedium' size={moderateScale(25)} color={theme.themeColor} />
                                )}
                                <Text style={{ color: theme.black, fontFamily: FontFamily.PoppinsMedium, fontSize: moderateScale(13), marginBottom: -3, marginLeft: moderateScale(20) }}>
                                    {isDark ? 'Dark' : 'Light'} Theme
                                </Text>
                            </View>
                            <ToggleSwitch
                                isOn={isDark}
                                onColor={theme.themeGreen}
                                offColor={theme.borderColor}
                                size="small"
                                onToggle={toggleTheme}
                            />
                        </View>

                        <DrawerItem
                            icon={
                                <FastImage
                                    source={IMAGES.logoutIcon}
                                    style={{ width: moderateScale(30), height: moderateScale(30) }}
                                    tintColor={isDark && theme.white || undefined}
                                    resizeMode='contain'
                                />
                            }
                            title="Logout"
                            onPress={handleLogoutPress}
                        />

                        <TouchableOpacity
                            onPress={handleDeleteAccountPress}
                            activeOpacity={0.6}
                            style={styles.deleteAccBtn}
                            disabled={isDeleting} // Disable while loading
                        >
                            <Text style={{
                                color: isDeleting ? theme.gray : theme.themeRed,
                                fontFamily: FontFamily.PoppinsMedium,
                                fontSize: 16
                            }}>
                                {isDeleting ? 'Deleting Account...' : 'Delete Account'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={{ marginBottom: 30 }} />
            </ScrollView>

            <Popup
                visible={logoutPopup}
                type={'logout'}
                onClose={handleCloseLogoutPopup}
                handleLogout={handleLogout}
            />

            <Popup
                visible={deleteAccPopup}
                type={'deleteAccount'}
                onClose={handleCloseDeletePopup}
                handleLogout={handleDeleteAcc}
                isLoading={isDeleting} // Pass loading state to popup
            />
        </SafeAreaView>
    );
};

export default MyDrawer;

const getStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: theme.background,
            paddingHorizontal: moderateScale(10)
        },
        profileContainer: {
            flexDirection: 'row',
            width: '100%',
            alignItems: 'center',
            marginVertical: 20,
            padding: 10,
        },
        iconCircle: {
            height: moderateScale(40),
            width: moderateScale(40),
            alignItems: 'center',
            borderRadius: 100,
            backgroundColor: theme.white,
            borderWidth: 1,
            borderColor: theme.borderColor2,
            justifyContent: 'center',
        },
        divider: {
            borderBottomWidth: 0.5,
            borderColor: theme.themeColor,
            elevation: 5,
            marginBottom: 5,
        },
        footer: {
            width: '95%',
            alignSelf: 'center',
            paddingVertical: moderateScale(10),
            borderTopWidth: 0.5,
            borderColor: theme.borderColor,
            marginBottom: moderateScale(10),
        },
        themeToggle: {
            width: '100%',
            height: moderateScale(45),
            borderRadius: 8,
            justifyContent: 'space-between',
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: moderateScale(15),
            paddingHorizontal: moderateScale(10),
        },
        deleteAccBtn: {
            padding: 10,
            flexDirection: 'row',
            alignItems: 'center',
        },
    });