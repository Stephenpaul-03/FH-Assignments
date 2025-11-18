import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Modal, ScrollView, Animated, useColorScheme } from 'react-native';

import { styles, darkStyles } from './styles';
import Button from '../../components/button';

import Step1 from './step1';
import Step2 from './step2';
import Step3 from './step3';
import { showToast } from '../../components/toast';
import Pill from "../../components/pills";

export default function Registration() {
  const scheme = useColorScheme();
  const s = scheme === 'dark' ? darkStyles : styles;
  const [step, setStep] = useState(1);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState('');
  const [otherGender, setOtherGender] = useState('');
  const [dob, setDob] = useState<Date | null>(null);
  const [age, setAge] = useState<number | null>(null);
  const [showDOBPicker, setShowDOBPicker] = useState<boolean>(false);
  const [rulesAgreed, setRulesAgreed] = useState(false);
  const [rulesModal, setRulesModal] = useState(false);
  const [tshirt, setTshirt] = useState('');
  const [events, setEvents] = useState<string[]>([]);
  
  const tshirtSizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const eventList = [
    { label: 'Hackathon', value: 'hack' },
    { label: 'Robowars', value: 'robowars' },
    { label: 'Valorant', value: 'valorant' },
    { label: 'Dance', value: 'dance' }
  ];

  const fadeIn = () => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 250,
      useNativeDriver: true
    }).start();
  };

  useEffect(() => {
    fadeIn();
  }, [step]);

  const calculateAge = (date: Date | null) => {
    if (!date) return setAge(null);
    const diff = Date.now() - date.getTime();
    const ageDate = new Date(diff);
    setAge(Math.abs(ageDate.getUTCFullYear() - 1970));
  };

  const toggleEvent = (value: string) => {
    setEvents(prev =>
      prev.includes(value)
        ? prev.filter(v => v !== value)
        : [...prev, value]
    );
  };

  const validateStep1 = () => {
    const missing = [];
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
    const missing = [];
    if (!tshirt) missing.push('T shirt size');
    if (events.length === 0) missing.push('At least one event');
    return missing;
  };

  const resetForm = () => {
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
      events
    };

    console.log('Form Submitted JSON:', JSON.stringify(payload, null, 2));

    showToast({
      type: "success",
      title: "Registration submitted",
      message: "Your form has been saved",
      theme: scheme === 'dark' ? 'dark' : 'light',
    });

    resetForm();
    setStep(1);
  };

  const stepProps = {
    s,
    scheme,
    setStep,
    firstName, lastName, setFirstName, setLastName,
    countryCode, setCountryCode,
    mobile, setMobile,
    email, setEmail,
    gender, setGender,
    otherGender, setOtherGender,
    dob, setDob,
    age,
    showDOBPicker, setShowDOBPicker,
    calculateAge,
    rulesAgreed, setRulesAgreed,
    rulesModal, setRulesModal,
    validateStep1,
    tshirt, setTshirt,
    tshirtSizes,
    events, toggleEvent,
    eventList,
    Pill,
    validateStep2,
    handleSubmit
  };

  const progressDots = [1, 2, 3].map(n => (
    <View
      key={n}
      style={[
        s.progressDot,
        n === step && s.progressDotActive
      ]}
    />
  ));

  return (
    <ScrollView contentContainerStyle={s.container}>
      
      <View style={s.progressContainer}>{progressDots}</View>

      <Animated.View style={[{ opacity: fadeAnim }, s.fadeWrapper]}>
        <View style={s.innerContainer}>
          {step === 1 && <Step1 {...stepProps} />}
          {step === 2 && <Step2 {...stepProps} />}
          {step === 3 && <Step3 {...stepProps} />}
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
              style={s.modalCloseButton}
            />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
