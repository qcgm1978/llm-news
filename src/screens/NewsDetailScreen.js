import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const NewsDetailScreen = ({ route, navigation }) => {
  const { news } = route.params;

  const handleOpenOriginal = async () => {
    if (!news.url) {
      Alert.alert('提示', '此新闻没有原始链接');
      return;
    }
    
    const supported = await Linking.canOpenURL(news.url);
    if (supported) {
      await Linking.openURL(news.url);
    } else {
      Alert.alert('错误', '无法打开该链接');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>新闻详情</Text>
        <TouchableOpacity 
          style={styles.openButton} 
          onPress={handleOpenOriginal}
          activeOpacity={0.7}
        >
          <Ionicons name="open-outline" size={24} color="#007AFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {news.image && (
          <Image 
            source={{ uri: news.image }} 
            style={styles.image}
            resizeMode="cover"
          />
        )}
        
        <View style={styles.textContainer}>
          {news.companyName && (
            <Text style={styles.companyName}>{news.companyName}</Text>
          )}
          
          <Text style={styles.title}>{news.title}</Text>
          
          <View style={styles.metaContainer}>
            <Text style={styles.date}>{news.date}</Text>
            {news.source && <Text style={styles.source}>来源: {news.source}</Text>}
          </View>
          
          <View style={styles.divider} />
          
          <Text style={styles.contentText}>{news.content}</Text>
          
          {/* 模拟完整新闻内容 */}
          <Text style={styles.contentText}>
            这是新闻的详细内容扩展部分。在实际应用中，这里会显示新闻的完整正文内容。
            {news.title.includes('OpenAI') && (
              <Text style={styles.contentText}>
                
                OpenAI继续引领人工智能领域的创新，他们的最新模型在推理能力、创意写作、
                复杂问题解决等多个方面都达到了新的高度。
              </Text>
            )}
            {news.title.includes('Anthropic') && (
              <Text style={styles.contentText}>
                
                Anthropic的Claude系列模型专注于安全性和有用性的平衡，新推出的Claude 3 Ultra
                在红队测试中表现出了优异的安全性能。
              </Text>
            )}
            {news.title.includes('Google') && (
              <Text style={styles.contentText}>
                
                Google DeepMind的Gemini模型整合了AlphaGo团队的强化学习技术，
                在多模态理解方面取得了突破性进展。
              </Text>
            )}
            {news.title.includes('Meta') && (
              <Text style={styles.contentText}>
                
                Meta坚持开源大模型路线，Llama系列的发布推动了整个AI行业的发展，
                让更多研究人员能够参与到大模型的研究中来。
              </Text>
            )}
            {news.title.includes('百度') && (
              <Text style={styles.contentText}>
                
                百度文心一言在中文理解和生成方面的表现尤为突出，
                针对中文语境进行了深度优化。
              </Text>
            )}
            {news.title.includes('阿里巴巴') && (
              <Text style={styles.contentText}>
                
                阿里云通义千问在电商、金融、云计算等行业应用方面进行了深度优化，
                为企业客户提供了全面的AI解决方案。
              </Text>
            )}
          </Text>
          
          {news.url && (
            <TouchableOpacity 
              style={styles.linkButton} 
              onPress={handleOpenOriginal}
              activeOpacity={0.7}
            >
              <Text style={styles.linkText}>查看原文</Text>
              <Ionicons name="arrow-forward" size={16} color="#007AFF" />
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  openButton: {
    padding: 8,
  },
  content: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 250,
  },
  textContainer: {
    padding: 20,
  },
  companyName: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 16,
    lineHeight: 32,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  date: {
    fontSize: 14,
    color: '#999',
  },
  source: {
    fontSize: 14,
    color: '#999',
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginBottom: 20,
  },
  contentText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#444',
    marginBottom: 16,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    marginTop: 16,
  },
  linkText: {
    fontSize: 16,
    color: '#007AFF',
    marginRight: 8,
  },
});

export default NewsDetailScreen;