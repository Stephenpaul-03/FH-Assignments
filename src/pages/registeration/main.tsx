import React, { useState, useRef, useEffect } from 'react';
import { View, Text, ScrollView, Animated, useColorScheme } from 'react-native';

import { styles, darkStyles } from './styles';

import Step1 from './step1/step1';
import Step2 from './step2/step2';
import Step3 from './step3/step3';
import { showToast } from '../../components/toast';

export default function CrudWizard() {
  const scheme = useColorScheme();
  const s = scheme === 'dark' ? darkStyles : styles;

  const [step, setStep] = useState(1);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [action, setAction] = useState('');
  const [form, setForm] = useState({});
  const [entity, setEntity] = useState('');

  const fadeIn = () => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    fadeIn();
  }, [step]);

  const validateStep1 = () => {
    const missing = [];
    if (!action) missing.push('Action to Perform');
    if (!entity) missing.push('Entity to Perfom the action on');
    return missing;
  };

  const validateStep2 = () => {
    const missing: string[] = [];
    Object.entries(form).forEach(([key, value]) => {
      if (value === '' || value === null || value === undefined) {
        missing.push(key);
      }
    });
    return missing;
  };

  const handleSubmit = async () => {
    console.log('Submitting CRUD payload:', { action, form });

    showToast({
      type: 'success',
      title: 'Done',
      message: 'Your data has been submitted',
      theme: scheme === 'dark' ? 'dark' : 'light',
    });

    setAction('');
    setForm({});
    setStep(1);
  };

  const stepProps = {
    s,
    scheme,
    action,
    form,
    entity,
    setAction,
    setEntity,
    setForm,
    setStep,
    validateStep1,
    validateStep2,
    handleSubmit,
  };

  const progressDots = [1, 2, 3].map(n => (
    <View key={n} style={[s.progressDot, n === step && s.progressDotActive]} />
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
    </ScrollView>
  );
}
