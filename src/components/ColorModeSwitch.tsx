import { Switch } from "@chakra-ui/react";
import { useColorMode } from "@/components/ui/color-mode";

const ColorModeSwitch = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const isDark = colorMode === "dark";

  return (
    <Switch.Root
      size="lg"
      colorPalette="green"
      checked={isDark}
      onCheckedChange={toggleColorMode}
    >
      <Switch.HiddenInput />
      <Switch.Control />
      <Switch.Label>{isDark ? "Dark Mode" : "Light Mode"}</Switch.Label>
    </Switch.Root>
  );
};

export default ColorModeSwitch;
