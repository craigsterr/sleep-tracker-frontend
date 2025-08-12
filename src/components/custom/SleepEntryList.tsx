"use client";

import { useEffect, useState } from "react";

type Circumstance = {
  id: number;
  name: string;
  sleepEntryId: number;
};

type SleepEntry = {
  id: number;
  date: Date;
  sleepTime: string;
  wakeTime: string;
  hours: number;
  sleepQuality: number;
  circumstances?: Circumstance[];
  notes?: string;
  createdAt: Date;
};

const sleepQualities = [
  { emoji: "😵", color: "bg-red-600", quality: 0 },
  { emoji: "😫", color: "bg-orange-600", quality: 1 },
  { emoji: "😐", color: "bg-yellow-600", quality: 2 },
  { emoji: "🙂", color: "bg-lime-600", quality: 3 },
  { emoji: "😴", color: "bg-blue-600", quality: 4 },
];

const sleepBgColors = [
  "bg-gradient-to-b from-red-800/25 to-black/0",
  "bg-gradient-to-b from-orange-800/25 to-orange-950/0",
  "bg-gradient-to-b from-yellow-800/25 to-yellow-950/0",
  "bg-gradient-to-b from-lime-800/25 to-lime-950/0",
  "bg-gradient-to-b from-blue-800/25 to-blue-950/0",
];
const sleepBorderColors = [
  "border border-red-900",
  "border border-orange-900",
  "border border-yellow-900",
  "border border-lime-900",
  "border border-blue-900",
];

export default function SleepEntryList() {
  const [entries, setEntries] = useState<SleepEntry[]>([]);

  const fetchEntries = async () => {
    const response = await fetch("http://localhost:4000/sleep-entries", {
      method: "GET",
    });

    const responseJson = await response.json();
    const entries = responseJson.entries;
    const sortedEntries = entries.sort(
      (a: SleepEntry, b: SleepEntry) =>
        new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    setEntries(sortedEntries);
  };

  const deleteEntry = async (id: number) => {
    const response = await fetch(`http://localhost:4000/sleep-entries/${id}`, {
      method: "DELETE",
    });
    fetchEntries();
  };

  const convertToAmPm = (time: string) => {
    if (!time) {
      return "";
    }

    const [hour, minute] = time.split(":");
    const date = new Date();
    date.setHours(parseInt(hour, 10), parseInt(minute, 10));
    return date.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const convertToHM = (hoursFloat: number) => {
    const hoursRounded = Math.floor(hoursFloat);
    const minutesRounded = Math.floor((hoursFloat - hoursRounded) * 60);
    return `${hoursRounded}h ${minutesRounded}m`;
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  return (
    <>
      {/* Entries section */}
      <section
        id="entries"
        className="justify-center items-center flex flex-col p-10"
      >
        <h2 className="text-center mb-10">Sleep Entries</h2>

        {/* Entries container */}
        <div className="flex flex-row gap-10 overflow-x-auto max-w-7xl border p-10 border-zinc-500">
          {/* List of Entries */}
          {entries &&
            entries.map((entry) => {
              return (
                // Entry container
                <div
                  key={entry.id}
                  className={`space-y-5 flex flex-col p-10 rounded-xl min-w-80 ${
                    entry.sleepQuality !== -1 &&
                    sleepBgColors[entry.sleepQuality]
                  } ${
                    entry.sleepQuality !== -1
                      ? sleepBorderColors[entry.sleepQuality]
                      : "border border-zinc-800"
                  }`}
                >
                  <div className="flex flex-col justify-center">
                    {/* ID for dev tracking
                    <p>ID: {entry.id}</p> */}

                    {/* Sleep to wake time */}
                    <p className="flex justify-center gap-2 text-xl">
                      {convertToAmPm(entry.sleepTime)} <b> TO </b>{" "}
                      {convertToAmPm(entry.wakeTime)}
                    </p>

                    {/* Hours of sleep */}
                    <p className="text-5xl font-bold text-center">
                      <span
                        className={
                          entry.hours > 8 ? "text-green-500" : "text-yellow-500"
                        }
                      >
                        {convertToHM(entry.hours)}
                      </span>
                    </p>
                    <p className="text-lg text-center text-zinc-400">
                      Hours of sleep
                    </p>

                    {/* Display sleep quality */}
                    <p className="flex justify-center text-2xl">
                      {entry.sleepQuality !== -1
                        ? sleepQualities[entry.sleepQuality].emoji
                        : "🚫"}
                    </p>
                  </div>

                  {/* List circumstances */}
                  {entry.circumstances && entry.circumstances.length > 0 && (
                    <div className="space-y-2">
                      <p className="font-bold">CIRCUMSTANCES</p>
                      <hr className="border-gray-700" />
                      <div className="flex flex-col gap-2 p-3 rounded-xl">
                        {entry.circumstances &&
                          entry.circumstances.map((circumstance, j) => {
                            return (
                              <p key={j} className="border p-1 flex rounded-xl">
                                {circumstance.name}
                              </p>
                            );
                          })}
                      </div>
                    </div>
                  )}

                  {entry.notes && (
                    <div className="space-y-2">
                      <p className="font-bold">NOTES</p>
                      <hr className="border-gray-700" />
                      <div className="flex gap-2 p-3 rounded-xl">
                        <p>{entry.notes}</p>
                      </div>
                    </div>
                  )}

                  {/* Delete/Edit entry */}
                  <div className="flex justify-between flex-col items-center mt-auto space-y-2">
                    <button className="mt-auto bg-yellow-500 text-black text-xl font-bold">
                      View Details
                    </button>
                    <div className="flex gap-2">
                      <p
                        onClick={() => deleteEntry(entry.id)}
                        className="text-red-700 hover:cursor-pointer hover:underline"
                      >
                        Delete
                      </p>
                      <p className="text-zinc-400 hover:cursor-pointer hover:underline">
                        Edit
                      </p>
                    </div>

                    {/* Date of sleep */}
                    <p className="text-zinc-600 ">
                      On {new Date(entry.date).toDateString()}
                    </p>
                  </div>
                </div>
              );
            })}
        </div>
      </section>
    </>
  );
}
