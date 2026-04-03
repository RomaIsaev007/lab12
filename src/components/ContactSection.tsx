import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export function ContactSection() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (email && phone && message) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact Information</Text>
      <TextInput
        style={styles.input}
        placeholder="your@email.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="+1 234 567 8900"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Your message..."
        value={message}
        onChangeText={setMessage}
        multiline
      />
      <TouchableOpacity 
        style={[styles.button, (!email || !phone || !message) && { backgroundColor: '#ccc' }]} 
        onPress={handleSubmit}
        disabled={!email || !phone || !message}
      >
        <Text style={styles.buttonText}>Send Message</Text>
      </TouchableOpacity>
      {submitted && <Text style={{ color: 'green', marginTop: 10 }}>Message sent!</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#fff', margin: 16, borderRadius: 16, elevation: 4 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  input: { backgroundColor: '#f5f5f5', borderRadius: 8, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: '#eee' },
  button: { backgroundColor: '#0066cc', padding: 16, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});