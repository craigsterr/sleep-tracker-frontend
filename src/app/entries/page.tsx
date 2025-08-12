import SleepEntryList from "@/components/custom/SleepEntryList";

export default function Entries() {
  return (
    <>
      <section id="hero" className="flex items-center flex-col">
        <h1>sleeby</h1>
        <p>For the thinking insomniac</p>
      </section>
      <SleepEntryList />
    </>
  );
}
