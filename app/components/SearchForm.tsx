// app/components/SearchForm.tsx
// Controlled search input. Sends each change up to the parent.
"use client";

import { useState } from "react";

interface SearchFormProps {
  onSubmit: (phrase: string) => void;
}

export default function SearchForm({ onSubmit }: SearchFormProps) {
  const [inputText, setInputText] = useState("");

  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputText(e.target.value);
    onSubmit(e.target.value);
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(inputText);
  };

  return (
    <form onSubmit={handleFormSubmit} className="mb-3">
      <label htmlFor="search-term" className="form-label">
        Search
      </label>
      <input
        id="search-term"
        type="text"
        className="form-control"
        placeholder="Enter a search term (searches album descriptions)"
        value={inputText}
        onChange={handleChangeInput}
      />
    </form>
  );
}
