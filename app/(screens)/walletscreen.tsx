import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const WalletScreen = () => {
  const [activeTab, setActiveTab] = useState('Transactions');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Wallet name</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Wallet Card */}
        <View style={styles.cardContainer}>
          <View style={styles.walletCard}>
            <Text style={styles.cardTitle}>Multi-coin Wallet</Text>
            
            <View style={styles.chipContainer}>
              <View style={styles.chip} />
              <Ionicons name="wifi" size={20} color="#000" style={styles.contactlessIcon} />
            </View>
            
            <View style={styles.cardBottom}>
              <View>
                <View style={styles.addressContainer}>
                  <Text style={styles.walletAddress}>i878cPyUt...4HqroDv</Text>
                  <Ionicons name="copy-outline" size={16} color="#000" style={styles.copyIcon} />
                </View>
                <Text style={styles.ownerName}>Rob</Text>
              </View>
              
              <View style={styles.binanceLogo}>
                <Text style={styles.binanceText}>⬢</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="arrow-up" size={24} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="arrow-down" size={24} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.dollarSign}>$</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="swap-horizontal" size={24} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Portfolio Overview */}
        <View style={styles.portfolioContainer}>
          <View style={styles.portfolioItem}>
            <Ionicons name="arrow-up" size={20} color="#22c55e" />
            <Text style={styles.portfolioAmount}>113$</Text>
            <Text style={styles.cryptoSymbol}>#BTC</Text>
            <Text style={styles.portfolioLabel}>Best</Text>
          </View>
          
          <View style={styles.portfolioItem}>
            <Ionicons name="arrow-down" size={20} color="#ef4444" />
            <Text style={styles.portfolioAmount}>70$</Text>
            <Text style={styles.cryptoSymbol}>#SOL</Text>
            <Text style={styles.portfolioLabel}>Worst</Text>
          </View>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'All Tokens' && styles.activeTab]}
            onPress={() => setActiveTab('All Tokens')}
          >
            <Text style={[styles.tabText, activeTab === 'All Tokens' && styles.activeTabText]}>
              All Tokens
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'Transactions' && styles.activeTab]}
            onPress={() => setActiveTab('Transactions')}
          >
            <Text style={[styles.tabText, activeTab === 'Transactions' && styles.activeTabText]}>
              Transactions
            </Text>
          </TouchableOpacity>
        </View>

        {/* Transaction Item */}
        <View style={styles.transactionItem}>
          <View style={styles.transactionIcon}>
            <Text style={styles.transactionIconText}>S</Text>
          </View>
          <View style={styles.transactionDetails}>
            <Text style={styles.transactionTitle}>Solana</Text>
            <Text style={styles.transactionSubtitle}>Vodafone Internet payment</Text>
          </View>
          <Text style={styles.transactionAmount}>-30$</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  headerRight: {
    width: 34,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  cardContainer: {
    marginTop: 20,
    marginBottom: 30,
  },
  walletCard: {
    backgroundColor: '#a3e635',
    borderRadius: 16,
    padding: 20,
    height: 200,
    position: 'relative',
    overflow: 'hidden',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 20,
  },
  chipContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 40,
  },
  chip: {
    width: 40,
    height: 28,
    backgroundColor: '#fff',
    borderRadius: 6,
    marginRight: 15,
  },
  contactlessIcon: {
    transform: [{ rotate: '90deg' }],
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  walletAddress: {
    fontSize: 14,
    color: '#000',
    fontFamily: 'monospace',
  },
  copyIcon: {
    marginLeft: 8,
  },
  ownerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  binanceLogo: {
    width: 40,
    height: 40,
    backgroundColor: '#f59e0b',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  binanceText: {
    fontSize: 20,
    color: '#000',
    fontWeight: 'bold',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  actionButton: {
    width: 60,
    height: 60,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dollarSign: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#666',
  },
  portfolioContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  portfolioItem: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 15,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  portfolioAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginVertical: 5,
  },
  cryptoSymbol: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 2,
  },
  portfolioLabel: {
    fontSize: 12,
    color: '#666',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    borderRadius: 25,
    padding: 4,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: '#22c55e',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  activeTabText: {
    color: '#fff',
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  transactionIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#1e293b',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  transactionIconText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  transactionDetails: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 2,
  },
  transactionSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ef4444',
  },
});

export default WalletScreen;