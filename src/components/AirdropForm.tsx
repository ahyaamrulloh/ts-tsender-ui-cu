"use client";

import { useState } from "react";
import InputField from "@/components/ui/InputField";

export default function AirdropForm() {
  const [tokenAddress, setTokenAddress] = useState("");
  return (
    <div>
      <InputField
        label="Token Address"
        placeholder="Enter token contract address (e.g., 0x...)"
        value={tokenAddress}
        onChange={e => (e.target.value)}
      />
    </div>
  );
}
