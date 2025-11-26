import { useState } from "react";
import { Promotion } from "../types/types";

interface UpdateStatusArgs {
  id: string;
  data: {
    status: "active" | "inactive";
  };
}

interface UsePromotionActionsArgs {
  updateStatus: (args: UpdateStatusArgs) => any;
  deletePromo: (id: string) => any;
}

export function usePromotionActions({
  updateStatus,
  deletePromo,
}: UsePromotionActionsArgs) {
  // dialog visibility
  const [confirmVisible, setConfirmVisible] = useState<boolean>(false);
  const [confirmToggleVisible, setConfirmToggleVisible] = useState<boolean>(false);

  // pending actions
  const [pendingDelete, setPendingDelete] = useState<Promotion | null>(null);
  const [pendingToggle, setPendingToggle] = useState<Promotion | null>(null);
  const [pendingNextValue, setPendingNextValue] = useState<boolean | null>(null);

  // toggle dialog message
  const [toggleDialog, setToggleDialog] = useState<{
    title: string;
    message: string;
  }>({
    title: "",
    message: "",
  });

  /*---------------------------------------------------
    DELETE HANDLING
  ---------------------------------------------------*/
  const handleDeletePress = (promo: Promotion) => {
    setPendingDelete(promo);
    setConfirmVisible(true);
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    deletePromo(String(pendingDelete.id));
    setConfirmVisible(false);
    setPendingDelete(null);
  };

  /*---------------------------------------------------
    ACTIVE / INACTIVE TOGGLE HANDLING
  ---------------------------------------------------*/
  const handleTogglePress = (promo: Promotion, nextVal: boolean) => {
    if (promo.status === "expired") return; // can't toggle expired

    setPendingToggle(promo);
    setPendingNextValue(nextVal);

    const isActive = promo.status === "active";

    setToggleDialog({
      title: isActive ? "Move to Inactive?" : "Move to Active?",
      message: isActive
        ? "Do you want to deactivate this promotion? Customers will not be able to use it."
        : "Do you want to activate this promotion? Customers will immediately be able to use it.",
    });

    setConfirmToggleVisible(true);
  };

  const confirmToggle = () => {
    if (!pendingToggle || pendingNextValue === null) return;

    updateStatus({
      id: String(pendingToggle.id),
      data: {
        status: pendingNextValue ? "active" : "inactive",
      },
    });

    setConfirmToggleVisible(false);
    setPendingToggle(null);
    setPendingNextValue(null);
  };

  /*---------------------------------------------------
    RETURN API
  ---------------------------------------------------*/
  return {
    // visibility states
    confirmVisible,
    setConfirmVisible,
    confirmToggleVisible,
    setConfirmToggleVisible,

    // dialog content
    toggleDialog,

    // handlers
    handleDeletePress,
    confirmDelete,
    handleTogglePress,
    confirmToggle,
  };
}
