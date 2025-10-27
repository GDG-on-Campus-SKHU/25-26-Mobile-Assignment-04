
import React from 'react';
import { View, StyleSheet } from 'react-native';
import ImageComponent from '../components/ImageComponent';
import InputComponent from '../components/TextInputComponent';
import ButtonComponent from '../components/ButtonComponent';

const SignInScreen = () => {
  return (

    <View style={styles.container}>

       
      <ImageComponent /> {/*이미지부터 띄우기*/ }

    
      <InputComponent 
        placeholder="이메일" 
       {/**인풋 컴포넌트 두개 */}
      />
      <InputComponent 
        placeholder="비밀번호" 
        isPassword={true} 
      />


      <ButtonComponent text="로그인" /> {/**로그인 props */}

    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',  
    backgroundColor: 'white', 
  }
});

export default SignInScreen;