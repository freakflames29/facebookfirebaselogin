import { View, Text, Image } from 'react-native';
import React from 'react';
import { AccessToken, LoginButton, Profile } from 'react-native-fbsdk-next';

const FB = () => {
  const [loginUser, setLoginUser] = React.useState<Profile>();

  return (
    <View>
      <LoginButton
        onLoginFinished={(error, result) => {
          if (error) {
            console.log('login has error: ' + result.error);
          } else if (result.isCancelled) {
            console.log('login is cancelled.');
          } else {
            AccessToken.getCurrentAccessToken().then(data => {
              console.log(data.accessToken.toString());
            });

            const currentProfile = Profile.getCurrentProfile().then(function (
              currentProfile,
            ) {
              if (currentProfile) {
                console.log('Current profile: ' + currentProfile);
                console.log(
                  'The current logged user is: ' +
                    currentProfile.name +
                    '. Their profile id is: ' +
                    currentProfile.imageURL,
                );

                setLoginUser(currentProfile);
              }
            });
          }
        }}
        onLogoutFinished={() => console.log('logout.')}
      />
      <View style={{ alignItems: 'center', marginTop: 20 }}>
        <Text>{loginUser?.firstName}</Text>

        {loginUser?.imageURL && (
          <Image
            source={{ uri: loginUser?.imageURL }}
            style={{ width: 200, height: 200 }}
            resizeMode="contain"
          />
        )}
      </View>
    </View>
  );
};

export default FB;
