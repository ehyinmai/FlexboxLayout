import React from "react";
import {ScrollView} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import FlexExample from "./examples/flexsample";
import FlexDirectionBasics from "./examples/flexdirecsample";
import DirectionLayout from "./examples/layoutdirecsample";
import JustifyContentBasics from "./examples/justifyconsample";
import AlignItemsLayout from "./examples/alignitemsample";
import AlignSelfLayout from "./examples/alignselfsample";
import AlignContentLayout from "./examples/aligncontent";
import FlexWrapLayout from "./examples/flexwrapsample";
import FlexBGS from "./examples/flexbgs";
import RowGapAndColumnGap from "./examples/rowgapcg";
import WidthHeightBasics from "./examples/widthheight";
import PositionLayout from "./examples/positionsample";


 export default function App () {
  return (
    <>
    <SafeAreaView style={{flex: 1}}>
      <ScrollView>
        <FlexExample />
        <FlexDirectionBasics />
        <DirectionLayout />
        <JustifyContentBasics />
        <AlignItemsLayout />
        <AlignSelfLayout />
        <AlignContentLayout />
        <FlexWrapLayout />
        <FlexBGS />
        <RowGapAndColumnGap />
        <WidthHeightBasics />
        <PositionLayout />
      </ScrollView>
    </SafeAreaView>
    </>
  );
}

