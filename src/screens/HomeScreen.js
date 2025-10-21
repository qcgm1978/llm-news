import React, { useState, useEffect } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Text,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NewsCard from '../components/NewsCard';
import CompanyList from '../components/CompanyList';
import { getLLMCompanies, getNewsByCompany, getAllNews } from '../utils/newsService';

const HomeScreen = ({ navigation }) => {
  const [companies, setCompanies] = useState([]);
  const [news, setNews] = useState([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState('all');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [loadingCompanies, setLoadingCompanies] = useState(true);

  useEffect(() => {
    initializeApp();
  }, []);

  useEffect(() => {
    if (companies.length > 0) {
      loadNews();
    }
  }, [selectedCompanyId, companies]);

  const initializeApp = async () => {
    try {
      setLoadingCompanies(true);
      const companiesData = await getLLMCompanies();
      setCompanies(companiesData);
    } catch (error) {
      console.error('加载公司数据失败:', error);
      setError('无法加载公司列表，请稍后重试');
    } finally {
      setLoadingCompanies(false);
    }
  };

  const loadNews = async () => {
    setLoading(true);
    setError(null);
    
    try {
      let newsData;
      
      // 添加短暂延迟以显示加载动画，提升用户体验
      await new Promise(resolve => setTimeout(resolve, 300));
      
      if (selectedCompanyId === 'all') {
        newsData = await getAllNews();
      } else {
        newsData = await getNewsByCompany(selectedCompanyId);
        const company = companies.find(c => c.id === selectedCompanyId);
        newsData = newsData.map(item => ({
          ...item,
          companyName: company?.name,
          companyColor: company?.color,
        }));
      }
      
      // 确保数据格式正确
      const formattedNews = Array.isArray(newsData) ? newsData : [];
      setNews(formattedNews);
    } catch (error) {
      console.error('加载新闻数据失败:', error);
      setError('无法加载新闻，请稍后重试');
      setNews([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadNews();
  };

  const handleNewsPress = (selectedNews) => {
    if (selectedNews) {
      navigation.navigate('NewsDetail', { news: selectedNews });
    }
  };

  const handleCompanySelect = (companyId) => {
    setSelectedCompanyId(companyId === selectedCompanyId ? 'all' : companyId);
  };

  const renderNewsItem = ({ item }) => {
    if (!item) return null;
    
    return (
      <NewsCard
        news={item}
        onPress={() => handleNewsPress(item)}
        companyColor={item.companyColor}
      />
    );
  };

  const renderEmpty = () => {
    if (loading || refreshing) return null;
    
    if (error) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      );
    }
    
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>暂无新闻数据</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CompanyList
        companies={companies}
        selectedCompanyId={selectedCompanyId}
        onSelectCompany={handleCompanySelect}
        loading={loadingCompanies}
      />
      
      {loading && !refreshing ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>正在加载新闻...</Text>
        </View>
      ) : (
        <FlatList
          data={news}
          renderItem={renderNewsItem}
          keyExtractor={(item) => item?.id || Math.random().toString()}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={renderEmpty}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={['#007AFF']}
              tintColor="#007AFF"
            />
          }
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={true}
          initialNumToRender={10}
          maxToRenderPerBatch={5}
          windowSize={10}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    paddingVertical: 8,
    paddingBottom: 20,
    flexGrow: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#ff3b30',
    textAlign: 'center',
  },
});

export default HomeScreen;