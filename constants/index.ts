import arrowDown from "../assets/icons/arrow-down.png"
import arrowRight from "../assets/icons/arrow-right.png"
import bag from "../assets/icons/bag.png"
import check from "../assets/icons/check.png"
import clock from "../assets/icons/clock.png"
import dollar from "../assets/icons/dollar.png"
import envelope from "../assets/icons/envelope.png"
import home from "../assets/icons/home.png"
import location from "../assets/icons/location.png"
import logout from "../assets/icons/logout.png"
import minus from "../assets/icons/minus.png"
import pencil from "../assets/icons/pencil.png"
import person from "../assets/icons/person.png"
import phone from "../assets/icons/phone.png"
import plus from "../assets/icons/plus.png"
import search from "../assets/icons/search.png"
import star from "../assets/icons/star.png"
import trash from "../assets/icons/trash.png"
import user from "../assets/icons/user.png"
import arrowBack from "../assets/icons/arrow-back.png"
import activity from "../assets/images/activity.png"
import bigsphere from "../assets/images/bigsphere.png"
import chart from "../assets/images/chart.png"
import circle from "../assets/images/circle.png"
import hat from "../assets/images/hat.png"
import loginGraphic from "../assets/images/loginGraphic.jpg"
import logo from "../assets/images/logo.png"
import map1 from "../assets/images/map1.png"
import message from "../assets/images/message.svg"
import nature from "../assets/images/nature.png"
import nft from '../assets/images/nft.png'
import profile from "../assets/images/profile.svg"
import quest from "../assets/images/quest.svg"
import road from "../assets/images/road.png"
import sphere from "../assets/images/sphere.png"
import sports from "../assets/images/sports.png"
import summit from '../assets/images/summit.jpg'
import urban from "../assets/images/urban.png"
import wallet from '../assets/images/wallet.png'

type ProfileStackParamList = {
  Wallet: undefined;
  NFTs: undefined;
};

interface ProfileButton {
    id: string;
    icon: any; // or use ImageSourcePropType from 'react-native'
    label: string;
    screen: keyof ProfileStackParamList;
  }
  
  export const profileButtons: ProfileButton[] = [
    {
      id: '1',
      icon: wallet,
      label: 'Wallet',
      screen: 'Wallet',
    },
    {
      id: '2',
      icon: nft,
      label: 'NFTs',
      screen: 'NFTs',
    },
  ];

export const colors =[ 
    {
    primary: "#D8E63C",
    secondary: "#17184B",
    tertiary: "#273287",
    quaternary: "#D6B4FC",
    accent: "#D3DDE7",
  },
]
export const nearbyPlaces = [
    { id: 1, name: "Central Park", distance: "0.5 km", type: "Park" },
    { id: 2, name: "Adventure Trail", distance: "1.2 km", type: "Trail" },
    { id: 3, name: "Mystery Cave", distance: "2.1 km", type: "Cave" },
    { id: 4, name: "Sunset Viewpoint", distance: "3.0 km", type: "Viewpoint" },
]

export const achievements =[
    { id: 1, title: "First Explorer", description: "Complete your first quest", icon: "trophy", earned: true },
    { id: 2, title: "Step Master", description: "Walk 10,000 steps in a day", icon: "footsteps", earned: true },
    { id: 3, title: "Trail Blazer", description: "Discover 5 new locations", icon: "compass", earned: false },
    { id: 4, title: "Social Explorer", description: "Complete a quest with friends", icon: "people", earned: false },
]
  export const explore = [
  {
    id: 1,
    title: "URBAN",
    image: urban,
    color: "#D33B0D",
  },
  {
    id: 2,
    title: "NATURE",
    image: nature,
    color: "#DF5A0C",
  },
  {
    id: 3,
    title: "SPORT",
    image: sports,
    color: "#084137",
  },
  {
    id: 4,
    title: "ROAD TRIP",
    image: road,
    color: "#EB920C",
  },
]

export const images = {
  arrowBack,
  arrowDown,
  arrowRight,
  bag,
  check,
  circle,
  clock,
  dollar,
  envelope,
  home,
  location,
  logout,
  minus,
  pencil,
  phone,
  person,
  plus,
  search,
  star,
  trash,
  user,
  quest,
  map1,
  activity,
  profile,
  logo,
  loginGraphic,
  message,
  sphere,
  bigsphere,
  hat,
  chart,
  wallet,
  nft,
  summit,
}
