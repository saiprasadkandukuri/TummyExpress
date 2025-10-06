import { View, Text, StyleSheet, TouchableOpacity, TextInput, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';

export default function SignUpScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState(''); // Added for a more complete sign-up
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState(''); // Added for confirmation

  const handleSignUp = () => {

    if (!fullName || !email || !password || !confirmPassword) {
      return Alert.alert('Error', 'Please fill in all fields.');
    }
    if (password !== confirmPassword) {
      return Alert.alert('Error', 'Passwords do not match.');
    }

    Alert.alert('Success', `Account created for ${email}! Please log in.`);
    router.push('/login');
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/Gemini_Generated_Image_t6bdfjt6bdfjt6bd_bg_removed.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Join TummyExpress!</Text>
      <Text style={styles.subtitle}>Create your account to start ordering delicious meals.</Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        placeholderTextColor="#B0B0B0"
        value={fullName}
        onChangeText={setFullName}
        autoCapitalize="words"
      />
      <TextInput
        style={styles.input}
        placeholder="Email Address"
        placeholderTextColor="#B0B0B0"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#B0B0B0"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TextInput
        style={styles.input}
        placeholder="Confirm Password"
        placeholderTextColor="#B0B0B0"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
        <Text style={styles.signUpButtonText}>Create Account</Text>
      </TouchableOpacity>

      <View style={styles.loginContainer}>
        <Text style={styles.loginText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => router.push('/login')}>
          <Text style={styles.loginLink}>Log In</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1,justifyContent: 'center',alignItems: 'center',backgroundColor: '#121212',paddingHorizontal: 25,},
  logo: {width: '70%', height: 100,marginBottom: 30,},
  title: {fontSize: 24,fontWeight: 'bold',color: '#F0F0F0',marginBottom: 10,textAlign: 'center',},
  subtitle: {fontSize: 16,color: '#B0B0B0',marginBottom: 30,textAlign: 'center',},

  input: {width: '100%',backgroundColor: '#1e1e1e',color: '#F0F0F0',padding: 15,marginBottom: 15,borderRadius: 10,fontSize: 16,borderWidth: 1,borderColor: '#333',},

  signUpButton: {backgroundColor: '#3CB371', padding: 18,borderRadius: 10,width: '100%',marginTop: 20,elevation: 5,shadowColor: '#3CB371',shadowOpacity: 0.4,shadowRadius: 5,shadowOffset: { width: 0, height: 4 },},
  signUpButtonText: {color: '#fff',fontSize: 18,fontWeight: '700',textAlign: 'center',},

  loginContainer: {flexDirection: 'row',marginTop: 40,},
  loginText: {color: '#B0B0B0',fontSize: 16,},
  loginLink: {color: '#FF4500', fontSize: 16,fontWeight: '600',},
});