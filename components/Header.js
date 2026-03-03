import { View, Text, StyleSheet } from 'react-native'

function Header() {
    return (
        <View style={styles.header}>
            <Text style={styles.headerText}>Szarufa</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
    backgroundColor: '#238ba9',
    padding: '10px',
    width: '10%',
    alignItems: 'center',
  },
  headerText: {
    color: 'white',
    fontSize: '34px',
  },
})
export default Header