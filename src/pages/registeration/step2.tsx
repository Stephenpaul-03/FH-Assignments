import React from "react";
import { View } from "react-native";
import { Step2Props } from "./types";
import Step2Add from "./step2add";
import Step2Update from "./step2update";
import Step2Delete from "./step2delete";
import Button from "../../components/button";
import { showToast } from "../../components/toast";

export default function Step2({
  s,
  action,
  entity,
  form,
  setForm,
  validateStep2,
  setStep,
}: Step2Props) {
  const update = (field: string, value: any) => {
    setForm((prev: any) => ({ ...prev, [field]: value }));
  };

  const renderForm = () => {
    switch (action) {
      case "add":
        return <Step2Add s={s} entity={entity} form={form} update={update} />;
      case "update":
        return <Step2Update s={s} entity={entity} form={form} update={update} setForm={setForm}/>;
      case "delete":
        return <Step2Delete s={s} entity={entity} form={form} update={update} />;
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
                type: "error",
                title: "Missing fields",
                message: missing.join(", "),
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
