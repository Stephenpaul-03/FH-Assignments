import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../utils/usetheme';

import ActivePanel from './activePanel';
import InactivePanel from './inactivePanel';
import ExpiredPanel from './expiredPanel';

import PageSizeModal from '../../components/pageSizeModal';
import SortModal from '../../components/sortModal';
import FilterModal from '../../components/filterModal';

import ConfigRow from './configRow';
import LoadingScreen from './loadingScreen';
import ConfirmDialog from '../../components/confirmDialog';

import {
  useGetPromotionsQuery,
  useUpdateStatusMutation,
  useDeletePromotionMutation,
} from '../../api/client';

import { useAccordion } from '../../hooks/useAccordion';
import { usePromotionTransforms } from '../../hooks/usePromotionTransforms';
import { usePromotionActions } from '../../hooks/usePromotionActions';

import { SortOption } from './utils';
import { Promotion } from '../../types/types';
import Modal from '../../components/modal';
import PromotionDetails from '../../components/itemDetails';

export default function DashboardScreen() {
  const { theme } = useTheme();
  const { openActive, openInactive, openExpired, toggleAccordion } =
    useAccordion('active');
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [pageSizeModal, setPageSizeModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<{ type: string | null }>({ type: null });
  const [sortOption, setSortOption] = useState<SortOption>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc' | null>(
    null,
  );
  const [pageSize, setPageSize] = useState(3);
  const [pageActive, setPageActive] = useState(0);
  const [pageInactive, setPageInactive] = useState(0);
  const [pageExpired, setPageExpired] = useState(0);
  const [selectedItem, setSelectedItem] = useState<Promotion | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const {
    data: promotions,
    isLoading,
    isError,
    isSuccess,
  } = useGetPromotionsQuery();
  const [updateStatus] = useUpdateStatusMutation();
  const [deletePromo] = useDeletePromotionMutation();
  const onOpenDetails = (promo: Promotion) => {
    setSelectedItem(promo);
    setDetailsOpen(true);
  };
  const {
    confirmVisible,
    setConfirmVisible,
    confirmToggleVisible,
    setConfirmToggleVisible,
    toggleDialog,
    handleDeletePress,
    confirmDelete,
    handleTogglePress,
    confirmToggle,
  } = usePromotionActions({ updateStatus, deletePromo });

  useEffect(() => {
    setPageActive(0);
    setPageInactive(0);
    setPageExpired(0);
  }, [searchQuery, filter.type, sortOption, sortDirection, pageSize]);

  const {
    activePromos,
    inactivePromos,
    expiredPromos,
    activePageData,
    inactivePageData,
    expiredPageData,
  } = usePromotionTransforms({
    promotions,
    searchQuery,
    filter,
    sortOption,
    sortDirection,
    pageSize,
    pageActive,
    pageInactive,
    pageExpired,
  });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={{ paddingHorizontal: 18, paddingVertical: 12 }}>
        <Text style={{ color: theme.text, fontSize: 26, fontWeight: '700' }}>
          Promotions
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => console.log('create')}
        style={{
          marginHorizontal: 18,
          marginBottom: 10,
          paddingVertical: 14,
          borderRadius: 10,
          backgroundColor: theme.accent,
          alignItems: 'center',
        }}
      >
        <Text
          style={{ color: theme.background, fontSize: 16, fontWeight: '700' }}
        >
          Create Promotion
        </Text>
      </TouchableOpacity>

      <ConfigRow
        searchQuery={searchQuery}
        onChangeSearch={setSearchQuery}
        onOpenFilter={() => setFilterOpen(true)}
        onOpenSort={() => setSortOpen(true)}
        filterType={filter.type}
        sortOption={sortOption}
        sortDirection={sortDirection}
        onRemoveFilter={() => setFilter({ type: null })}
        onRemoveSort={() => setSortOption(null)}
        onRemoveDirection={() => setSortDirection(null)}
      />

      <LoadingScreen isLoading={isLoading} isError={isError} />

      {isSuccess && (
        <ScrollView
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
        >
          <ActivePanel
            open={openActive}
            onToggleOpen={() => toggleAccordion('active')}
            promotions={activePromos}
            pageData={activePageData}
            total={activePromos.length}
            page={pageActive}
            setPage={setPageActive}
            pageSize={pageSize}
            onOpenPageSizeModal={() => setPageSizeModal(true)}
            onToggleStatus={handleTogglePress}
            onDelete={handleDeletePress}
            onOpenDetails={onOpenDetails} // ⭐ NEW
          />

          <InactivePanel
            open={openInactive}
            onToggleOpen={() => toggleAccordion('inactive')}
            promotions={inactivePromos}
            pageData={inactivePageData}
            total={inactivePromos.length}
            page={pageInactive}
            setPage={setPageInactive}
            pageSize={pageSize}
            onOpenPageSizeModal={() => setPageSizeModal(true)}
            onToggleStatus={handleTogglePress}
            onDelete={handleDeletePress}
            onOpenDetails={onOpenDetails}
          />

          <ExpiredPanel
            open={openExpired}
            onToggleOpen={() => toggleAccordion('expired')}
            promotions={expiredPromos}
            pageData={expiredPageData}
            total={expiredPromos.length}
            page={pageExpired}
            setPage={setPageExpired}
            pageSize={pageSize}
            onOpenPageSizeModal={() => setPageSizeModal(true)}
            onDelete={handleDeletePress}
            onOpenDetails={onOpenDetails}
          />
        </ScrollView>
      )}

      <ConfirmDialog
        visible={confirmVisible}
        title="Delete Promotion"
        message="Are you sure?"
        cancelLabel="Cancel"
        confirmLabel="Delete"
        onCancel={() => setConfirmVisible(false)}
        onConfirm={confirmDelete}
      />

      <ConfirmDialog
        visible={confirmToggleVisible}
        title={toggleDialog.title}
        message={toggleDialog.message}
        cancelLabel="Cancel"
        confirmLabel="Yes"
        onCancel={() => setConfirmToggleVisible(false)}
        onConfirm={confirmToggle}
      />

      <FilterModal
        visible={filterOpen}
        onClose={() => setFilterOpen(false)}
        selectedType={filter.type}
        onSelectType={type => setFilter({ type })}
      />

      <SortModal
        visible={sortOpen}
        onClose={() => setSortOpen(false)}
        sortOption={sortOption}
        sortDirection={sortDirection}
        onChangeOption={setSortOption}
        onChangeDirection={setSortDirection}
      />

      <PageSizeModal
        visible={pageSizeModal}
        onClose={() => setPageSizeModal(false)}
        onSelect={setPageSize}
      />
      <Modal boxStyle={{width:"95%"}} visible={detailsOpen} onClose={() => setDetailsOpen(false)}>
        {selectedItem && <PromotionDetails promo={selectedItem} />}
      </Modal>
    </SafeAreaView>
  );
}
