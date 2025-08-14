import { Platform } from "@/hooks/useGames";
import React from "react";
import { HStack, Icon, Text } from "@chakra-ui/react";
import {
  FaWindows,
  FaPlaystation,
  FaXbox,
  FaApple,
  FaLinux,
  FaAndroid,
  FaGlobe,
} from "react-icons/fa";
import { MdPhoneIphone } from "react-icons/md";
import { SiNintendo } from "react-icons/si";
import { BsGlobe } from "react-icons/bs";
import { IconType } from "react-icons";

interface Props {
  platforms: Platform[];
}

const PlatformIconList = ({ platforms }: Props) => {
  const iconMap: { [key: string]: IconType } = {
    pc: FaWindows,
    playstation: FaPlaystation,
    xbox: FaXbox,
    mac: FaApple,
    linux: FaLinux,
    android: FaAndroid,
    nintendo: SiNintendo,
    globe: BsGlobe,
    ios: MdPhoneIphone,
    web: FaGlobe,
  };

  return (
    <>
      <HStack>
        {platforms.map((platform) => {
          return (
            <HStack>
              <Icon as={iconMap[platform.slug]} color="gray.500" />
            </HStack>
          );
        })}
      </HStack>
    </>
  );
};

export default PlatformIconList;
