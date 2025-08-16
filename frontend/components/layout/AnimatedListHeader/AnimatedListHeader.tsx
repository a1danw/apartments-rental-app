import {
  Animated,
  FlatList,
  LayoutChangeEvent,
  Platform,
  TouchableOpacity,
  View,
  StyleSheet,
} from "react-native";
import React, { useState } from "react";
import { Text, Button, Divider } from "@ui-kitten/components";

import { HEADERHEIGHT, LISTMARGIN } from "../../../constants";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { theme } from "../../../theme";
import { Row } from "../../ui/Row";
import { HeaderInput } from "../../search/HeaderInput";
import { HeaderFilterButtons } from "../../navigation/HeaderFilterButtons";
import { HeaderLogistics } from "../../navigation/HeaderLogistics";

export const AnimatedListHeader = ({
  scrollAnimation,
  mapShown,
  setMapShown,
  location,
  availableProperties,
}: {
  scrollAnimation: Animated.Value;
  mapShown: boolean;
  setMapShown: (bool: boolean) => void;
  location: string;
  availableProperties?: number;
}) => {
  // Animate API for collapsible header
  const [offsetAnimation] = useState(new Animated.Value(0));
  const [clampedScroll, setClampedScroll] = useState(
    Animated.diffClamp(
      Animated.add(
        scrollAnimation.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 1],
          extrapolateLeft: "clamp",
        }),
        offsetAnimation
      ),
      0,
      1
    )
  );

  const navbarTranslate = clampedScroll.interpolate({
    inputRange: availableProperties && !mapShown ? [0, HEADERHEIGHT] : [0, 0],
    outputRange: availableProperties && !mapShown ? [0, -HEADERHEIGHT] : [0, 0],
    extrapolate: "clamp",
  });

  const onLayout = (event: LayoutChangeEvent) => {
    let { height } = event.nativeEvent.layout; // get screen height
    setClampedScroll(
      Animated.diffClamp(
        Animated.add(
          scrollAnimation.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 1],
            extrapolateLeft: "clamp",
          }),
          offsetAnimation
        ),
        0,
        height
      )
    );
  };

  return (
    <Animated.View
      style={[
        styles.container,
        // {
        //   transform: [{ translateY: navbarTranslate }],
        // },
      ]}
      onLayout={onLayout}
    >
      <View style={styles.defaultMarginHorizontal}>
        <HeaderInput location={location} />
        <HeaderFilterButtons />
      </View>
      <Divider style={styles.divider} />
      <HeaderLogistics
        setMapShown={setMapShown}
        mapShown={mapShown}
        availableProperties={availableProperties} // property number shown in header
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    right: 0,
    left: 0,
    zIndex: 1000,
    height: HEADERHEIGHT,
    backgroundColor: "#fff",
  },
  defaultMarginHorizontal: {
    marginHorizontal: LISTMARGIN,
  },
  divider: { backgroundColor: theme["color-gray"] },
});
