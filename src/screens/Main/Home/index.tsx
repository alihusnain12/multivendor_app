import CommonHeader from "@/src/components/CommonHeader";
import { Colors } from "@/src/utils/colors";
import fonts from "@/src/utils/fontConstants";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const categories = [
  { name: "Women", icon: "woman-outline" },
  { name: "Men", icon: "man-outline" },
  { name: "Accessories", icon: "glasses-outline" },
  { name: "Beauty", icon: "sparkles-outline" },
];

const featuredProducts = [
  {
    name: "Turtleneck Sweater",
    price: "$ 39.99",
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=300&fit=crop",
  },
  {
    name: "Long Sleeve Dress",
    price: "$ 45.00",
    image:
      "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=300&h=300&fit=crop",
  },
  {
    name: "Sportswear Set",
    price: "$ 80.00",
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=300&h=300&fit=crop",
  },
];

const recommended = [
  {
    name: "White fashion hoodie",
    price: "$ 29.00",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=200&h=200&fit=crop",
  },
  {
    name: "Cotton T-shirt",
    price: "$ 30.00",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop",
  },
];

const topCollectionBanners = [
  {
    tag: "Sale up to 40%",
    title: "FOR SLIM\n& BEAUTY",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=200&h=200&fit=crop&crop=face",
    circular: true,
    bg: "#F5F3EE",
  },
  {
    tag: "Summer Collection 2021",
    title: "Most sexy\n& fabulous\ndesign",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=200&h=280&fit=crop",
    circular: false,
    bg: "#EDEAE4",
  },
];

const categoryCards = [
  {
    label: "T-Shirts",
    title: "The Office\nLife",
    image:
      "https://images.unsplash.com/photo-1618453292459-53424b66bb6a?w=300&h=300&fit=crop",
  },
  {
    label: "Dresses",
    title: "Elegant\nDesign",
    image:
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?w=300&h=300&fit=crop",
  },
];

export default function Home() {
  const handleNotificationPress = () => {
    // Handle notification press
    console.log("Notification pressed");
  };

  return (
    <SafeAreaView style={styles.container}>
      <CommonHeader
        title="GemStore"
        showNotification={true}
        onNotificationPress={handleNotificationPress}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Categories */}
        <View style={styles.categoriesContainer}>
          {categories.map((category, index) => (
            <TouchableOpacity key={index} style={styles.categoryItem}>
              <View
                style={[
                  styles.categoryIconContainer,
                  index === 0 && styles.categoryIconActive,
                ]}
              >
                <Ionicons
                  name={category.icon as any}
                  size={24}
                  color={index === 0 ? Colors.buttonColor2 : "#AAAAAA"}
                />
              </View>
              <Text
                style={[
                  styles.categoryName,
                  index !== 0 && styles.categoryNameMuted,
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Banner */}
        <View style={styles.bannerContainer}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&h=400&fit=crop",
            }}
            style={styles.bannerImage}
            resizeMode="cover"
          />
          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerTitle}>{"Autumn\nCollection\n2021"}</Text>
          </View>
          {/* Pagination dots */}
          <View style={styles.dotsContainer}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* Featured Products */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Feature Products</Text>
            <TouchableOpacity>
              <Text style={styles.showAllText}>Show all</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScrollContent}
          >
            {featuredProducts.map((product, index) => (
              <TouchableOpacity key={index} style={styles.productCard}>
                <Image
                  source={{ uri: product.image }}
                  style={styles.productImage}
                />
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productPrice}>{product.price}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Hang Out & Party Promo Banner */}
        <View style={styles.promoBanner}>
          <View style={styles.promoBannerLeft}>
            <View style={styles.promoTagRow}>
              <View style={styles.promoTagLine} />
              <Text style={styles.promoTag}>NEW COLLECTION</Text>
            </View>
            <Text style={styles.promoBannerTitle}>{"HANG OUT\n& PARTY"}</Text>
          </View>
          <View style={styles.promoCircleWrapper}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1494790108755-2616b612b5f2?w=200&h=200&fit=crop&crop=face",
              }}
              style={styles.promoCircleImage}
            />
          </View>
        </View>

        {/* Recommended */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended</Text>
            <TouchableOpacity>
              <Text style={styles.showAllText}>Show all</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScrollContent}
          >
            {recommended.map((product, index) => (
              <TouchableOpacity key={index} style={styles.recommendedCard}>
                <Image
                  source={{ uri: product.image }}
                  style={styles.recommendedImage}
                />
                <View style={styles.recommendedInfo}>
                  <Text style={styles.recommendedName}>{product.name}</Text>
                  <Text style={styles.recommendedPrice}>{product.price}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Top Collection */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Top Collection</Text>
            <TouchableOpacity>
              <Text style={styles.showAllText}>Show all</Text>
            </TouchableOpacity>
          </View>

          {/* Top Collection Promo Banners */}
          {topCollectionBanners.map((banner, index) => (
            <View
              key={index}
              style={[styles.collectionBanner, { backgroundColor: banner.bg }]}
            >
              <View style={styles.collectionBannerLeft}>
                <View style={styles.promoTagRow}>
                  <View style={styles.promoTagLine} />
                  <Text style={styles.promoTag}>{banner.tag}</Text>
                </View>
                <Text style={styles.collectionBannerTitle}>{banner.title}</Text>
              </View>
              {banner.circular ? (
                <View style={styles.collectionCircleWrapper}>
                  <Image
                    source={{ uri: banner.image }}
                    style={styles.collectionCircleImage}
                  />
                </View>
              ) : (
                <Image
                  source={{ uri: banner.image }}
                  style={styles.collectionRectImage}
                />
              )}
            </View>
          ))}

          {/* Category Cards Grid */}
          <View style={styles.categoryCardsRow}>
            {categoryCards.map((card, index) => (
              <TouchableOpacity key={index} style={styles.categoryCard}>
                <Image
                  source={{ uri: card.image }}
                  style={styles.categoryCardImage}
                />
                <View style={styles.categoryCardOverlay}>
                  <Text style={styles.categoryCardLabel}>{card.label}</Text>
                  <Text style={styles.categoryCardTitle}>{card.title}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },

  // Categories
  categoriesContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 10,
  },
  categoryItem: {
    alignItems: "center",
  },
  categoryIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.bg,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  categoryIconActive: {
    borderWidth: 2,
    borderColor: Colors.buttonColor2,
  },
  categoryName: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: Colors.buttonColor2,
  },
  categoryNameMuted: {
    color: "#AAAAAA",
  },

  // Banner
  bannerContainer: {
    marginHorizontal: 20,
    marginBottom: 30,
    position: "relative",
  },
  bannerImage: {
    width: "100%",
    height: 190,
    borderRadius: 15,
  },
  bannerOverlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    right: 0,
    width: "55%",
    justifyContent: "center",
    paddingRight: 16,
    alignItems: "flex-end",
  },
  bannerTitle: {
    fontSize: 22,
    fontFamily: fonts.bold,
    color: Colors.white,
    textAlign: "right",
    textShadowColor: "rgba(0,0,0,0.4)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
    lineHeight: 28,
  },
  dotsContainer: {
    position: "absolute",
    bottom: 12,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    gap: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.5)",
  },
  dotActive: {
    width: 20,
    backgroundColor: "#fff",
  },

  // Section
  sectionContainer: {
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: Colors.buttonColor2,
  },
  showAllText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: Colors.primaryColor,
  },
  horizontalScrollContent: {
    paddingLeft: 20,
    paddingRight: 6,
  },

  // Featured Products
  productCard: {
    width: 150,
    marginRight: 14,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  productImage: {
    width: 120,
    height: 130,
    borderRadius: 8,
    marginBottom: 10,
  },
  productName: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: Colors.buttonColor2,
    textAlign: "center",
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: Colors.buttonColor2,
  },

  // Hang Out Promo Banner
  promoBanner: {
    marginBottom: 30,
    backgroundColor: "#F5F3EE",
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  promoBannerLeft: {
    flex: 1,
  },
  promoTagRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
  },
  promoTagLine: {
    width: 3,
    height: 14,
    backgroundColor: Colors.buttonColor2,
    borderRadius: 2,
  },
  promoTag: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: "#888888",
    letterSpacing: 0.5,
  },
  promoBannerTitle: {
    fontSize: 22,
    fontFamily: fonts.bold,
    color: Colors.buttonColor2,
    lineHeight: 28,
  },
  promoCircleWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    overflow: "hidden",
    borderWidth: 3,
    borderColor: Colors.white,
  },
  promoCircleImage: {
    width: "100%",
    height: "100%",
  },

  // Recommended
  recommendedCard: {
    flexDirection: "row",
    alignItems: "center",
    width: 240,
    marginRight: 14,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 10,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  recommendedImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
  },
  recommendedInfo: {
    flex: 1,
  },
  recommendedName: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: Colors.buttonColor2,
    marginBottom: 6,
  },
  recommendedPrice: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: Colors.buttonColor2,
  },

  // Top Collection Banners
  collectionBanner: {
    marginHorizontal: 20,
    marginBottom: 14,
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    overflow: "hidden",
  },
  collectionBannerLeft: {
    flex: 1,
  },
  collectionBannerTitle: {
    fontSize: 22,
    fontFamily: fonts.bold,
    color: Colors.buttonColor2,
    lineHeight: 28,
  },
  collectionCircleWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    overflow: "hidden",
    borderWidth: 3,
    borderColor: Colors.white,
  },
  collectionCircleImage: {
    width: "100%",
    height: "100%",
  },
  collectionRectImage: {
    width: 90,
    height: 110,
    borderRadius: 10,
  },

  // Category Cards Grid
  categoryCardsRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryCard: {
    flex: 1,
    height: 150,
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
  },
  categoryCardImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  categoryCardOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  categoryCardLabel: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: "rgba(255,255,255,0.85)",
    marginBottom: 2,
  },
  categoryCardTitle: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: Colors.white,
    lineHeight: 18,
  },
});
