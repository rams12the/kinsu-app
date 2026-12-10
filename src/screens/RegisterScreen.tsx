
import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import LegalLinks from './componentes/LegalLinks';

type RegisterProps = {
  onBack: () => void;
  onRegister: (name: string) => void;
};

export default function RegisterScreen({
  onBack,
  onRegister,
}: RegisterProps) {

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {

    if (!name.trim()) {
      Alert.alert('Nombre requerido', 'Escribe tu nombre completo.');
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      Alert.alert('Teléfono inválido', 'Introduce un número de 10 dígitos.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert('Correo inválido', 'Introduce un correo válido.');
      return;
    }

    if (password.length < 8) {
      Alert.alert(
        'Contraseña inválida',
        'La contraseña debe tener mínimo 8 caracteres.'
      );
      return;
    }

    onRegister(name.trim());
  };

  return (
    <View style={styles.container}>

      <Image
        source={require('../../assets/images/fondo.png')}
        style={styles.background}
        resizeMode="cover"
      />

      <SafeAreaView style={styles.safeArea}>

        <KeyboardAvoidingView
          style={styles.keyboard}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >

            <View style={styles.header}>

              <TouchableOpacity onPress={onBack}>
                <Text style={styles.backArrow}>←</Text>
              </TouchableOpacity>

              <Image
                source={require('../../assets/images/logo.png')}
                style={styles.logo}
                resizeMode="contain"
              />

            </View>

            <View style={styles.content}>

              <Text style={styles.title}>
                Crea tu <Text style={styles.italic}>cuenta</Text>
              </Text>

              <Text style={styles.subtitle}>
                Solo lo esencial para empezar
              </Text>

              <View style={styles.form}>

                <View style={styles.field}>

                  <Text style={styles.label}>
                    NOMBRE COMPLETO
                  </Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Tu nombre"
                    placeholderTextColor="#8E8E8E"
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                  />

                </View>

                <View style={styles.field}>

                  <Text style={styles.label}>
                    TELÉFONO
                  </Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Tu teléfono"
                    placeholderTextColor="#8E8E8E"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                    maxLength={10}
                  />

                </View>

                <View style={styles.field}>

                  <Text style={styles.label}>
                    CORREO
                  </Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Tu correo"
                    placeholderTextColor="#8E8E8E"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />

                </View>

                <View style={styles.field}>

                  <Text style={styles.label}>
                    CONTRASEÑA
                  </Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Mínimo 8 caracteres"
                    placeholderTextColor="#8E8E8E"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    autoCapitalize="none"
                    autoCorrect={false}
                  />

                </View>

              </View>

              <Text style={styles.privacy}>
                ♙  Tus datos solo los verá{' '}
                <Text style={styles.privacyBold}>
                  el trabajador que tu elijas
                </Text>
              </Text>

            </View>

            <View style={styles.footer}>

              <TouchableOpacity
                style={styles.button}
                activeOpacity={0.8}
                onPress={handleRegister}
              >

                <Text style={styles.buttonText}>
                  Crear cuenta
                </Text>

                <Text style={styles.buttonArrow}>→</Text>

              </TouchableOpacity>

              <Text style={styles.terms}>
                Al continuar aceptas los{' '}
                <Text style={styles.link}>Términos</Text>
                {' '}y el{' '}
                <Text style={styles.link}>
                  Aviso de privacidad
                </Text>
              </Text>

            </View>

          </ScrollView>

        </KeyboardAvoidingView>

      </SafeAreaView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
  },

  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: 0.6,
  },

  safeArea: {
    flex: 1,
    paddingHorizontal: 24,
  },

  keyboard: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
  },

  backArrow: {
    fontSize: 30,
    color: '#F2F2F2',
  },

  logo: {
    width: 42,
    height: 42,
  },

  content: {
    marginTop: 75,
  },

  title: {
    fontFamily: 'Inter_500Medium',
    fontSize: 40,
    lineHeight: 54,
    letterSpacing: -1.5,
    color: '#F2F2F2',
  },

  italic: {
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontSize: 44,
    letterSpacing: 0,
  },

  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#8E8E8E',
    marginTop: 4,
  },

  form: {
    marginTop: 40,
  },

  field: {
    marginBottom: 25,
    borderBottomWidth: 1,
    borderBottomColor: '#2B2B2B',
  },

  label: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    letterSpacing: 1.4,
    color: '#A3A3A3',
  },

  input: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: '#F2F2F2',
    paddingTop: 8,
    paddingBottom: 12,
  },

  privacy: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: '#8E8E8E',
    marginTop: 5,
    lineHeight: 18,
  },

  privacyBold: {
    fontFamily: 'Inter_500Medium',
    color: '#F2F2F2',
  },

  footer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingTop: 45,
  },

  button: {
    backgroundColor: '#EDEDED',
    height: 54,
    borderRadius: 7,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  buttonText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: '#050505',
  },

  buttonArrow: {
    fontSize: 28,
    color: '#050505',
  },

  terms: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    color: '#8E8E8E',
    textAlign: 'center',
    marginTop: 14,
  },

  link: {
    textDecorationLine: 'underline',
  },
});
