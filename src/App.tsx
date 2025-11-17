import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Modal,
  Animated,
  useColorScheme,
  Alert,
} from 'react-native';

import CustomInput from './components/input';
import Dropdown from './components/dropdown';
import Button from './components/button';
import DateTimePicker from '@react-native-community/datetimepicker';

import { styles, darkStyles } from './Styles';

export default function App() {
  const scheme = useColorScheme();
  const s = scheme === 'dark' ? darkStyles : styles;

  const [step, setStep] = useState<number>(1);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('+91');
  const [mobile, setMobile] = useState<string>('');
  const [email, setEmail] = useState<string>('');

  const [gender, setGender] = useState<string>(''); // placeholder
  const [otherGender, setOtherGender] = useState<string>('');

  const [dob, setDob] = useState<Date | null>(null);
  const [age, setAge] = useState<number | null>(null);
  const [showDOBPicker, setShowDOBPicker] = useState<boolean>(false);

  const [rulesAgreed, setRulesAgreed] = useState<boolean>(false);
  const [rulesModal, setRulesModal] = useState<boolean>(false);

  const [tshirt, setTshirt] = useState<string>('');
  const [events, setEvents] = useState<string[]>([]);

  const tshirtSizes: string[] = ['S', 'M', 'L', 'XL', 'XXL'];
  const eventList = [
    { label: 'Hackathon', value: 'hack' },
    { label: 'Robowars', value: 'robowars' },
    { label: 'Valorant', value: 'valorant' },
    { label: 'Dance', value: 'dance' },
  ];

  const fadeIn = () => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 250,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    fadeIn();
  }, [step]);

  const calculateAge = (date: Date | null) => {
    if (!date) {
      setAge(null);
      return;
    }
    const diff = Date.now() - date.getTime();
    const ageDate = new Date(diff);
    const calculated = Math.abs(ageDate.getUTCFullYear() - 1970);
    setAge(calculated);
  };

  const toggleEvent = (value: string) => {
    setEvents(prev =>
      prev.includes(value)
        ? prev.filter(v => v !== value)
        : [...prev, value]
    );
  };

  const validateStep1 = () => {
    const missing: string[] = [];

    if (!firstName.trim()) missing.push('First name');
    if (!lastName.trim()) missing.push('Last name');
    if (!mobile.trim()) missing.push('Mobile number');
    if (!email.trim()) missing.push('Email');
    if (!gender) missing.push('Gender');
    if (gender === 'others' && !otherGender.trim()) missing.push('Specified gender');
    if (!dob) missing.push('Date of birth');
    if (!rulesAgreed) missing.push('Agreement to rules');

    return missing;
  };

  const validateStep2 = () => {
    const missing: string[] = [];
    if (!tshirt) missing.push('T shirt size');
    if (events.length === 0) missing.push('At least one event');
    return missing;
  };

  const resetAll = () => {
    setFirstName('');
    setLastName('');
    setCountryCode('+91');
    setMobile('');
    setEmail('');
    setGender('');
    setOtherGender('');
    setDob(null);
    setAge(null);
    setRulesAgreed(false);
    setTshirt('');
    setEvents([]);
  };

  const handleSubmit = () => {
    const payload = {
      firstName,
      lastName,
      countryCode,
      mobile,
      email,
      gender: gender === 'others' ? otherGender : gender,
      dob,
      age,
      tshirt,
      events,
    };

    console.log('Submitted Data:', payload);
    Alert.alert('Registration submitted successfully.');

    resetAll();
    setStep(1);
  };

  const renderProgress = () => (
    <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 20 }}>
      {[1, 2, 3].map(n => (
        <View
          key={n}
          style={{
            width: 12,
            height: 12,
            borderRadius: 6,
            marginHorizontal: 6,
            backgroundColor: n === step ? '#007bff' : '#aaa',
          }}
        />
      ))}
    </View>
  );

  const renderPill = (label: string, selected: boolean, onPress: () => void) => (
    <TouchableOpacity
      onPress={onPress}
      style={{
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        marginRight: 10,
        marginBottom: 10,
        backgroundColor: selected ? '#007bff' : 'transparent',
        borderColor: selected ? '#007bff' : '#888',
      }}
    >
      <Text style={{ color: selected ? '#fff' : scheme === 'dark' ? '#fff' : '#000' }}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView contentContainerStyle={s.container}>
      {renderProgress()}

      <Animated.View style={{ opacity: fadeAnim, width: '100%' }}>
        <View style={s.innerContainer}>
          {step === 1 && (
            <>
              <View style={s.rowEven}>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <CustomInput
                    label="First name"
                    value={firstName}
                    onChangeText={setFirstName}
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <CustomInput
                    label="Last name"
                    value={lastName}
                    onChangeText={setLastName}
                  />
                </View>
              </View>

              <View style={s.rowEven}>
                <Dropdown
                  selectedValue={countryCode}
                  small
                  onValueChange={setCountryCode}
                  items={[
                    { label: '+91', value: '+91' },
                    { label: '+1', value: '+1' },
                    { label: '+44', value: '+44' },
                  ]}
                  containerStyle={{ marginRight: 12 }}
                />

                <View style={{ flex: 1 }}>
                  <CustomInput
                    label="Mobile number"
                    value={mobile}
                    keyboardType="numeric"
                    onChangeText={setMobile}
                  />
                </View>
              </View>

              <CustomInput
                label="Email"
                value={email}
                keyboardType="email-address"
                onChangeText={setEmail}
              />

              <View style={s.rowEven}>
                <Dropdown
                  containerStyle={{ flex: 1 }}
                  selectedValue={gender}
                  onValueChange={setGender}
                  items={[
                    { label: 'Select gender', value: '' },
                    { label: 'Male', value: 'male' },
                    { label: 'Female', value: 'female' },
                    { label: 'Prefer not to say', value: 'na' },
                    { label: 'Others', value: 'others' },
                  ]}
                />

                {gender === 'others' && (
                  <CustomInput
                    label="Specify gender"
                    value={otherGender}
                    onChangeText={setOtherGender}
                  />
                )}
              </View>

              <View style={s.rowEven}>
                <TouchableOpacity
                  onPress={() => setShowDOBPicker(true)}
                  style={[s.input, { flex: 1 }]}
                >
                  <Text style={{ color: scheme === 'dark' ? '#ddd' : '#444' }}>
                    {dob ? dob.toDateString() : 'Date of birth'}
                  </Text>
                </TouchableOpacity>

                <View style={s.ageBox}>
                  <Text style={s.ageLabel}>Age</Text>
                  <Text style={s.ageValue}>{age !== null ? age : '-'}</Text>
                </View>
              </View>

              {showDOBPicker && (
                <DateTimePicker
                  value={dob || new Date(1995, 0, 1)}
                  mode="date"
                  display="default"
                  maximumDate={new Date()}
                  onChange={(event, selectedDate) => {
                    setShowDOBPicker(false);
                    if (selectedDate) {
                      setDob(selectedDate);
                      calculateAge(selectedDate);
                    }
                  }}
                />
              )}

              <TouchableOpacity
                onPress={() => setRulesModal(true)}
                style={s.rulesButton}
              >
                <Text style={s.rulesButtonText}>View rules</Text>
              </TouchableOpacity>

              <View style={[s.row, { alignItems: 'center' }]}>
                <TouchableOpacity
                  onPress={() => setRulesAgreed(!rulesAgreed)}
                  style={[s.checkbox, rulesAgreed && s.checkboxChecked]}
                >
                  {rulesAgreed && <Text style={s.checkboxMark}>✓</Text>}
                </TouchableOpacity>

                <Text style={s.ruleText}>I agree to the general rules</Text>
              </View>

              <Button
                title="Next"
                onPress={() => {
                  const missing = validateStep1();
                  if (missing.length > 0) {
                    Alert.alert('Missing details', 'Please fill: ' + missing.join(', '));
                    return;
                  }
                  setStep(2);
                }}
              />
            </>
          )}

          {step === 2 && (
            <>
              <Text style={s.sectionTitle}>Pick your T shirt size</Text>

              <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 10 }}>
                {tshirtSizes.map(size =>
                  renderPill(size, tshirt === size, () => setTshirt(size))
                )}
              </View>

              <Text style={[s.sectionTitle, { marginTop: 20 }]}>
                Select events you want to participate in
              </Text>

              <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 10 }}>
                {eventList.map(ev =>
                  renderPill(ev.label, events.includes(ev.value), () =>
                    toggleEvent(ev.value)
                  )
                )}
              </View>

              <View style={[s.row, { justifyContent: 'space-between', marginTop: 20 }]}>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Button title="Back" onPress={() => setStep(1)} />
                </View>

                <View style={{ flex: 1, marginLeft: 8 }}>
                  <Button
                    title="Next"
                    onPress={() => {
                      const missing = validateStep2();
                      if (missing.length > 0) {
                        Alert.alert('Missing details', 'Please fill: ' + missing.join(', '));
                        return;
                      }
                      setStep(3);
                    }}
                  />
                </View>
              </View>
            </>
          )}

          {step === 3 && (
            <>
              <Text style={s.title}>Review your details</Text>

              <View style={{ marginTop: 10 }}>
                <Text style={s.reviewLabel}>Full Name:</Text>
                <Text style={s.reviewValue}>{firstName} {lastName}</Text>

                <Text style={s.reviewLabel}>Email:</Text>
                <Text style={s.reviewValue}>{email}</Text>

                <Text style={s.reviewLabel}>Mobile:</Text>
                <Text style={s.reviewValue}>{countryCode} {mobile}</Text>

                <Text style={s.reviewLabel}>Date of Birth:</Text>
                <Text style={s.reviewValue}>{dob ? dob.toDateString() : '-'}</Text>

                <Text style={s.reviewLabel}>Age:</Text>
                <Text style={s.reviewValue}>{age}</Text>

                <Text style={s.reviewLabel}>T Shirt Size:</Text>
                <Text style={s.reviewValue}>{tshirt}</Text>

                <Text style={s.reviewLabel}>Events:</Text>
                <Text style={s.reviewValue}>{events.join(', ')}</Text>
              </View>

              <View style={[s.row, { justifyContent: 'space-between', marginTop: 20 }]}>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Button title="Back" onPress={() => setStep(2)} />
                </View>

                <View style={{ flex: 1, marginLeft: 8 }}>
                  <Button title="Submit" onPress={handleSubmit} />
                </View>
              </View>
            </>
          )}
        </View>
      </Animated.View>

      <Modal visible={rulesModal} transparent animationType="fade">
        <View style={s.modalOverlay}>
          <View style={s.modalCard}>
            <Text style={s.modalTitle}>General rules</Text>

            <Text style={s.modalText}>- Respect everyone</Text>
            <Text style={s.modalText}>- Keep the venue clean</Text>
            <Text style={s.modalText}>- No harassment</Text>
            <Text style={s.modalText}>- Follow event staff instructions</Text>

            <Button
              title="Close"
              onPress={() => setRulesModal(false)}
              style={{ marginTop: 20 }}
            />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
