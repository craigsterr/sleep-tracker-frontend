"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const sleepQualities = [
  { emoji: "😵", color: "bg-red-600", quality: 0 },
  { emoji: "😫", color: "bg-orange-600", quality: 1 },
  { emoji: "😐", color: "bg-yellow-600", quality: 2 },
  { emoji: "🙂", color: "bg-lime-600", quality: 3 },
  { emoji: "😴", color: "bg-blue-600", quality: 4 },
];

export default function SleepEntryForm() {
  const [dateInput, setDateInput] = useState("");
  const [sleepTimeInput, setSleepTimeInput] = useState("");
  const [wakeTimeInput, setWakeTimeInput] = useState("");
  const [hoursInput, setHoursInput] = useState(-1);
  const [hoursDisplay, setHoursDisplay] = useState("");
  const [sleepQualityInput, setSleepQualityInput] = useState(-1);
  const [circumstanceInput, setCircumstanceInput] = useState("");
  const [notesInput, setNotesInput] = useState("");
  const [circumstances, setCircumstances] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  // Submit Sleep Entry
  const submitEntry = async () => {
    setIsLoading(true);

    if (!dateInput) {
      alert("Enter a date!");
    }
    if (!sleepTimeInput) {
      alert("Enter a sleep time!");
    }
    if (!wakeTimeInput) {
      alert("Enter a wake time!");
    }
    if (!sleepQualityInput) {
      alert("Enter your sleep quality!");
    }

    const parsedDate = new Date(dateInput);
    const hours = Number(hoursInput);

    if (isNaN(parsedDate.getTime())) {
      setIsLoading(false);
      alert("Invalid date!");
      return;
    }

    if (isNaN(hours)) {
      setIsLoading(false);
      alert("Invalid hours!");
      return;
    }

    const date = parsedDate.toISOString();

    const response = await fetch("http://localhost:4000/sleep-entries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        date,
        sleepTime: sleepTimeInput,
        wakeTime: wakeTimeInput,
        hours,
        sleepQuality: sleepQualityInput,
        circumstances,
        notes: notesInput,
      }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      setIsLoading(false);
      alert(error.message || "Failed to submit an entry!");
      return;
    }

    setDateInput("");
    setHoursInput(-1);
    setCircumstanceInput("");
    setCircumstances([]);

    setIsLoading(false);
    router.push("/entries");
  };

  const submitCircumstance = async () => {
    if (!circumstanceInput) return;

    if (!circumstances.includes(circumstanceInput)) {
      setCircumstances((prev) => [...prev, circumstanceInput]);
    }
    setCircumstanceInput("");
  };

  const deleteCircumstance = async (circumstance: string) => {
    setCircumstances((prev) => prev.filter((prev) => prev !== circumstance));
  };

  const calculateHoursSlept = (sleepTime: string, wakeTime: string): number => {
    // Turn the times into dates for subtraction
    const today = new Date().toISOString().split("T")[0];
    const sleepDate = new Date(`${today}T${sleepTime}`);
    const wakeDate = new Date(`${today}T${wakeTime}`);

    if (wakeDate <= sleepDate) {
      wakeDate.setDate(wakeDate.getDate() + 1);
    }

    const msSlept = wakeDate.getTime() - sleepDate.getTime();
    const msPerHour = 1000 * 60 * 60;

    const hoursFloat = msSlept / msPerHour;

    return Number(hoursFloat);
  };

  useEffect(() => {
    if (sleepTimeInput && wakeTimeInput) {
      const hoursFloat = calculateHoursSlept(sleepTimeInput, wakeTimeInput);
      setHoursInput(hoursFloat);
      const hoursRounded = Math.floor(hoursFloat);
      const minutesRounded = Math.floor((hoursFloat - hoursRounded) * 60);
      setHoursDisplay(`${hoursRounded}h ${minutesRounded}m`);
    }
  }, [sleepTimeInput, wakeTimeInput]);

  return (
    <>
      <main className="flex justify-center items-center flex-col space-y-10">
        {/* Entry submission section */}
        <section id="submit" className="justify-center flex">
          <div className="flex flex-col space-y-10 p-10 rounded-xl">
            <h2>Submit A Sleep Entry 😴</h2>
            <hr className="border-gray-700" />

            {/* Enter date of sleep */}
            <div className="flex justify-center gap-2 items-center">
              <p>Date of sleep</p>
              <input
                type="date"
                placeholder="Enter date..."
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
              />
            </div>

            {/* Enter sleep time */}
            <div className="flex gap-5 justify-center">
              <div className="flex flex-col gap-2 items-center">
                <p className="font-bold">Sleep Time</p>
                <input
                  type="time"
                  value={sleepTimeInput}
                  onChange={(e) => {
                    setSleepTimeInput(e.target.value);
                  }}
                />
              </div>

              {/* Enter wake time */}
              <div className="flex flex-col gap-2 items-center">
                <p className="font-bold">Wake Time</p>
                <input
                  type="time"
                  value={wakeTimeInput}
                  onChange={(e) => {
                    setWakeTimeInput(e.target.value);
                  }}
                />
              </div>
            </div>

            {/* Display hours of sleep */}
            <div className="space-y-2">
              <p className="text-3xl font-bold text-center">
                <span>{hoursInput !== -1 ? hoursDisplay : "Empty"}</span>
              </p>
              <p className="text-lg text-center text-zinc-400">
                Hours of sleep
              </p>
            </div>
            <hr className="border-gray-700" />
            <div className="space-y-2">
              {/* Enter sleep quality */}
              <p className="flex justify-center font-bold">Sleep Quality</p>
              <div className="flex justify-center gap-2">
                {sleepQualities &&
                  sleepQualities.map((quality) => {
                    return (
                      <div key={quality.quality}>
                        {sleepQualityInput === quality.quality ? (
                          <button className={"bg-purple-200"}>
                            {quality.emoji}
                          </button>
                        ) : (
                          <button
                            onClick={() =>
                              setSleepQualityInput(quality.quality)
                            }
                            className={quality.color}
                          >
                            {quality.emoji}
                          </button>
                        )}
                      </div>
                    );
                  })}
              </div>
              <div className="flex justify-between text-zinc-500">
                <p>Terrible</p>
                <p>Great</p>
              </div>
            </div>

            {/* Enter and add circumstances */}
            <div className="flex flex-col space-y-5">
              <div className="gap-2 flex">
                <input
                  type="text"
                  placeholder="Enter circumstance..."
                  value={circumstanceInput}
                  onChange={(e) => setCircumstanceInput(e.target.value)}
                />
                <button onClick={submitCircumstance}>Add</button>
              </div>
              {circumstances.length > 0 && (
                <div className="flex gap-2 flex-wrap">
                  {circumstances.map((circumstance, i) => (
                    <p
                      key={i}
                      onClick={() => deleteCircumstance(circumstance)}
                      className="border p-1 cursor-pointer hover:bg-white/25"
                    >
                      {circumstance} <span className="text-red-500">✖</span>
                    </p>
                  ))}
                </div>
              )}

              {/* Enter notes (optional) */}
              <textarea
                placeholder="Notes here (optional)..."
                value={notesInput}
                onChange={(e) => {
                  setNotesInput(e.target.value);
                }}
                className="border p-2 rounded-xl"
              />
            </div>
            <hr className="border-gray-700" />

            {/* Submission button */}
            <button onClick={submitEntry} disabled={isLoading}>
              {isLoading ? "Loading" : "Submit"}
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
