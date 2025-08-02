import { useEffect, useState } from 'react';
import { AccessToken, LoginManager, Profile } from 'react-native-fbsdk-next';

export const useFacebookLogin = () => {
  const [user, setUser] = useState<Profile | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = async () => {
    try {
      const result = await LoginManager.logInWithPermissions([
        'public_profile',
        'email',
      ]);

      if (result.isCancelled) {
        console.log('User cancelled login');
        return;
      }

      const tokenData = await AccessToken.getCurrentAccessToken();

      if (tokenData) {
        setAccessToken(tokenData.accessToken);
        setIsLoggedIn(true);

        try {
          const profile = await Profile.getCurrentProfile();
          setUser(profile);
        } catch (err) {
          console.log("Error fetching profile:", err);
        }
      }
    } catch (error) {
      console.error('Facebook login error:', error);
    }
  };

  const logout = () => {
    try {
      // LoginManager.logOut() is synchronous, so no need for async/await
      LoginManager.logOut();
      
      // Clear all state
      setUser(null);
      setAccessToken(null);
      setIsLoggedIn(false);
      
      console.log('Successfully logged out');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const tokenData = await AccessToken.getCurrentAccessToken();
        
        if (tokenData) {
          setAccessToken(tokenData.accessToken);
          
          try {
            const profile = await Profile.getCurrentProfile();
            if (profile) {
              setUser(profile);
              setIsLoggedIn(true);
            } else {
              setIsLoggedIn(false);
            }
          } catch (profileError) {
            console.error('Error getting profile:', profileError);
            setIsLoggedIn(false);
          }
        } else {
          setIsLoggedIn(false);
        }
      } catch (err) {
        console.error('Error checking login status:', err);
        setIsLoggedIn(false);
      }
    };

    checkLoginStatus();
  }, []);

  return {
    user, // entire Profile object — safely check before use
    accessToken,
    isLoggedIn,
    login,
    logout,
  };
};