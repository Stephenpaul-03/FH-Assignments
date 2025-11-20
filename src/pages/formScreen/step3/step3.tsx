import React from 'react';
import { View, Text } from 'react-native';
import Button from '../../../components/button';
import { Step3Props } from '../utils/types';

export default function Step3({
  s,
  action,
  form,
  setStep,
  handleSubmit,
}: Step3Props) {


  const renderRows = () => {
    return Object.entries(form).map(([key, value]) => (
      <View key={key} style={s.reviewRow}>
        <Text style={s.reviewLabel}>{key}:</Text>
        <Text style={s.reviewValue}>
          {value !== null && value !== undefined ? String(value) : '-'}
        </Text>
      </View>
    ));
  };

  return (
    <>
      <Text style={s.title}>Review before submitting</Text>

      <View style={s.reviewContainer}>
        <Text style={s.reviewLabel}>Action:</Text>
        <Text style={s.reviewValue}>{action}</Text>

        {renderRows()}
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
