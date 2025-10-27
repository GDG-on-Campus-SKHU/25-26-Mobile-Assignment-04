// mobile_project/App.js (바깥쪽 '진짜' 파일)

import { View } from "react-native";
import { StatusBar } from "expo-status-bar";

// 👇 경로가 './src/screens/...' 로 되어있는지 확인!
import SignInScreen from "./src/screens/SignInScreen"; 

const App = () => {
  return (
    // <View> 대신 <View style={{flex: 1}}> 로 감싸주면
    // SignInScreen이 화면 전체를 채우게 됩니다.
    <View style={{ flex: 1 }}> 
      <StatusBar style="dark" />
      <SignInScreen /> 
    </View>
  );
};

export default App;