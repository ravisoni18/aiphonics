import * as WebBrowser from 'expo-web-browser';
import * as AuthSession from 'expo-auth-session';
import { User } from '../types';

WebBrowser.maybeCompleteAuthSession();

// Replace these with your actual Google OAuth credentials
// Get them from: https://console.cloud.google.com/
const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID';

export const googleAuthConfig = {
  clientId: GOOGLE_CLIENT_ID,
  // Add your iOS and Android client IDs if different
  iosClientId: 'YOUR_IOS_CLIENT_ID',
  androidClientId: 'YOUR_ANDROID_CLIENT_ID',
};

export interface GoogleAuthResponse {
  type: 'success' | 'error' | 'cancel';
  user?: User;
  error?: string;
}

export const signInWithGoogle = async (): Promise<GoogleAuthResponse> => {
  try {
    const redirectUri = AuthSession.makeRedirectUri({
      useProxy: true,
    });

    const result = await AuthSession.startAsync({
      authUrl: `https://accounts.google.com/o/oauth2/v2/auth?${new URLSearchParams({
        client_id: GOOGLE_CLIENT_ID,
        redirect_uri: redirectUri,
        response_type: 'token',
        scope: 'profile email',
      })}`,
      returnUrl: redirectUri,
    });

    if (result.type === 'success' && result.params.access_token) {
      // Fetch user info from Google
      const userInfoResponse = await fetch(
        'https://www.googleapis.com/oauth2/v2/userinfo',
        {
          headers: { Authorization: `Bearer ${result.params.access_token}` },
        }
      );

      const userInfo = await userInfoResponse.json();

      const user: User = {
        id: userInfo.id,
        email: userInfo.email,
        name: userInfo.name,
        photo: userInfo.picture,
      };

      return { type: 'success', user };
    }

    if (result.type === 'cancel') {
      return { type: 'cancel' };
    }

    return { type: 'error', error: 'Authentication failed' };
  } catch (error) {
    console.error('Google sign in error:', error);
    return { type: 'error', error: String(error) };
  }
};
