import React from "react";
import {
  Card,
  Stack,
  Row,
  Heading,
  Body,
  Badge,
  Button,
  useTheme,
} from "@groooh/react-native-webify";

export interface WelcomeCardProps {
  onGetStarted?: () => void;
}

export const WelcomeCard = ({ onGetStarted }: WelcomeCardProps) => {
  const { bg, text, border, colors } = useTheme();

  return (
    <Card padding="lg" radius="none" bg={bg.surface} elevation={0}>
      <Stack gap="md">
        <Row justify="between" align="center" wrap>
          <Badge
            label="Expo + Web"
            backgroundColor={colors.primary[500]}
            textColor={text.brand}
            textSize={12}
          />
          <Body size="xs" color={text.muted}>0px Radius • Parkinsans</Body>
        </Row>

        <Heading variant="h2">Build Once, Ship Everywhere</Heading>

        <Body size="md" color={text.secondary} textWrap>
          Write standard React Native UI with your single theme file and compile to zero-runtime React Web.
        </Body>

        <Button
          variant="primary"
          textColor={text.brand}
          radius="none"
          onPress={onGetStarted}
        >
          Get Started
        </Button>
      </Stack>
    </Card>
  );
};
