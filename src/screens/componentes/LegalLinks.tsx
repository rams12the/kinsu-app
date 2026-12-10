
import { useState } from 'react';

import {
  View,
  Text,
  Modal,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Keyboard,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const terms = [
  {
    title: '1. Sobre Kinsu',
    text: 'Kinsu es un prototipo académico diseñado para facilitar la búsqueda y contratación de profesionales de servicios domésticos.',
  },
  {
    title: '2. Uso de la aplicación',
    text: 'Esta versión tiene fines educativos y de demostración. Las solicitudes, ofertas y contrataciones son simuladas y no representan servicios reales.',
  },
  {
    title: '3. Responsabilidades del usuario',
    text: 'El usuario deberá utilizar la aplicación de manera responsable y evitar introducir información personal de terceros sin autorización.',
  },
  {
    title: '4. Pagos y contrataciones',
    text: 'Los precios, pagos y comprobantes mostrados son de demostración. Esta versión no realiza transacciones financieras reales.',
  },
  {
    title: '5. Disponibilidad',
    text: 'Las funcionalidades podrán modificarse durante el desarrollo del proyecto.',
  },
];

const privacy = [
  {
    title: '1. Información utilizada',
    text: 'El prototipo permite ingresar nombre, teléfono, correo, dirección, fotografías y descripciones de solicitudes. Para las pruebas se recomienda utilizar datos ficticios.',
  },
  {
    title: '2. Finalidad',
    text: 'La información ingresada se utiliza para demostrar el funcionamiento del registro, las solicitudes, las ofertas y el historial de servicios.',
  },
  {
    title: '3. Almacenamiento',
    text: 'Kinsu no cuenta actualmente con una base de datos propia. Los datos de las solicitudes se mantienen temporalmente durante la sesión de demostración.',
  },
  {
    title: '4. Permisos',
    text: 'La aplicación puede solicitar acceso a la cámara y a la galería para agregar fotografías. Estos permisos pueden modificarse desde los ajustes del dispositivo.',
  },
  {
    title: '5. Versiones futuras',
    text: 'Antes de ofrecer servicios reales, se deberá publicar un aviso de privacidad definitivo que identifique al responsable del tratamiento y los mecanismos para ejercer los derechos correspondientes.',
  },
];

export default function LegalLinks() {

  const [document, setDocument] =
    useState<'terms' | 'privacy' | null>(null);

  const sections =
    document === 'terms' ? terms : privacy;

  const openDocument = (
    type: 'terms' | 'privacy'
  ) => {
    Keyboard.dismiss();
    setDocument(type);
  };

  return (
    <>

      <Text style={styles.disclaimer}>
        Al continuar aceptas los{' '}

        <Text
          style={styles.link}
          onPress={() => openDocument('terms')}
        >
          Términos y condiciones
        </Text>

        {' '}y el{' '}

        <Text
          style={styles.link}
          onPress={() => openDocument('privacy')}
        >
          Aviso de privacidad
        </Text>

      </Text>

      <Modal
        visible={document !== null}
        animationType="slide"
        presentationStyle="fullScreen"
        onRequestClose={() => setDocument(null)}
      >

        <SafeAreaView style={styles.container}>

          <View style={styles.header}>

            <TouchableOpacity
              onPress={() => setDocument(null)}
              hitSlop={12}
            >
              <Ionicons
                name="arrow-back"
                size={26}
                color="#F2F2F2"
              />
            </TouchableOpacity>

            <Text style={styles.brand}>
              kinsu
            </Text>

          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
          >

            <Text style={styles.label}>
              INFORMACIÓN LEGAL
            </Text>

            <Text style={styles.title}>
              {document === 'terms'
                ? 'Términos y condiciones'
                : 'Aviso de privacidad'}
            </Text>

            <Text style={styles.subtitle}>
              Versión de demostración académica
            </Text>

            {sections.map(section => (

              <View
                key={section.title}
                style={styles.section}
              >

                <Text style={styles.sectionTitle}>
                  {section.title}
                </Text>

                <Text style={styles.sectionText}>
                  {section.text}
                </Text>

              </View>

            ))}

          </ScrollView>

          <TouchableOpacity
            style={styles.button}
            onPress={() => setDocument(null)}
          >

            <Text style={styles.buttonText}>
              Regresar
            </Text>

            <Ionicons
              name="arrow-forward"
              size={24}
              color="#050505"
            />

          </TouchableOpacity>

        </SafeAreaView>

      </Modal>

    </>
  );
}

const styles = StyleSheet.create({
  disclaimer: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    lineHeight: 16,
    color: '#8E8E8E',
    textAlign: 'center',
    marginTop: 12,
  },

  link: {
    textDecorationLine: 'underline',
    color: '#A3A3A3',
  },

  container: {
    flex: 1,
    backgroundColor: '#050505',
    paddingHorizontal: 24,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 18,
  },

  brand: {
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontSize: 32,
    color: '#F2F2F2',
  },

  content: {
    paddingBottom: 30,
  },

  label: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    letterSpacing: 1,
    color: '#8E8E8E',
    marginTop: 15,
  },

  title: {
    fontFamily: 'Inter_500Medium',
    fontSize: 36,
    lineHeight: 44,
    letterSpacing: -1.5,
    color: '#F2F2F2',
    marginTop: 12,
  },

  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#8E8E8E',
    marginTop: 8,
    marginBottom: 30,
  },

  section: {
    marginBottom: 24,
  },

  sectionTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 17,
    color: '#F2F2F2',
    marginBottom: 8,
  },

  sectionText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 23,
    color: '#A3A3A3',
  },

  button: {
    backgroundColor: '#EDEDED',
    borderRadius: 8,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 12,
  },

  buttonText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 17,
    color: '#050505',
  },
});
