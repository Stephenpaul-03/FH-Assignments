import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../utils/usetheme';
import ActivePanel from './activePanel';
import InactivePanel from './inactivePanel';
import ExpiredPanel from './expiredPanel';
import PageSizeModal from '../../components/pageSizeModal';
import ConfigRow from './configRow';
import LoadingScreen from './loadingScreen';
import ConfirmDialog from '../../components/confirmDialog';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../App';
import { StackNavigationProp } from '@react-navigation/stack';
import {
  useGetPromotionsQuery,
  useUpdateStatusMutation,
  useDeletePromotionMutation,
} from '../../api/client';
import { useAccordion } from '../../hooks/useAccordion';
import { usePromotionTransforms } from '../../hooks/usePromotionTransforms';
import { usePromotionActions } from '../../hooks/usePromotionActions';
import { showToast } from '../../components/toast';
import { SortOption } from './utils';
import { Promotion } from '../../types/types';
import Modal from '../../components/modal';
import PromotionDetails from '../../components/itemDetails';
import FilterSortPanel from '../../components/filterSortModal';

export default function DashboardScreen() {
  const { theme } = useTheme();
  type NavProp = StackNavigationProp<RootStackParamList, 'Dashboard'>;
  const navigation = useNavigation<NavProp>();

  const { openActive, openInactive, openExpired, toggleAccordion } =
    useAccordion('active');

  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  const [pageSizeModal, setPageSizeModal] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');

  type FilterType = 'percentage' | 'fixed' | 'item' | null;
  type PromoCategory = 'coupon' | 'discount' | null;

  const [filter, setFilter] = useState<{
    category: PromoCategory;
    type: FilterType;
  }>({
    category: null,
    type: null,
  });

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
  const [refreshing, setRefreshing] = useState(false);

  const {
    data: promotions,
    isLoading,
    isError,
    isSuccess,
    refetch,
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
  }, [searchQuery, filter.category, filter.type, sortOption, sortDirection, pageSize]);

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

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await refetch();
    } finally {
      setRefreshing(false);
    }
  };

  const confirmToggleWithToast = async () => {
    await confirmToggle();
    showToast({
      type: 'success',
      title: 'Action Success',
      message: 'The promotion has been moved',
    });
  };

  const confirmDeleteWithToast = async () => {
    await confirmDelete();
    showToast({
      type: 'success',
      title: 'Promotion Deleted',
      message: 'The promotion has been removed',
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <View
        style={{
          paddingHorizontal: 18,
          paddingVertical: 14,
          borderBottomWidth: 1,
          borderColor: theme.border,
          backgroundColor: theme.card,
        }}
      >
        <Text
          style={{
            fontSize: 22,
            fontWeight: '700',
            color: theme.text,
          }}
        >
          Promotions
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => navigation.navigate('Builder')}
        style={{
          marginHorizontal: 18,
          marginTop: 16,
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
        category={filter.category}
        filterType={filter.type}
        sortOption={sortOption}
        sortDirection={sortDirection}
        onRemoveCategory={() =>
          setFilter((prev) => ({ ...prev, category: null }))
        }
        onRemoveFilter={() =>
          setFilter((prev) => ({ ...prev, type: null }))
        }
        onRemoveSort={() => setSortOption(null)}
        onRemoveDirection={() => setSortDirection(null)}
      />

      <LoadingScreen isLoading={isLoading} isError={isError} />

      {isSuccess && (
        <ScrollView
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={theme.text}
              colors={[theme.accent]}
            />
          }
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
            onOpenDetails={onOpenDetails}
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
        onConfirm={confirmDeleteWithToast}
      />

      <ConfirmDialog
        visible={confirmToggleVisible}
        title={toggleDialog.title}
        message={toggleDialog.message}
        cancelLabel="Cancel"
        confirmLabel="Yes"
        onCancel={() => setConfirmToggleVisible(false)}
        onConfirm={confirmToggleWithToast}
      />

      <FilterSortPanel
        open={filterOpen || sortOpen}
        selectedCategory={filter.category}
        selectedType={filter.type}
        sortOption={sortOption}
        sortDirection={sortDirection}
        onApply={({ category, type, option, direction }) => {
          setFilter({ category, type });
          setSortOption(option);
          setSortDirection(direction);
        }}
        onClose={() => {
          setFilterOpen(false);
          setSortOpen(false);
        }}
      />

      <PageSizeModal
        visible={pageSizeModal}
        onClose={() => setPageSizeModal(false)}
        selectedSize={pageSize}
        onSelect={(size) => setPageSize(size)}
      />

      <Modal
        boxStyle={{ width: '95%' }}
        visible={detailsOpen}
        onClose={() => setDetailsOpen(false)}
      >
        {selectedItem && <PromotionDetails promo={selectedItem} />}
      </Modal>
    </SafeAreaView>
  );
}
