"use client";
import LoginForm from "@/components/custom/LoginForm";

export default function Login() {
  return (
    <>
      <main className="flex justify-center items-center flex-col space-y-5 p-10">
        {/* Hero section */}
        <section id="hero" className="flex items-center flex-col">
          <h1>sleeby</h1>
          <p>For the thinking insomniac</p>
        </section>

        {/* Entry submission section */}
        <LoginForm />
      </main>
    </>
  );
}
