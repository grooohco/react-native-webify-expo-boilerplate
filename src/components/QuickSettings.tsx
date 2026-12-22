import React, { useState } from "react";
import {
  Card,
  Stack,
  Heading,
  Input,
  Switch,
  Button,
  useTheme,
} from "@groooh/react-native-webify";

export const QuickSettings = () => {
  const { bg, border, colors } = useTheme();
  const [projectName, setProjectName] = useState("Acme Mobile");
  const [notifications, setNotifications] = useState(true);

  return (
    <Card padding="lg" radius="none" elevation={0} bg={bg.surface}>
      <Stack gap="md">
        <Heading variant="h3">Workspace Settings</Heading>

        <Input
          label="Project Name"
          value={projectName}
          onChangeText={setProjectName}
          placeholder="Enter project name..."
          radius="none"
          focusBorderColor={border.focus}
        />

        <Switch
          label="Push Notifications"
          description="Receive build and release updates"
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{ false: border.default, true: colors.secondary[500] }}
        />

        <Button
          variant="secondary"
          backgroundColor={colors.secondary[500]}
          borderColor={colors.secondary[500]}
          textColor={colors.primary[500]}
          radius="none"
          onPress={() => { }}
        >
          Save Preferences
        </Button>
      </Stack>
    </Card>
  );
};
