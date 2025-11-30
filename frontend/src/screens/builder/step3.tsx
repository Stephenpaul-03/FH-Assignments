import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../../utils/usetheme';
import Button from '../../components/button';
import DateTimeField from '../../components/dateTime';
import { FormKeys } from '../../utils/zodSchema';
import Toast from 'react-native-toast-message';

type Props = {
  form: any;
  onChange: (k: FormKeys, v: any) => void;
  next: () => void;
  back: () => void;
  onClear?: () => void;
};

export default function Step3Schedule({
  form,
  onChange,
  next,
  back,
  onClear,
}: Props) {
  const { theme } = useTheme();

  const autoFillTimeIfMissing = (field: FormKeys, pairedField: FormKeys) => {
    if (!form[pairedField]) {
      const defaultTime = new Date();
      defaultTime.setHours(0, 0, 0, 0);

      onChange(pairedField, defaultTime);

      Toast.show({
        type: 'info',
        text1: 'Time Auto-Filled',
        text2: 'No time selected, using 00:00 by default',
      });
    }
  };

  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 16,
        justifyContent: 'space-between',
      }}
    >
      <View style={{ flex: 1 }}>
        <Text
          style={{
            color: theme.text,
            fontSize: 18,
            marginBottom: 20,
            fontWeight: '700',
            textAlign: 'center',
          }}
        >
          When should this promotion be active?
        </Text>

        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            gap: 20,
            marginBottom: 24,
          }}
        >
          <View style={{ flex: 1 }}>
            <DateTimeField
              label="Start Date"
              mode="date"
              value={form.startDate}
              onSelect={d => {
                onChange('startDate', d);
                autoFillTimeIfMissing('startDate', 'startTime');
              }}
            />
          </View>

          <View style={{ flex: 1 }}>
            <DateTimeField
              label="Start Time"
              mode="time"
              value={form.startTime}
              onSelect={d => onChange('startTime', d)}
              isStart={true}
            />
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            gap: 20,
            marginBottom: 16,
          }}
        >
          <View style={{ flex: 1 }}>
            <DateTimeField
              label="End Date"
              mode="date"
              value={form.endDate}
              onSelect={d => {
                onChange('endDate', d);
                autoFillTimeIfMissing('endDate', 'endTime');
              }}
            />
          </View>

          <View style={{ flex: 1 }}>
            <DateTimeField
              label="End Time"
              mode="time"
              value={form.endTime}
              onSelect={d => onChange('endTime', d)}
              relatedValue={form.startTime}
              isStart={false}
            />
          </View>
        </View>
      </View>
      <View style={{ flexDirection: 'row', gap: 12, marginBottom: 10 }}>
        <Button
          title="Previous Step"
          onPress={back}
          style={{
            flex: 1,
            backgroundColor: theme.card,
            borderWidth: 1,
            borderColor: theme.border,
          }}
        />

        <Button title="Next Step" onPress={next} style={{ flex: 1 }} />
      </View>
    </View>
  );
}
