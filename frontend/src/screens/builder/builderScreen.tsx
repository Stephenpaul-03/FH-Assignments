import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../utils/usetheme';

import Step1Basic from './step1';
import Step2Value from './step2';
import Step3Schedule from './step3';
import Step4Review from './step4';

import { builderSchema, FormKeys } from '../../utils/zodSchema';
import Toast from 'react-native-toast-message';
import { Easing } from 'react-native';

import {
  useCreatePromotionMutation,
  useUpdatePromotionMutation,
} from '../../api/client';

import type {
  CreatePromotionInput,
  PromoStatus,
  Promotion,
} from '../../types/types';

import type { RouteProp, NavigationProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RootStackParamList } from '../../../App';
import { ArrowLeft, MoveLeft } from 'lucide-react-native';

export default function BuilderScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'Builder'>>();
  const editingPromo: Promotion | undefined = route.params?.promo;

  const [createPromotion] = useCreatePromotionMutation();
  const [updatePromotion] = useUpdatePromotionMutation();

  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');

  const translateX = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  const animate = () => {
    translateX.setValue(direction === 'forward' ? 400 : -400);
    opacity.setValue(0);

    Animated.parallel([
      Animated.timing(translateX, {
        toValue: 0,
        duration: 1000,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 750,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  };

  useEffect(() => {
    animate();
  }, [step]);

  type BuilderFormState = Record<FormKeys, any> & {
    promoType?: 'discount' | 'coupon';
  };

  const [form, setForm] = useState<BuilderFormState>({
    promoType: 'discount',
    name: '',
    description: '',
    valueType: 'percentage',
    value: '',
    minCost: '',
    usageLimit: '',
    startDate: null,
    startTime: null,
    endDate: null,
    endTime: null,
    couponCode: '',
  });

  const onChange = (k: string | FormKeys, v: any) => {
    setForm(prev => ({ ...prev, [k]: v }));
  };

  useEffect(() => {
    if (editingPromo) {
      setForm({
        promoType: editingPromo.code ? 'coupon' : 'discount',
        name: editingPromo.title,
        description: editingPromo.description ?? '',
        valueType:
          editingPromo.type === 'fixed'
            ? 'flat'
            : editingPromo.type === 'percentage'
            ? 'percentage'
            : 'item',
        value: editingPromo.value,
        minCost: editingPromo.min_order_value?.toString() ?? '',
        usageLimit: editingPromo.usage_limit?.toString() ?? '',
        startDate: new Date(editingPromo.start_datetime),
        startTime: new Date(editingPromo.start_datetime),
        endDate: new Date(editingPromo.end_datetime),
        endTime: new Date(editingPromo.end_datetime),
        couponCode: editingPromo.code ?? '',
      });
    }
  }, [editingPromo]);

  const clearStep = () => {
    setForm(prev => {
      if (step === 1) {
        return {
          ...prev,
          promoType: 'discount',
          name: '',
          description: '',
          couponCode: '',
        };
      }

      if (step === 2) {
        return {
          ...prev,
          valueType: 'percentage',
          value: '',
          minCost: '',
          usageLimit: '',
        };
      }

      if (step === 3) {
        return {
          ...prev,
          startDate: null,
          startTime: null,
          endDate: null,
          endTime: null,
        };
      }

      return prev;
    });
  };

  const validateStep = () => {
    try {
      if (step === 1) {
        builderSchema
          .pick({ name: true, description: true, couponCode: true })
          .parse(form);
      }
      if (step === 2) {
        builderSchema
          .pick({
            valueType: true,
            value: true,
            minCost: true,
            usageLimit: true,
          })
          .parse(form);
      }
      if (step === 3) {
        builderSchema
          .pick({
            startDate: true,
            startTime: true,
            endDate: true,
            endTime: true,
          })
          .parse(form);
      }
      return true;
    } catch (err: any) {
      Toast.show({
        type: 'error',
        text1: 'Missing Fields',
        text2: err.errors?.[0]?.message ?? 'Please check your entries',
      });
      return false;
    }
  };

  const next = () => {
    if (!validateStep()) return;
    setDirection('forward');
    setStep(s => s + 1);
  };

  const back = () => {
    if (step === 1) {
      navigation.goBack();
    } else {
      setDirection('back');
      setStep(s => s - 1);
    }
  };

  const submitFinal = async () => {
    try {
      const start = new Date(
        `${form.startDate.toDateString()} ${form.startTime.toTimeString()}`,
      );

      const end = new Date(
        `${form.endDate.toDateString()} ${form.endTime.toTimeString()}`,
      );

      const payload: CreatePromotionInput = {
        code: form.couponCode || undefined,
        title: form.name,
        description: form.description || null,
        type: form.valueType === 'flat' ? 'fixed' : form.valueType,
        value: form.value,
        start_datetime: start.toISOString(),
        end_datetime: end.toISOString(),
        status: 'active' as PromoStatus,
        usage_limit: Number(form.usageLimit) || null,
        usage_count: 0,
        min_order_value: Number(form.minCost) || null,
      };

      if (editingPromo) {
        await updatePromotion({ id: editingPromo.id, data: payload }).unwrap();
      } else {
        await createPromotion(payload).unwrap();
      }

      Toast.show({
        type: 'success',
        text1: 'Promotion Saved',
      });

      navigation.navigate('Dashboard');
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Failed',
        text2: 'Could not save promotion',
      });
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <Step1Basic
            form={form}
            onChange={onChange}
            next={next}
            back={back}
            onClear={clearStep}
          />
        );
      case 2:
        return (
          <Step2Value
            form={form}
            onChange={onChange}
            next={next}
            back={back}
            onClear={clearStep}
          />
        );
      case 3:
        return (
          <Step3Schedule
            form={form}
            onChange={onChange}
            next={next}
            back={back}
            onClear={clearStep}
          />
        );
      case 4:
        return (
          <Step4Review form={form} submitFinal={submitFinal} back={back} />
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: theme.border,
        }}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: 8,
            backgroundColor: theme.card,
            borderWidth: 1,
            borderColor: theme.border,
          }}
        >
          <ArrowLeft size={20} color={theme.text} />
          <Text
            style={{
              color: theme.text,
              fontSize: 16,
              fontWeight: '600',
            }}
          >
            Back
          </Text>
        </TouchableOpacity>

        <Text
          style={{
            flex: 1,
            textAlign: 'center',
            color: theme.text,
            fontSize: 20,
            fontWeight: '700',
            marginRight: 22,
          }}
        >
          Promotion Builder
        </Text>

        <TouchableOpacity onPress={clearStep}>
          <Text style={{ color: theme.accent, fontWeight: '600' }}>Clear</Text>
        </TouchableOpacity>
      </View>

      <View
        style={{
          paddingVertical: 10,
          backgroundColor: theme.card,
          borderBottomWidth: 1,
          borderBottomColor: theme.border,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: theme.text, fontWeight: '600' }}>
          Step {step} of 4
        </Text>
      </View>

      <View style={{ flex: 1 }}>
        <View
          style={{
            flex: 1,
            width: '100%',
            maxWidth: 600,
            alignSelf: 'center',
            overflow: 'hidden',
          }}
        >
          <Animated.View style={{ flex: 1, transform: [{ translateX }] }}>
            {renderStep()}
          </Animated.View>
        </View>
      </View>
    </SafeAreaView>
  );
}
