import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { useTheme } from '../utils/usetheme';

interface PaginationControlsProps {
  page: number;
  setPage: (n: number) => void;
  total: number;
  pageSize: number;
  onOpenPageSizeModal?: () => void;
}

export default function PaginationControls({
  page,
  setPage,
  total,
  pageSize,
  onOpenPageSizeModal,
}: PaginationControlsProps) {
  const { theme } = useTheme();

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const isFirst = page === 0;
  const isLast = page === totalPages - 1;

  const goPrev = () => setPage(Math.max(0, page - 1));
  const goNext = () => setPage(Math.min(totalPages - 1, page + 1));

  const from = total === 0 ? 0 : page * pageSize + 1;
  const to = total === 0 ? 0 : Math.min(total, (page + 1) * pageSize);

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
      }}
    >
      {/* Previous */}
      <TouchableOpacity
        onPress={goPrev}
        disabled={isFirst}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 12,
          paddingVertical: 12,
          borderRadius: 20,
          borderWidth: 1,
          borderColor: theme.border,
          opacity: isFirst ? 0.4 : 1,
        }}
      >
        <ChevronLeft size={14} color={theme.text} />
      </TouchableOpacity>

      <TouchableOpacity onPress={onOpenPageSizeModal}>
        <View style={{ flexDirection: 'column', alignItems: 'center' }}>
          <Text style={{ color: theme.text }}>
            {total === 0 ? '0 of 0' : `${from}-${to} of ${total}`}
          </Text>
          <Text style={{ color: theme.muted, fontSize: 10 }}>
            ({pageSize} per page)
          </Text>
        </View>
      </TouchableOpacity>

      {/* Next */}
      <TouchableOpacity
        onPress={goNext}
        disabled={isLast}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 12,
          paddingVertical: 12,
          borderRadius: 20,
          borderWidth: 1,
          borderColor: theme.border,
          opacity: isLast ? 0.4 : 1,
        }}
      >
        <ChevronRight size={14} color={theme.text}/>
      </TouchableOpacity>
    </View>
  );
}
