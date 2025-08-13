import { images } from "../../constants";
import { TabBarIconProps } from "../../type";
import cn from "clsx";
import {  Tabs, router } from "expo-router";
import { Image, Text, View } from "react-native";

export default function TabLayout() {
    

    const TabBarIcon = ({focused, icon, title }: TabBarIconProps) => (
        <View className='tab-icon'>
            <Image source={icon} className='size-7' resizeMode='contain' tintColor={focused ? '#D8E63C': '#5D5F6D'}/>
            <Text className={cn('text-sm font-bold', focused ? 'text-primary': 'text-gray-100')}>
                {title}
            </Text>

        </View>
    )


    // Authentication
    const  isAuthenticated  = false;
    if( !isAuthenticated ) {
        router.push('/signin');
    }
         return (
          <Tabs
            //Tab Design
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: {
                    borderTopLeftRadius: 50,
                    borderTopRightRadius: 50,
                    borderBottomLeftRadius: 50,
                    borderBottomRightRadius: 50,
                    marginHorizontal: 20,
                    height: 80,
                    position: 'absolute',
                    bottom: 40,
                    backgroundColor: 'white',
                    shadowColor: '#1a1a1a',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 5,

                }
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ focused }) => <TabBarIcon title='Home' icon={images.sphere} focused={focused}/>
                }}
            />
            <Tabs.Screen
                name="search"
                options={{
                    title: 'Search',
                    tabBarIcon: ({ focused }) => <TabBarIcon title='Maps' icon={images.map1} focused={focused}/>
                }}
            />
            <Tabs.Screen
                name="activity"
                options={{
                    title: 'Activity',
                    tabBarIcon: ({ focused }) => <TabBarIcon title='  Plot' icon={images.chart} focused={focused}/>
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ focused }) => <TabBarIcon title='Profile' icon={images.hat} focused={focused}/>
                }}
            />
        </Tabs>
    );

}
