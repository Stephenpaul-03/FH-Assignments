import React from 'react';
import { View } from 'react-native';
import { Step2Props } from '../utils/types';
import Step2Add from '../step2/step2add';
import Step2Update from '../step2/step2update';
import Step2Delete from '../step2/step2delete';
import Button from '../../../components/button';
import { showToast } from '../../../components/toast';
import { useCrudEntityData } from '../utils/usecrudentitydata';

export default function Step2({
  s,
  action,
  entity,
  form,
  setForm,
  validateStep2,
  setStep,
}: Step2Props) {
  const { categories, subcategories, ingredients, addons, items, loading } =
    useCrudEntityData(entity);

  const update = (field: string, value: any) => {
    setForm((prev: any) => ({ ...prev, [field]: value }));
  };

  const renderForm = () => {
    switch (action) {
      case 'add':
        return <Step2Add s={s} entity={entity} form={form} update={update} />;
      case 'update':
        return (
          <Step2Update
            s={s}
            entity={entity}
            form={form}
            update={update}
            setForm={setForm}
            categories={categories}
            subcategories={subcategories}
            ingredients={ingredients}
            addons={addons}
            items={items}
          />
        );
      case 'delete':
        return (
          <Step2Delete s={s} entity={entity} form={form} update={update} />
        );
      default:
        return null;
    }
  };

  return (
    <>
      {renderForm()}

      <View style={s.rowSpaceBetweenTop20}>
        <Button title="Back" onPress={() => setStep(1)} />

        <Button
          title="Next"
          onPress={() => {
            const missing = validateStep2();
            if (missing.length > 0) {
              showToast({
                type: 'error',
                title: 'Missing fields',
                message: missing.join(', '),
              });
              return;
            }
            setStep(3);
          }}
        />
      </View>
    </>
  );
}
