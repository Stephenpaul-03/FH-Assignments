import React from 'react';
import { View, Text } from 'react-native';
import Button from '../../components/button';
import { Step3Props } from './types';

export default function Step3({
  s,
  firstName, lastName,
  email,
  countryCode, mobile,
  dob,
  age,
  tshirt,
  events,
  setStep,
  handleSubmit
}: Step3Props) {

  return (
    <>
      <Text style={s.title}>Review your details</Text>

      <View style={s.reviewContainer}>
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

      <View style={s.rowSpaceBetweenTop20}>
        <View style={s.flex1MarginRight8}>
          <Button title="Back" onPress={() => setStep(2)} />
        </View>

        <View style={s.flex1MarginLeft8}>
          <Button title="Submit" onPress={handleSubmit} />
        </View>
      </View>
    </>
  );
}
