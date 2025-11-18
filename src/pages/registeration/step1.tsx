import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

import CustomInput from '../../components/input';
import Dropdown from '../../components/dropdown';
import Button from '../../components/button';

import { Step1Props } from './types';
import { showToast } from '../../components/toast';
import DateInput from '../../components/dateInput';

export default function Step1({
  s,
  scheme,
  firstName,
  lastName,
  countryCode,
  mobile,
  email,
  gender,
  otherGender,
  dob,
  age,
  showDOBPicker,
  rulesAgreed,
  rulesModal,
  setFirstName,
  setLastName,
  setCountryCode,
  setMobile,
  setEmail,
  setGender,
  setOtherGender,
  setDob,
  setShowDOBPicker,
  calculateAge,
  setRulesAgreed,
  setRulesModal,
  validateStep1,
  setStep,
}: Step1Props) {
  const theme = scheme === 'dark' ? 'dark' : 'light';

  const countryCodeItems = [
    { label: '+91', value: '+91' },
    { label: '+1', value: '+1' },
  ];

  const genderItems = [
    { label: 'Select gender', value: '' },
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'Prefer not to say', value: 'na' },
    { label: 'Others', value: 'others' },
  ];

  return (
    <>
      <View style={s.rowEven}>
        <View style={s.flex1MarginRight8}>
          <CustomInput
            label="First name"
            value={firstName}
            onChangeText={setFirstName}
          />
        </View>

        <View style={s.flex1}>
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
          items={countryCodeItems}
          containerStyle={s.marginRight12}
        />

        <View style={s.flex1}>
          <CustomInput
            label="Mobile number"
            value={mobile}
            keyboardType="numeric"
            onChangeText={setMobile}
          />
        </View>
      </View>

      {/* EMAIL */}
      <CustomInput
        label="Email"
        value={email}
        keyboardType="email-address"
        onChangeText={setEmail}
      />

      <View style={s.rowEven}>
        <Dropdown
          containerStyle={s.flex1}
          selectedValue={gender}
          onValueChange={setGender}
          items={genderItems}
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
        <DateInput
          value={dob}
          onPress={() => setShowDOBPicker(true)}
          containerStyle={s.flex1}
        />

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

      <View style={s.rowCenterAligned}>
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
            showToast({
              type: 'error',
              title: 'Missing details',
              message: missing.join(', '),
              theme,
            });
            return;
          }

          setStep(2);
        }}
      />
    </>
  );
}
