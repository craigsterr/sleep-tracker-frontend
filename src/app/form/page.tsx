"use client";
import SleepEntryForm from "@/components/custom/SleepEntryForm";

export default function Home() {
  return (
    <>
      <main className="flex justify-center items-center flex-col space-y-5 p-10">
        {/* Hero section */}
        <section id="hero" className="flex items-center flex-col">
          <h1>sleeby</h1>
          <p>For the thinking insomniac</p>
        </section>

        {/* Entry submission section */}
        <SleepEntryForm />
      </main>
    </>
  );
}
