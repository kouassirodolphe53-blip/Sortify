"use client";

import { useTransition } from "react";
import { updateTaskStatus } from "@/lib/actions";

type StatusValue = "OFFEN" | "IN_ARBEIT" | "ERLEDIGT";

type StatusSelectProps = {
  taskId: number;
  value: StatusValue;
};

export default function StatusSelect({
  taskId,
  value,
}: StatusSelectProps) {
  const [isPending, startTransition] = useTransition();

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const status = event.target.value as StatusValue;

    startTransition(async () => {
      await updateTaskStatus(taskId, status);
    });
  }

  return (
    <select
      value={value}
      onChange={handleChange}
      disabled={isPending}
      onClick={(event) => event.stopPropagation()}
      onMouseDown={(event) => event.stopPropagation()}
      aria-label="Status ändern"
      className={`w-[110px] justify-self-start rounded-full border px-3 py-1 text-center text-xs font-semibold outline-none transition hover:border-[#8b5cf6] focus:border-[#8b5cf6] disabled:opacity-60 ${
        value === "ERLEDIGT"
          ? "border-green-500 bg-green-500 text-white"
          : value === "IN_ARBEIT"
            ? "border-amber-400 bg-amber-100 text-amber-700"
            : "border-gray-300 bg-gray-200 text-gray-700"
      }`}
    >
      <option value="OFFEN">Offen</option>
      <option value="IN_ARBEIT">In Arbeit</option>
      <option value="ERLEDIGT">Erledigt</option>
    </select>
  );
}
