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

  const from = total === 0 ? 0 : page * pageSize + 1;
  const to = Math.min(total, (page + 1) * pageSize);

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
        onPress={() => setPage(Math.max(0, page - 1))}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 12,
          paddingVertical: 8,
          borderRadius: 20,
          borderWidth: 1,
          borderColor: theme.border,
        }}
      >
        <ChevronLeft size={16} color={theme.text} style={{ marginRight: 8 }} />
        <Text style={{ color: theme.text, fontWeight: '600' }}>Previous</Text>
      </TouchableOpacity>

      {/* Middle segment */}
      <TouchableOpacity onPress={onOpenPageSizeModal}>
        <View style={{ flexDirection: 'column', justifyContent:"center", alignItems:"center" }}>
          <Text style={{ color: theme.text }}>
            {total === 0 ? '0' : `${from}-${to} of ${total}`}
          </Text>

          <Text style={{ color: theme.muted, fontSize: 10 }}>
            ({pageSize} per page)
          </Text>
        </View>
      </TouchableOpacity>

      {/* Next */}
      <TouchableOpacity
        onPress={() => setPage(page + 1)}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 12,
          paddingVertical: 8,
          borderRadius: 20,
          borderWidth: 1,
          borderColor: theme.border,
        }}
      >
        <Text style={{ color: theme.text, fontWeight: '600' }}>Next</Text>
        <ChevronRight size={16} color={theme.text} style={{ marginLeft: 8 }} />
      </TouchableOpacity>
    </View>
  );
}
