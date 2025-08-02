
# React Native Facebook Login with Custom Hook

This project demonstrates how to integrate Facebook Login in a React Native application using a custom hook `useFacebookLogin`.

## Installation

1.  Install the required dependencies:

    ```bash
    npm install react-native-fbsdk-next
    ```

## Android Setup

1.  **Configure Facebook App:**
    *   Go to the [Facebook for Developers](https://developers.facebook.com/) portal and create a new app if you haven't already.
    *   In your Facebook App's settings, go to "Settings" > "Basic" and add the "Android" platform.
    *   You will need to provide the following:
        *   **Package Name:** `com.facebookfirebaselogin`
        *   **Class Name:** `com.facebookfirebaselogin.MainActivity`
        *   **Key Hashes:** You'll need to generate a development key hash and a release key hash. You can generate a development key hash using the following command:

            ```bash
            keytool -exportcert -alias androiddebugkey -keystore android/app/debug.keystore | openssl sha1 -binary | openssl base64
            ```

            The default password for the debug keystore is `android`.

2.  **Update `strings.xml`:**

    Open `android/app/src/main/res/values/strings.xml` and add your Facebook App ID and client token:

    ```xml
    <resources>
        <string name="app_name">facebookfirebaselogin</string>

        <string name="facebook_app_id">YOUR_APP_ID</string>
        <string name="fb_login_protocol_scheme">fbYOUR_APP_ID</string>
        <string name="facebook_client_token">YOUR_CLIENT_TOKEN</string>
    </resources>
    ```

3.  **Update `AndroidManifest.xml`:**

    Open `android/app/src/main/AndroidManifest.xml` and add the following `meta-data` elements and `activity` within the `<application>` tag:

    ```xml
    <application ...>
        ...
        <meta-data android:name="com.facebook.sdk.ApplicationId" android:value="@string/facebook_app_id"/>
        <meta-data android:name="com.facebook.sdk.ClientToken" android:value="@string/facebook_client_token"/>
        ...
        <activity android:name="com.facebook.FacebookActivity"
            android:configChanges=
                    "keyboard|keyboardHidden|screenLayout|screenSize|orientation"
            android:label="@string/app_name" />
        <activity
            android:name="com.facebook.CustomTabActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="@string/fb_login_protocol_scheme" />
            </intent-filter>
        </activity>
    </application>
    ```

4.  **Update `build.gradle`:**

    Open `android/app/build.gradle` and add the following dependency:

    ```groovy
    dependencies {
        ...
        implementation 'com.facebook.android:facebook-login:latest.release'
    }
    ```

## Usage

Import the `useFacebookLogin` hook into your component:

```javascript
import { useFacebookLogin } from './hooks/useFacebookLogin';
```

Then, use the hook in your component:

```javascript
const { user, login, logout, isLoggedIn, accessToken } = useFacebookLogin();
```

## API

The `useFacebookLogin` hook returns an object with the following properties:

*   `user`: The Facebook user profile object. `null` if the user is not logged in.
*   `login`: A function to initiate the Facebook login process.
*   `logout`: A function to log the user out.
*   `isLoggedIn`: A boolean value indicating whether the user is logged in or not.
*   `accessToken`: The user's access token. `null` if the user is not logged in.

## Example

Here is a complete example of how to use the `useFacebookLogin` hook in a component:

```javascript
import { View, Text, Button, Image } from 'react-native';
import React from 'react';
import { useFacebookLogin } from './hooks/useFacebookLogin';

const HookLogin = () => {
  const { user, login, logout, isLoggedIn, accessToken } = useFacebookLogin();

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
  );
};

export default HookLogin;
```
