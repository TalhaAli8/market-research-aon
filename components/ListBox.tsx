"use client";
import { Listbox, ListboxButton, ListboxOption, ListboxOptions, Button } from "@headlessui/react";
import { useState } from "react";
import Prompt from "@/api/prompt";

const industry = [
  { id: 1, name: "Food" },
  { id: 2, name: "Technology" },
  { id: 3, name: "Healthcare" },
  { id: 4, name: "Finance" },
  { id: 5, name: "Education" },
]

const baseURL = "https://nextjs-rose-sigma-78.vercel.app";
// const baseURL = "http://localhost:3000";

export default function ListBox() {
  const [selectedIndustry, setSelectedIndustry] = useState(industry[0])

  const onSubmit = async () => {
    const prompt = Prompt(selectedIndustry.name);
    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: prompt
        })
      })
      const data = await response.json();
      const j_obj = JSON.parse(data.summary);
      console.log(data);
      console.log(j_obj);
      return data;
    } catch (error) {
      console.error("Error fetching data:", error);
      return null;
    }
  }

  return (
    <>
    <Listbox value={selectedIndustry} onChange={setSelectedIndustry}>
      <ListboxButton>{selectedIndustry.name}</ListboxButton>
      <ListboxOptions anchor="bottom">
        {industry.map((ind) => (
          <ListboxOption key={ind.id} value={ind} className="data-focus:bg-blue-100">
            {ind.name}
          </ListboxOption>
        ))}
      </ListboxOptions>
    </Listbox>
    <Button onClick={onSubmit} className="inline-flex items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-600 data-open:bg-gray-700">
      Save changes
    </Button>
    </>
  )
}