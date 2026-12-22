import React, { useState } from "react";
import { Alert } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";
import {
  BottomTabLayout,
  Stack,
  Card,
  Row,
  Heading,
  Body,
  Avatar,
  Badge,
  Button,
  Divider,
  useTheme,
} from "@groooh/react-native-webify";
import { WelcomeCard } from "./WelcomeCard";
import { QuickSettings } from "./QuickSettings";

export const AppTabs = () => {
  const { bg, text, border, colors } = useTheme();
  const [activeTab, setActiveTab] = useState("home");

  return (
    <BottomTabLayout
      activeId={activeTab}
      onChange={setActiveTab}
      bg={bg.surface}
      borderColor={border.default}
      activePillColor={colors.primary[500]}
      activeTextColor={colors.secondary[500]}
      inactiveTextColor={text.muted}
      fontFamily="Parkinsans"
      elevation={0}
      items={[
        {
          id: "home",
          label: "Home",
          icon: (
            <Svg
              width={20}
              height={20}
              viewBox="0 0 24 24"
              fill="none"
              stroke={activeTab === "home" ? colors.secondary[500] : text.muted}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <Path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <Path d="M9 22V12h6v10" />
            </Svg>
          ),
          render: () => (
            <Stack gap="md" padding="md">
              <WelcomeCard
                onGetStarted={() => {
                  setActiveTab("profile");
                }}
              />
              <QuickSettings />
            </Stack>
          ),
        },
        {
          id: "profile",
          label: "Profile",
          icon: (
            <Svg
              width={20}
              height={20}
              viewBox="0 0 24 24"
              fill="none"
              stroke={activeTab === "profile" ? colors.secondary[500] : text.muted}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <Circle cx={12} cy={7} r={4} />
            </Svg>
          ),
          render: () => (
            <Stack gap="md" padding="md">
              <Card padding="lg" radius="none" elevation={0} bg={bg.surface}>
                <Stack gap="md">
                  <Row gap="md" align="center">
                    <Avatar name="Alex Morgan" size="lg" />
                    <Stack gap="xs">
                      <Heading variant="h3">Alex Morgan</Heading>
                      <Body size="sm" color={text.secondary}>
                        alex.morgan@webify.dev
                      </Body>
                    </Stack>
                  </Row>

                  <Divider />

                  <Row justify="between" align="center">
                    <Body size="sm" color={text.secondary}>
                      Plan
                    </Body>
                    <Badge
                      label="Pro"
                      backgroundColor={colors.primary[500]}
                      textColor={text.brand}
                      textSize={12}
                    />
                  </Row>

                  <Row justify="between" align="center">
                    <Body size="sm" color={text.secondary}>
                      Target Platforms
                    </Body>
                    <Body size="sm" color={text.primary}>
                      iOS • Android • Web
                    </Body>
                  </Row>

                  <Button
                    variant="primary"
                    textColor={text.brand}
                    radius="none"
                    onPress={() => Alert.alert("Profile", "Profile saved!")}
                  >
                    Edit Profile
                  </Button>
                </Stack>
              </Card>
            </Stack>
          ),
        },
      ]}
    />
  );
};
