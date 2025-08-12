"use client";

import { useRouter } from "next/navigation";
import SignInGoogle from "./SignInGoogle";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";

export default function LoginForm() {
  const router = useRouter();

  const handleGoogleLogin = async (credential: string) => {
    const token = credential;

    const response = await fetch(
      "http://localhost:4000/api/auth/google-login",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      }
    );

    const data = await response.json();

    if (data.success) {
      console.log("User info:", data);
      router.push("/entries");
    }
  };

  return (
    <>
      <GoogleOAuthProvider
        clientId={process.env.NEXT_PUBLIC_GOOGLE_OAUTH_CLIENT_ID!}
      >
        <div className="flex flex-col gap-5 items-center ">
          <div className="flex-col flex gap-2 border p-10 rounded-xl">
            <input type="text" placeholder="Username" />
            <input type="text" placeholder="Password" />
            <button>Login</button>
            <GoogleLogin
              onSuccess={(credentialResponse) =>
                handleGoogleLogin(credentialResponse.credential!)
              }
              onError={() => {
                console.log("Login Failed");
              }}
            />
          </div>
          <p>OR</p>
          <div className="flex-col flex gap-2 border p-10 rounded-xl">
            <input type="text" placeholder="Username" />
            <input type="text" placeholder="Password" />
            <button>Sign Up</button>
            <SignInGoogle />
          </div>
        </div>
      </GoogleOAuthProvider>
    </>
  );
}
