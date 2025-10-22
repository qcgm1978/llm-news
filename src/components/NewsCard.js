import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const NewsCard = ({ news, onPress, companyColor }) => {
  const [imageLoadError, setImageLoadError] = React.useState(false);
  // 截断内容以显示预览
  const truncateContent = (text, maxLength = 100) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };
  
  const handleImageError = () => {
    setImageLoadError(true);
  };

  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={() => onPress(news)}
      activeOpacity={0.8}
    >
      <View style={styles.content}>
        <View style={styles.textContainer}>
          {companyColor && (
            <View style={[styles.companyIndicator, { backgroundColor: companyColor }]} />
          )}
          <Text style={styles.title} numberOfLines={2}>
            {news.title}
          </Text>
          <Text style={styles.contentPreview} numberOfLines={3}>
            {truncateContent(news.content)}
          </Text>
          
          <View style={styles.metaContainer}>
            <View style={styles.dateContainer}>
              <Ionicons name="time-outline" size={12} color="#999" style={styles.metaIcon} />
              <Text style={styles.date}>{news.date}</Text>
            </View>
            
            {news.source && (
              <View style={styles.sourceContainer}>
                <Ionicons name="newspaper-outline" size={12} color="#999" style={styles.metaIcon} />
                <Text style={styles.source} numberOfLines={1}>{news.source}</Text>
              </View>
            )}
          </View>
          
          <View style={styles.footer}>
            {news.companyName && (
              <View style={styles.companyContainer}>
                <View style={[styles.companyDot, { backgroundColor: companyColor || '#666' }]} />
                <Text style={styles.companyName}>{news.companyName}</Text>
              </View>
            )}
          </View>
        </View>
        {(news.image && !imageLoadError) ? (
          <Image 
            source={{ uri: news.image }} 
            style={styles.image}
            resizeMode="cover"
            onError={handleImageError}
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Ionicons name="image-outline" size={32} color="#ccc" />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    padding: 16,
  },
  textContainer: {
    flex: 1,
    marginRight: 12,
  },
  companyIndicator: {
    width: 4,
    height: 30,
    borderRadius: 2,
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    lineHeight: 22,
  },
  contentPreview: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    flexWrap: 'wrap',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  sourceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  metaIcon: {
    marginRight: 4,
  },
  source: {
    fontSize: 12,
    color: '#999',
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  companyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  companyDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  companyName: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
  date: {
    fontSize: 12,
    color: '#999',
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  imagePlaceholder: {
    width: 100,
    height: 100,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default NewsCard;