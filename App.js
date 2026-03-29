import React from "react";
import { enableScreens } from "react-native-screens";
import AppNavigator from "./src/navigators/AppNavigator";
import { Provider } from "react-redux";
import store from "./src/lib/createReducer";

enableScreens();

export default function App(){
  
  // return <AppNavigator />;
  return(
    <Provider store={store}>
        <AppNavigator />
    </Provider>
  )
}