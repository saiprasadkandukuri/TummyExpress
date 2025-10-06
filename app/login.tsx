import { View, Text, StyleSheet, TouchableOpacity, TextInput, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';


export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {

    if (!email || !password) {
      return Alert.alert('Error', 'Please enter both email and password.');
    }

    Alert.alert('Success', 'Login successful! Redirecting to menu...');
    router.push('/menu');
  };

  return (
    <View style={styles.container}>

      <Image
        source={require('../assets/Gemini_Generated_Image_t6bdfjt6bdfjt6bd_bg_removed.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Welcome Back to TummyExpress!</Text>

      <TextInput
        style={styles.input}
        placeholder="Email Address"
        placeholderTextColor="#B0B0B0"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.inputField}
          placeholder="Password"
          placeholderTextColor="#B0B0B0"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>


      <TouchableOpacity style={styles.forgotPassword} onPress={() => Alert.alert('Feature', 'Forgot Password functionality coming soon!')}>
        <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>Log In</Text>
      </TouchableOpacity>

      <View style={styles.signUpContainer}>
        <Text style={styles.signUpText}>Don't have an account? </Text>
        <TouchableOpacity onPress={() => router.push('/signup')}>
          <Text style={styles.signUpLink}>Sign Up</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1,justifyContent: 'center',alignItems: 'center',backgroundColor: '#121212',paddingHorizontal: 25,},
  logo: {width: '80%',height: 120,marginBottom: 40,},
  title: {fontSize: 24,fontWeight: 'bold',color: '#F0F0F0',marginBottom: 30,textAlign: 'center',},

  input: {width: '100%',backgroundColor: '#1e1e1e',color: '#F0F0F0',padding: 15,marginBottom: 15,borderRadius: 10,fontSize: 16,borderWidth: 1,borderColor: '#333',},
  inputContainer: {flexDirection: 'row',alignItems: 'center',width: '100%',backgroundColor: '#1e1e1e',borderRadius: 10,marginBottom: 15,borderWidth: 1,borderColor: '#333',},
  inputField: {flex: 1,color: '#F0F0F0',padding: 15,fontSize: 16,},
  icon: {paddingRight: 15,},
  loginButton: {backgroundColor: '#FF4500',padding: 18,borderRadius: 10,width: '100%',marginTop: 20,elevation: 5,shadowColor: '#FF4500',shadowOpacity: 0.4,shadowRadius: 5,shadowOffset: { width: 0, height: 4 },},
  loginButtonText: {color: '#fff',fontSize: 18,fontWeight: '700',textAlign: 'center',},

  forgotPassword: {alignSelf: 'flex-end',marginBottom: 30,},
  forgotPasswordText: {color: '#B0B0B0',fontSize: 14,},
  signUpContainer: {flexDirection: 'row',marginTop: 40,},
  signUpText: {color: '#B0B0B0',fontSize: 16,},
  signUpLink: {color: '#3CB371',fontSize: 16,fontWeight: '600',},
});