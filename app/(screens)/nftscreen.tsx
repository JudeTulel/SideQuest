import { Ionicons } from "@expo/vector-icons"
import { Dimensions, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"

const { width } = Dimensions.get("window")
const cardWidth = (width - 60) / 2

const colors = {
  primary: "#2ad49b",
  secondary: "#50e786",
  tertiary: "#75fa70",
  quaternary: "#b1fd5e",
  accent: "#edff4b",
}

export default function NFTScreen() {
  const nftCollection = [
    {
      id: 1,
      name: "Mountain Explorer",
      rarity: "Rare",
      image: "/placeholder.svg?height=200&width=200",
      earned: "2 days ago",
    },
    {
      id: 2,
      name: "Forest Guardian",
      rarity: "Epic",
      image: "/placeholder.svg?height=200&width=200",
      earned: "1 week ago",
    },
    {
      id: 3,
      name: "Urban Pioneer",
      rarity: "Common",
      image: "/placeholder.svg?height=200&width=200",
      earned: "2 weeks ago",
    },
    {
      id: 4,
      name: "Cave Discoverer",
      rarity: "Legendary",
      image: "/placeholder.svg?height=200&width=200",
      earned: "1 month ago",
    },
  ]

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Common":
        return "#95a5a6"
      case "Rare":
        return colors.primary
      case "Epic":
        return "#9b59b6"
      case "Legendary":
        return "#f39c12"
      default:
        return colors.primary
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>My NFT Collection</Text>
          <Text style={styles.subtitle}>Adventure achievements as unique digital collectibles</Text>
        </View>

        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{nftCollection.length}</Text>
            <Text style={styles.statLabel}>Collected</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Available</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>1</Text>
            <Text style={styles.statLabel}>Legendary</Text>
          </View>
        </View>

        <View style={styles.collection}>
          <Text style={styles.sectionTitle}>Your Collection</Text>
          <View style={styles.nftGrid}>
            {nftCollection.map((nft) => (
              <TouchableOpacity key={nft.id} style={styles.nftCard}>
                <Image source={{ uri: nft.image }} style={styles.nftImage} />
                <View style={styles.nftInfo}>
                  <Text style={styles.nftName}>{nft.name}</Text>
                  <View style={[styles.rarityBadge, { backgroundColor: getRarityColor(nft.rarity) }]}>
                    <Text style={styles.rarityText}>{nft.rarity}</Text>
                  </View>
                  <Text style={styles.earnedDate}>Earned {nft.earned}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.marketplace}>
          <Text style={styles.sectionTitle}>Marketplace</Text>
          <TouchableOpacity style={styles.marketplaceButton}>
            <Ionicons name="storefront" size={24} color={colors.primary} />
            <View style={styles.marketplaceInfo}>
              <Text style={styles.marketplaceTitle}>Browse NFT Marketplace</Text>
              <Text style={styles.marketplaceSubtitle}>Discover and trade adventure NFTs</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "white",
    margin: 20,
    padding: 20,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
  },
  collection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  nftGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  nftCard: {
    width: cardWidth,
    backgroundColor: "white",
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: "hidden",
  },
  nftImage: {
    width: "100%",
    height: cardWidth,
  },
  nftInfo: {
    padding: 15,
  },
  nftName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  rarityBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  rarityText: {
    color: "white",
    fontSize: 10,
    fontWeight: "600",
  },
  earnedDate: {
    fontSize: 10,
    color: "#999",
  },
  marketplace: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  marketplaceButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  marketplaceInfo: {
    flex: 1,
    marginLeft: 15,
  },
  marketplaceTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  marketplaceSubtitle: {
    fontSize: 14,
    color: "#666",
  },
})
