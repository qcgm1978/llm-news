import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';

const CompanyList = ({ companies, selectedCompanyId, onSelectCompany, loading = false }) => {
  const renderCompanyButtons = () => {
    // 渲染"全部"按钮
    const allButton = (
      <TouchableOpacity
        key="all"
        style={[
          styles.companyButton,
          selectedCompanyId === 'all' && styles.selectedButton,
        ]}
        onPress={() => onSelectCompany('all')}
        activeOpacity={0.7}
        disabled={loading}
      >
        <Text
          style={[
            styles.companyButtonText,
            selectedCompanyId === 'all' && styles.selectedButtonText,
          ]}
        >
          全部
        </Text>
      </TouchableOpacity>
    );

    // 如果正在加载，只显示加载指示器
    if (loading) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color="#007AFF" />
        </View>
      );
    }

    // 否则渲染所有公司按钮
    return (
      <>
        {allButton}
        {companies.map((company) => (
          <TouchableOpacity
            key={company.id}
            style={[
              styles.companyButton,
              selectedCompanyId === company.id && [
                styles.selectedButton,
                { backgroundColor: company.color },
              ],
            ]}
            onPress={() => onSelectCompany(company.id)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.companyButtonText,
                selectedCompanyId === company.id && styles.selectedButtonText,
              ]}
            >
              {company.name}
            </Text>
          </TouchableOpacity>
        ))}
      </>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          loading && styles.loadingScrollContent
        ]}
      >
        {renderCompanyButtons()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 50,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  scrollContent: {
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  loadingScrollContent: {
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: '100%',
  },
  companyButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginRight: 12,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
  },
  selectedButton: {
    backgroundColor: '#007AFF',
  },
  companyButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  selectedButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  loadingContainer: {
    paddingVertical: 4,
    paddingHorizontal: 16,
  },
});

export default CompanyList;