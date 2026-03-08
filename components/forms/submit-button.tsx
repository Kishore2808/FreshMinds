"use client";

import { useFormStatus } from "react-dom";

interface SubmitButtonProps {
  label: string;
  pendingLabel: string;
  disabled?: boolean;
}

export function SubmitButton({ label, pendingLabel, disabled = false }: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button className="button" type="submit" disabled={disabled || pending}>
      {pending ? pendingLabel : label}
    </button>
  );
}

