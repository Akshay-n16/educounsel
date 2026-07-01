"use client";

import { Search } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

export function SearchBar({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <InputGroup>
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupInput value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search college or course name" aria-label="Search college or course name" />
    </InputGroup>
  );
}
