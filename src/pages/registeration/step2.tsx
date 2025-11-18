import React from 'react';
import { View, Text } from 'react-native';

import Button from '../../components/button';
import { Step2Props } from './types';
import { showToast } from '../../components/toast';
import Pill from '../../components/pills';

export default function Step2({
  s,
  tshirt,
  tshirtSizes,
  events,
  eventList,
  setTshirt,
  toggleEvent,
  validateStep2,
  setStep,
}: Step2Props) {

  const renderTshirtPills = tshirtSizes.map(size => (
    <Pill
      key={size}
      label={size}
      selected={tshirt === size}
      onPress={() => setTshirt(size)}
    />
  ));

  const renderEventPills = eventList.map(ev => (
    <Pill
      key={ev.value}
      label={ev.label}
      selected={events.includes(ev.value)}
      onPress={() => toggleEvent(ev.value)}
    />
  ));

  return (
    <>
      <Text style={s.sectionTitle}>Pick your T shirt size</Text>

      <View style={s.pillGroup}>
        {renderTshirtPills}
      </View>

      <Text style={s.sectionTitleWithTopMargin}>
        Select events you want to participate in
      </Text>

      <View style={s.pillGroup}>
        {renderEventPills}
      </View>

      <View style={s.rowSpaceBetweenTop20}>
        <View style={s.flex1MarginRight8}>
          <Button title="Back" onPress={() => setStep(1)} />
        </View>

        <View style={s.flex1MarginLeft8}>
          <Button
            title="Next"
            onPress={() => {
              const missing = validateStep2();

              if (missing.length > 0) {
                showToast({
                  type: 'error',
                  title: 'Missing details',
                  message: missing.join(', '),
                  theme: 'light',
                });
                return;
              }

              setStep(3);
            }}
          />
        </View>
      </View>
    </>
  );
}
