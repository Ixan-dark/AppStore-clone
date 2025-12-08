import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  filterButton: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginRight: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
    marginTop: 10,
    // Cross-platform shadow: iOS uses shadow* props, Android uses elevation
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  filterText:{
    fontSize:16,
    fontFamily:"Inter_18pt-Medium",
    
  }
});

export default styles;