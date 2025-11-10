import { Image, StyleSheet, View, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={require('@/assets/images/avatar.png')} style={styles.avatar} />
        <Text style={styles.name}>Trần Quang Minh</Text>
        <Text style={styles.profession}>Sinh viên</Text>
        <Text style={styles.contact}>tquangminh3011@gmail.com</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
    backgroundColor: '#cccccc',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  profession: {
    fontSize: 18,
    color: 'gray',
    marginBottom: 16,
  },
  contact: {
    fontSize: 16,
    color: 'blue',
  },
});
