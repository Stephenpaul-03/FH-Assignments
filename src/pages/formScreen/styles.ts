import { StyleSheet, Platform } from 'react-native';

const baseShadow = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  android: {
    elevation: 20,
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
  progressContainer: {
  flexDirection: 'row',
  justifyContent: 'center',
  marginBottom: 20,
},

progressDot: {
  width: 12,
  height: 12,
  borderRadius: 6,
  marginHorizontal: 6,
  backgroundColor: '#aaa',
},

progressDotActive: {
  backgroundColor: '#007bff',
},

fadeWrapper: {
  width: '100%',
},

modalCloseButton: {
  marginTop: 20,
},
flex1: {
  flex: 1,
},

flex1MarginRight8: {
  flex: 1,
  marginRight: 8,
},

marginRight12: {
  marginRight: 12,
},

rowCenterAligned: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 14,
},pillGroup: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  marginVertical: 10,
},

sectionTitleWithTopMargin: {
  fontSize: 18,
  fontWeight: '600',
  marginBottom: 10,
  color: '#222',
  marginTop: 20,
},

rowSpaceBetweenTop20: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginTop: 20,
  marginBottom: 14,
},


flex1MarginLeft8: {
  flex: 1,
  marginLeft: 8,
},

reviewContainer: {
  marginTop: 10,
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
    flex: 0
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
    gap: 8,
  },

  flexItem: {
    flex: 1,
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
  progressContainer: {
  flexDirection: 'row',
  justifyContent: 'center',
  marginBottom: 20,
},

progressDot: {
  width: 12,
  height: 12,
  borderRadius: 6,
  marginHorizontal: 6,
  backgroundColor: '#444',
},

progressDotActive: {
  backgroundColor: '#0b73ff',
},

fadeWrapper: {
  width: '100%',
},

modalCloseButton: {
  marginTop: 20,
},
flex1: {
  flex: 1,
},

flex1MarginRight8: {
  flex: 1,
  marginRight: 8,
},

marginRight12: {
  marginRight: 12,
},

rowCenterAligned: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 14,
},
pillGroup: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  marginVertical: 10,
},

sectionTitleWithTopMargin: {
  fontSize: 18,
  fontWeight: '600',
  marginBottom: 10,
  color: '#fff',
  marginTop: 20,
},

rowSpaceBetweenTop20: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginTop: 20,
  marginBottom: 14,
},


flex1MarginLeft8: {
  flex: 1,
  marginLeft: 8,
},
reviewContainer: {
  marginTop: 10,
},
});
