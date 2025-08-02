import { View, Text,Button, Image } from 'react-native'
import React from 'react'
import { useFacebookLogin } from './hooks/useFacebookLogin'
const HookLogin = () => {
    const { user, login, logout, isLoggedIn,accessToken } = useFacebookLogin()
  
    console.log('User:', user);
    return (
    <View>
      <Text>Facebook Login</Text>

      <Button
        title={isLoggedIn ? 'Logout' : 'Login with Facebook'}
        onPress={isLoggedIn ? logout : login}
      />


        {isLoggedIn && (
            <View style={{ alignItems: 'center', marginTop: 20 }}>
            <Text>{user?.firstName}</Text>
            {user?.imageURL && (
                <Image
                source={{ uri: user.imageURL }}
                style={{ width: 200, height: 200 }}
                resizeMode="contain"
                />
            )}
            <Text>Access Token: {accessToken}</Text>
            </View>
        )}

    </View>
  )
}



export default HookLogin