import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { useAuth } from "@/hooks/useAuth";
import useProfile from "@/hooks/useProfile";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import Avatar from "./components/Avatar";
import Card from "./components/Card";
import Grid from "./components/Grid";
import { APPS, FEATURES } from "./data";
import { styles } from "./styles";

const MoreScreen: React.FC = () => {
  const router = useRouter();
  const { signOut } = useAuth();
  const profile = useProfile();

  const handleLogout = async () => {
    await signOut();
    router.replace("/(auth)/login");
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Card>
          <View style={styles.profileRow}>
            <Avatar size={44} />
            <View style={styles.profileTextWrap}>
              <ThemedText style={styles.profileName}>
                {profile?.fullname}
              </ThemedText>
              <ThemedText numberOfLines={1} style={styles.profileCompany}>
                {profile?.organizationname}
              </ThemedText>
            </View>
            <IconSymbol name="chevron.right" size={22} color="#0F172A" />
          </View>
        </Card>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Tính năng
        </ThemedText>
        <Card>
          <Grid data={FEATURES} columns={4} />
        </Card>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Ứng dụng
        </ThemedText>
        <Card>
          <Grid data={APPS} columns={4} />
        </Card>

        <Pressable onPress={handleLogout} style={styles.logoutCard}>
          <View style={styles.logoutLeft}>
            <View style={styles.logoutBadge}>
              <IconSymbol name="arrow.left" size={18} color="#D92D20" />
            </View>
            <ThemedText style={styles.logoutText}>Đăng xuất</ThemedText>
          </View>
        </Pressable>
      </ScrollView>
    </ThemedView>
  );
};

export default MoreScreen;
