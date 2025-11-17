import { StyleSheet, Platform } from 'react-native';

const baseShadow = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  android: {
    elevation: 3,
  },
  default: {},
});

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f6f8fa',
    justifyContent: 'center',
  },

  innerContainer: {
    flex: 0,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
    color: '#222',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#222',
  },

  reviewLabel: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 10,
    color: '#444',
  },

  reviewValue: {
    fontSize: 16,
    color: '#000',
    marginBottom: 6,
  },

  rowEven: {
    flexDirection: 'row',
    gap: 8,
  },

  flexItem: {
    flex: 1,
  },

  input: {
    borderWidth: 1,
    borderColor: '#e6e9ef',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 14,
    backgroundColor: '#fff',
    color: '#222',
    height: 48,
    justifyContent: 'center',
    ...baseShadow,
  },

  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#e6e9ef',
    borderRadius: 12,
    backgroundColor: '#fff',
    marginBottom: 14,
    height: 48,
    overflow: 'hidden',
    justifyContent: 'center',
    ...baseShadow,
  },

  countryPickerWrapper: {
    borderWidth: 1,
    borderColor: '#e6e9ef',
    borderRadius: 12,
    backgroundColor: '#fff',
    width: 96,
    height: 48,
    overflow: 'hidden',
    justifyContent: 'center',
    ...baseShadow,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  rulesButton: {
    alignSelf: 'center',
    marginVertical: 18,
  },

  rulesButtonText: {
    color: '#0b73ff',
    fontWeight: '700',
  },
  button: {
  backgroundColor: '#0b73ff',
  paddingVertical: 14,
  borderRadius: 12,
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 10,
  ...baseShadow,
},

buttonText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: '600',
},


  ageBox: {
    width: 72,
    height: 48,
    borderWidth: 1,
    borderColor: '#e6e9ef',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    ...baseShadow,
  },

  ageLabel: {
    fontSize: 10,
    color: '#777',
  },

  ageValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 10, 10, 0.45)',
  },

  modalCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    width: '88%',
    ...baseShadow,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color: '#222',
  },

  modalText: {
    color: '#333',
    marginBottom: 6,
  },

  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#cfd6df',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  checkboxChecked: {
    backgroundColor: '#0b73ff',
    borderColor: '#0b73ff',
  },

  checkboxMark: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },

  ruleText: {
    color: '#333',
  },
});

export const darkStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0b0d10',
    justifyContent: 'center',
  },

  innerContainer: {
    flex: 1,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
    color: '#fff',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#fff',
  },

  reviewLabel: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 10,
    color: '#ccc',
  },

  reviewValue: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 6,
  },

  rowEven: {
    flexDirection: 'row',
    marginBottom: 14,
  },

  input: {
    borderWidth: 1,
    borderColor: '#162028',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 14,
    backgroundColor: '#0f1316',
    color: '#fff',
    height: 48,
    justifyContent: 'center',
  },

  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#162028',
    borderRadius: 12,
    backgroundColor: '#0f1316',
    marginBottom: 14,
    height: 48,
    overflow: 'hidden',
    justifyContent: 'center',
  },

  countryPickerWrapper: {
    borderWidth: 1,
    borderColor: '#162028',
    borderRadius: 12,
    backgroundColor: '#0f1316',
    marginRight: 10,
    width: 96,
    height: 48,
    overflow: 'hidden',
    justifyContent: 'center',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  rulesButton: {
    alignSelf: 'center',
    marginVertical: 18,
  },

  rulesButtonText: {
    color: '#5fb0ff',
    fontWeight: '700',
  },
  button: {
  backgroundColor: '#0b73ff',
  paddingVertical: 14,
  borderRadius: 12,
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 10,
},

buttonText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: '600',
},


  ageBox: {
    width: 72,
    height: 48,
    borderWidth: 1,
    borderColor: '#162028',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f1316',
  },

  ageLabel: {
    fontSize: 10,
    color: '#aaa',
  },

  ageValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },

  modalCard: {
    backgroundColor: '#0f1316',
    padding: 20,
    borderRadius: 12,
    width: '88%',
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color: '#fff',
  },

  modalText: {
    color: '#d8dbe0',
    marginBottom: 6,
  },

  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#273238',
    backgroundColor: '#0f1316',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  checkboxChecked: {
    backgroundColor: '#0b73ff',
    borderColor: '#0b73ff',
  },

  checkboxMark: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },

  ruleText: {
    color: '#d8dbe0',
  },
});
