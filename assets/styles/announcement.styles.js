import { StyleSheet,Dimensions } from "react-native";
import COLORS from "../../constants/colors";
const { width } = Dimensions.get("window");
const { height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container:{
    flexGrow:1,
    backgroundColor: COLORS.white,
    
   
},
      scrollViewStyle:{
        flex:1,
        backgroundColor:COLORS.white,
    },
    card:{
      padding:0,
      paddingTop:0,
  }, 
  headerInfoContainer:{
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop:3, // Tailwind's mt-5 = 20px
  },

  headerInfoContainerRight:{
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginLeft:20, // mx-4 = 16px on left and right
  },  

  userProfileImage:{
    width: 40,        // size-12 = 3rem = 48px
    height: 40,
    borderRadius: 24, // rounded-full = half of width/height
    backgroundColor:COLORS.lightgray,
  },  
   
  headerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 10,
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    profileButton: {
      marginRight: 12,
    },
    profileImage: {
      width: 44,
      height: 44,
      borderRadius: 22,
    },
    welcomeText: {
      fontSize: 16,
      fontWeight: '600',
      color: '#120D26',
      fontFamily:"Inter_18pt-Medium",
    },
    locationText: {
      fontSize: 14,
      color: '#747688',
      marginTop: 2,
    },
    notificationButton: {
      position: 'relative',
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: '#fff',
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    notificationBadge: {
      position: 'absolute',
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: '#FF0000',
      right: 12,
      top: 12,
      borderWidth: 1.5,
      borderColor: '#fff',
    },
    searchContainer: {
      flexDirection: 'row',
      paddingHorizontal: 20,
      marginTop: 10,
      marginBottom: 5,
    },
    searchInputContainer: {
      flex: 1,
      height: 54,
      backgroundColor: '#fff',
      borderRadius: 12,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 15,
      marginRight: 12,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    searchIcon: {
      marginRight: 10,
    },
    searchInput: {
      flex: 1,
      height: '100%',
      fontSize: 15,
      color: '#120D26',
    },
    filterButton: {
      width: 54,
      height: 54,
      borderRadius: 12,
      backgroundColor: '#5669FF',
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    categoriesContainer: {
      paddingHorizontal: 20,
      marginTop: 20,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: '#120D26',
      marginBottom: 15,
      fontFamily:"Inter_18pt-Bold",
    },
    categoryItem: {
      alignItems: 'center',
      marginRight: 16,
    },
    categoryIconContainer: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: '#fff',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    activeCategoryIconContainer: {
      backgroundColor: '#5669FF',
    },
    categoryText: {
      fontSize: 14,
      fontWeight: '500',
      color: '#747688',
      fontFamily:"Inter_18pt-Medium",
    },
    activeCategoryText: {
      color: '#5669FF',
      fontWeight: '700',
      fontFamily:"Inter_18pt-Bold",
    },
    upcomingEventsContainer: {
      marginTop: 25,
      paddingLeft: 20,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingRight: 20,
      marginBottom: 15,
    },
    seeAllText: {
      fontSize: 14,
      fontWeight: '600',
      color: '#5669FF',
      fontFamily:"Inter_18pt-Medium",
    },
    eventCard: {
      width: 255,
      backgroundColor: '#fff',
      borderRadius: 16,
      marginRight: 16,
      marginBottom: 4,
      overflow: 'hidden',
      elevation: 3,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
    },
    fullWidthContainer: {
        width: '100%',    // equivalent to w-full
        height: 160,      // equivalent to h-40 (40 * 4 = 160)
        borderRadius: 8,  // equivalent to rounded-lg
      },
    eventCategoryBadge: {
      position: 'absolute',
      top: 10,
      right: 10,
      paddingHorizontal: 12,
      paddingVertical: 5,
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      borderRadius: 20,
    },
    eventCategoryText: {
      fontSize: 12,
      fontWeight: '700',
      color: '#5669FF',
      textTransform: 'capitalize',
    },
    eventCardContent: {
      padding: 16,
    },
    announcementTitle: {
      fontSize: 30,
      fontWeight: '900',
      color:COLORS.white,
      marginBottom: 2,
    },



    mapButton: {
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: '#5669FF',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: -25,
      elevation: 5,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 5,
    },
    bottomPadding: {
      height: 80,
    },
    eventTypeContainer:{
        display:"flex",
        flexDirection:"row",
        alignItems:"center",
        marginTop:10,
        justifyContent:"space-between",
    },
    eventContainerHeader:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",

    },
    recommendationHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      },
      recommendationTitle: {
        fontSize: 25, // Tailwind `text-2xl`
        fontWeight:"900", // Tailwind `font-rubik-bold`
        color:COLORS.black, // Replace with your theme's black-300 color
        marginLeft: 8,
        marginBottom:5,
        fontFamily:"Inter_18pt-Bold",
         // Tailwind `ml-2`
      },
      
    
    
      userInfo: {
        display: 'flex',
        flexDirection: 'row',
        marginTop: 8,  // equivalent to mt-2
      },
      announcementCardContainer: {
        flexDirection: 'column',   // flex-col
        alignItems: 'flex-start',  // items-start
        width: 320,                // w-60 = 15rem = 240px
        height: 230,               // h-80 = 20rem = 320px
        position: 'relative' ,      // relative
        marginTop:10,
        marginLeft:15,
      },
      featuredImageContainer:{
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
      },
      featuredCardInfo:{
       
       
        position: 'absolute',
        bottom: 5,        // Tailwind's spacing scale: 5 = 20px
        width:"100%",
        marginLeft:8,
      },      
      
      
      featuredBackground: {
        width: '100%',
        height: '100%',
        position: 'absolute',
      },
      featuredCardContent: {
        flex: 1,
        justifyContent: 'flex-end',
        padding: 16,
      },
     

      eventImage:{
        width: '100%',    // equivalent to w-full
        height: '100%',      // equivalent to h-40 (40 * 4 = 160)
        borderRadius: 8
      },
  

      //Card Styles
      cardContainer:{
        display: 'flex',
        flexDirection: 'column',
        width: 160, // Tailwind `w-40` is 10rem = 160px
        justifyContent: 'space-between', // `justify-b` assumed as `justify-between`
        marginTop: 10,
        marginBottom:10, // Tailwind `mt-4` = 1rem = 16px
        paddingHorizontal: 12, // Tailwind `px-3` = 0.75rem = 12px
        paddingVertical: 16, // Tailwind `py-4` = 1rem = 16px
        borderRadius: 12, // Tailwind `rounded-lg` = 0.5rem = 8px or 12px depending on your config
        backgroundColor: '#FFFFFF', // Tailwind `bg-white`
        shadowColor: 'rgba(0, 0, 0, 0.7)', // Approximated from `shadow-black-100/70`
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5, // for Android shadow
        position: 'relative',
        marginRight:12, // Tailwind `relative`
      },
      cardInfo:{
        display: 'flex',         // flex
        flexDirection: 'column', // flex-col
        marginTop: 8,            // mt-2 (0.5rem = 8px)
      },
      cardEventImage:{
        width: '100%',        // w-full
        height: 160,          // h-40 = 10rem = 160px
        borderRadius: 12,     // rounded-lg (typically 12px in Tailwind)
      }
      ,
      cardEventTitle: {
        fontSize: 18,
        fontFamily:"Inter_18pt-Bold",
        fontWeight: '700',
        color: '#120D26',
        marginBottom: 8,
      },
      cardEventVenue: {
        fontSize: 14,
        fontFamily:"Inter_18pt-Bold",
          fontWeight: "900",
          color: '#666876',
        },
       cardInfoDown:{
        display: 'flex',           // flex
        flexDirection: 'row',      // flex-row
        alignItems: 'center',      // items-center
        justifyContent: 'space-between', // justify-between
        marginTop: 8,              // mt-2 (0.5rem = 8px)
      },
      cardInfoDownText:{
       fontSize:16,
       fontWeight:"900",
       fontFamily:"Inter_28pt-Bold",
      },
      cardHearIcon:{
        width: 20,     // w-5 = 1.25rem = 20px
        height: 20,    // h-5 = 20px
        marginRight: 8 // mr-2 = 0.5rem = 8px
      }
      
      
  });

  export default styles;