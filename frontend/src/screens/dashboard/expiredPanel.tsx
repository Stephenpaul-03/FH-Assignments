import React from 'react';
import { View, Text } from 'react-native';
import Accordion from '../../components/accordion'; // adjust import path
import Item from '../../components/item';
import PaginationControls from '../../components/paginationControls'; // you will create this later
import { useTheme } from '../../utils/usetheme';
import { Promotion } from '../../types/types';

interface ExpiredPanelProps {
  open: boolean;
  onToggleOpen: () => void;

  promotions: Promotion[];
  pageData: Promotion[];
  total: number;

  page: number;
  setPage: (n: number) => void;

  pageSize: number;
  onOpenPageSizeModal: () => void;

  onOpenDetails: (promo: Promotion) => void;
  onDelete: (promo: Promotion) => void;
}

export default function ExpiredPanel({
  open,
  onToggleOpen,

  promotions,
  pageData,
  total,

  page,
  setPage,

  onOpenDetails,
  pageSize,
  onOpenPageSizeModal,

  onDelete,
}: ExpiredPanelProps) {
  const { theme } = useTheme();

  return (
    <Accordion
      title={`Expired Promotions (${promotions.length})`}
      open={open}
      onPress={onToggleOpen}
    >
      {promotions.length === 0 ? (
        <Text style={{ color: theme.text }}>No expired promotions</Text>
      ) : (
        <>
          {pageData.map(promo => (
            <Item
              key={promo.id}
              name={promo.title}
              code={promo.code}
              value={promo.value}
              status="expired"
              onDelete={() => onDelete(promo)}
              onPress={() => onOpenDetails(promo)}
            />
          ))}

          <PaginationControls
            total={total}
            page={page}
            setPage={setPage}
            pageSize={pageSize}
            onOpenPageSizeModal={onOpenPageSizeModal}
          />
        </>
      )}
    </Accordion>
  );
}
