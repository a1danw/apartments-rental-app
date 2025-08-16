// import MapView from "react-native-maps";
import LottieView from "lottie-react-native";
import { useNavigation } from "@react-navigation/native";
import {
  endpoints,
  HEADERHEIGHT,
  LISTMARGIN,
  queryKeys,
} from "../../constants";
import { AnimatedListHeader } from "../../components/layout/AnimatedListHeader";
import { getPropertiesInArea, properties } from "../../data/properties";
import { Map } from "../../components/map/Map";
import { SearchScreenParams } from "../../types/navigation";

import React, { useState, useRef, useEffect } from "react";
import {
  Animated,
  View,
  StyleSheet,
  FlatList,
  LayoutChangeEvent,
} from "react-native";
import { Screen } from "../../components/ui/Screen"; // global wrapper
import { Card } from "../../components/ui/Card";
import { Property } from "../../types/property";
import { Text } from "@ui-kitten/components";
import MapView from "react-native-maps";

export const SearchScreen = ({
  route,
}: {
  route: { params: SearchScreenParams };
}) => {
  const [mapShown, setMapShown] = useState<boolean>(false);
  const [scrollAnimation] = useState(new Animated.Value(0));
  const mapRef = useRef<MapView | null>(null);
  // const [properties, setProperties] = useState<Property[]>([]);
  const [location, setLocation] = useState<string | undefined>(undefined);

  // animate map camera if we receive route params
  useEffect(() => {
    // capture bounding box being passed in
    if (route.params) {
      const numBoundingBox = [
        Number(route.params.boundingBox[0]),
        Number(route.params.boundingBox[1]),
        Number(route.params.boundingBox[2]),
        Number(route.params.boundingBox[3]),
      ];
      setLocation(route.params.location);
      // set location markers on map for a searched location
      // setProperties(getPropertiesInArea(numBoundingBox));
      // setProperties(seed);
      //searchProperties.refetch();

      mapRef?.current?.animateCamera({
        center: {
          latitude: Number(route.params.lat),
          longitude: Number(route.params.lon),
        },
      });
    }
  }, [route]);

  return (
    <Screen>
      {/* props - display location placeholder for input and show map component */}
      <AnimatedListHeader
        scrollAnimation={scrollAnimation}
        setMapShown={setMapShown}
        mapShown={mapShown}
        location={route.params ? route.params.location : "Find a Location"}
        availableProperties={properties ? properties.length : undefined} // property number shown in header
      />
      {mapShown ? (
        <View style={{ flex: 1, overflow: "hidden" }}>
          <Map
            properties={properties}
            mapRef={mapRef}
            location={location ? location : "Find a Location"}
            setLocation={setLocation}
            // setProperies={setProperties}
            // passes down region which we get from pressing a suggestion location which then navigates to the map region with the below data
            initialRegion={
              route.params
                ? {
                    latitude: Number(route.params.lat),
                    longitude: Number(route.params.lon),
                    latitudeDelta: 0.4,
                    longitudeDelta: 0.4,
                  }
                : undefined
            }
          />
          {/* <MapView style={{ height: "100%", width: "100%" }} /> */}
        </View>
      ) : (
        <>
          {properties.length > 0 ? (
            <Animated.FlatList
              onScroll={Animated.event(
                [
                  {
                    nativeEvent: {
                      contentOffset: {
                        y: scrollAnimation,
                      },
                    },
                  },
                ],
                { useNativeDriver: true }
              )}
              // play about with minus, previously -2
              contentContainerStyle={{ paddingTop: HEADERHEIGHT - 30 }}
              bounces={false}
              scrollEventThrottle={16}
              data={properties}
              keyExtractor={(item) => item.ID.toString()}
              showsVerticalScrollIndicator={false}
              // style={{ marginHorizontal: LISTMARGIN }}
              renderItem={({ item }) => (
                <Card style={{ marginVertical: 5 }} property={item} />
              )}
            />
          ) : (
            <View style={styles.lottieContainer}>
              <LottieView
                autoPlay
                loop
                style={styles.lottie}
                source={require("../../assets/lotties/SearchScreen.json")}
              />
              <Text category={"h6"}>Begin Your Search</Text>
              <Text appearance={"hint"} style={styles.subHeader}>
                Find apartments anytime and anywhere.
              </Text>
            </View>
          )}
        </>
      )}
      {/* render data via flatlist which is animated */}
    </Screen>
  );
};

// import { useState, useEffect, useRef } from "react";
// import MapView from "react-native-maps";
// import LottieView from "lottie-react-native";
// import { useNavigation } from "@react-navigation/native";

// import { endpoints, HEADERHEIGHT, queryKeys } from "../constants";
// import { AnimatedListHeader } from "../components/AnimatedListHeader";
// import { getPropertiesInArea } from "../data/properties";
// import { Map } from "../components/Map";
// import { SearchScreenParams } from "../types";
// import { properties } from "../types/properties";

// import { useSearchPropertiesQuery } from "../hooks/queries/useSearchPropertiesQuery";

// export const SearchScreen = ({
//   route,
// }: {
//   route: { params: SearchScreenParams };
// }) => {
//   const navigation = useNavigation();
//   const [mapShown, setMapShown] = useState<boolean>(false);
//   const [scrollAnimation] = useState(new Animated.Value(0));
//   const mapRef = useRef<MapView | null>(null);
//   const [location, setLocation] = useState<string | undefined>(undefined);
//   let boundingBox: number[] = [];
//   if (route.params?.boundingBox)
//     boundingBox = [
//       Number(route.params.boundingBox[0]),
//       Number(route.params.boundingBox[1]),
//       Number(route.params.boundingBox[2]),
//       Number(route.params.boundingBox[3]),
//     ];
//   const searchProperties = useSearchPropertiesQuery(boundingBox);

//   return (
//     <Screen>
//       <AnimatedListHeader
//         scrollAnimation={scrollAnimation}
//         setMapShown={setMapShown}
//         mapShown={mapShown}
//         location={location ? location : "Find a Location"}
//         availableProperties={
//           searchProperties.data ? searchProperties.data.length : undefined
//         }
//       />

//       {mapShown ? (
//         <Map
//           properties={searchProperties?.data ? searchProperties.data : []}
//           mapRef={mapRef}
//           location={location ? location : "Find a Location"}
//           setLocation={setLocation}
//           initialRegion={
//             route.params
//               ? {
//                   latitude: Number(route.params.lat),
//                   longitude: Number(route.params.lon),
//                   latitudeDelta: 0.4,
//                   longitudeDelta: 0.4,
//                 }
//               : undefined
//           }
//         />
//       ) : (
//         <>
//           {searchProperties.data && searchProperties.data?.length > 0 ? (
//             <Animated.FlatList
//               onScroll={Animated.event(
//                 [
//                   {
//                     nativeEvent: {
//                       contentOffset: {
//                         y: scrollAnimation,
//                       },
//                     },
//                   },
//                 ],
//                 { useNativeDriver: true }
//               )}
//               contentContainerStyle={{ paddingTop: HEADERHEIGHT - 20 }}
//               bounces={false}
//               scrollEventThrottle={16}
//               data={searchProperties?.data}
//               keyExtractor={(item) => item.ID.toString()}
//               showsVerticalScrollIndicator={false}
//               renderItem={({ item }) => (
//                 <Card
//                   style={styles.card}
//                   properties={item}
//                   onPress={() =>
//                     navigation.navigate("propertiesDetails", {
//                       propertiesID: item.ID,
//                     })
//                   }
//                 />
//               )}
//             />
//           ) : (
//             <>
//               {route.params ? (
//                 <View style={styles.lottieContainer}>
//                   <Text category={"h6"}>No Properties Found</Text>
//                   <Text appearance={"hint"}>
//                     Please search in a different location.
//                   </Text>
//                 </View>
//               ) : (
//                 <View style={styles.lottieContainer}>
//                   <LottieView
//                     autoPlay
//                     loop
//                     style={styles.lottie}
//                   />
//                   <Text category={"h6"}>Begin Your Search</Text>
//                   <Text appearance={"hint"} style={styles.subHeader}>
//                     Find apartments anytime and anywhere.
//                   </Text>
//                 </View>
//               )}
//             </>
//           )}
//         </>
//       )}
//     </Screen>
//   );
// };

const styles = StyleSheet.create({
  card: { marginVertical: 5 },
  lottieContainer: {
    backgroundColor: "#fff",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  lottie: { height: 200, width: 200 },
  subHeader: {
    marginTop: 10,
  },
});

// import React, { useState, useRef, useEffect } from "react";
// import {
//   Animated,
//   View,
//   StyleSheet,
//   FlatList,
//   LayoutChangeEvent,
// } from "react-native";
// import { Screen } from "../../components/ui/Screen";
// import { LISTMARGIN } from "../../constants";
// import { SearchScreenParams } from "../../types/navigation";
// import { Card } from "../../components/ui/Card/Card";

// export const SearchScreen = ({
//   route,
// }: {
//   route: { params: SearchScreenParams };
// }) => {
//   const [mapShown, setMapShown] = useState<boolean>(false);
//   const [scrollAnimation] = useState(new Animated.Value(0));
//   // const mapRef = useRef<MapView | null>(null);
//   // const [properties, setProperties] = useState<Property[]>([]);
//   const [location, setLocation] = useState<string | undefined>(undefined);

//   const properties = [
//     {
//       ID: 1, // Changed from 'id' to 'ID' to match Property type
//       images: [
//         "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%3Fid%3DOIP.sN1pVaQ7SMfmzIydnPSKcgHaH1%26pid%3DApi&f=1",
//         "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.P4DMJbCaao_dpIs5dCb6IgHaLH%26pid%3DApi&f=1",
//       ],
//       rentLow: 3750,
//       rentHigh: 31054,
//       bedroomLow: 1,
//       bedroomHigh: 5,
//       name: "Riverhouse at 11th",
//       street: "1170 NW 11th St",
//       city: "Miami",
//       state: "Florida",
//       zip: 33136,
//       tags: ["Parking"],
//       lat: 25.78354,
//       lng: -80.21391,
//       apartments: [], // Required by Property type
//       stars: 4.5, // Required by Property type
//       unitType: "multiple" as const, // Required by Property type
//       phoneNumber: "123-456-7890", // Required by Property type
//     },
//     {
//       ID: 2, // Changed from 'id' to 'ID' to match Property type
//       images: [
//         "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%3Fid%3DOIP.sN1pVaQ7SMfmzIydnPSKcgHaH1%26pid%3DApi&f=1",
//         "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.P4DMJbCaao_dpIs5dCb6IgHaLH%26pid%3DApi&f=1",
//       ],
//       rentLow: 4250,
//       rentHigh: 35000,
//       bedroomLow: 2,
//       bedroomHigh: 6,
//       name: "Miami Downtown Tower",
//       street: "200 Biscayne Blvd",
//       city: "Miami",
//       state: "Florida",
//       zip: 33131,
//       tags: ["Pool", "Gym"],
//       lat: 25.77427,
//       lng: -80.19366,
//       apartments: [], // Required by Property type
//       stars: 4.2, // Required by Property type
//       unitType: "multiple" as const, // Required by Property type
//       phoneNumber: "987-654-3210", // Required by Property type
//     },
//   ];

//   // Remove the old carousel logic since Card component handles it
//   return (
//     <Screen style={{ marginHorizontal: LISTMARGIN }}>
//       <FlatList
//         data={properties}
//         keyExtractor={(item) => item.ID.toString()}
//         renderItem={({ item }) => (
//           <Card property={item} style={{ marginVertical: 5 }} />
//         )}
//         showsVerticalScrollIndicator={false}
//       />
//     </Screen>
//   );
// };
