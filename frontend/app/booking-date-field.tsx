"use client";

import * as Popover from "@radix-ui/react-popover";
import { useId, useState } from "react";
import { DayPicker } from "react-day-picker";

type BookingDateFieldProps = {
  id?: string;
  label: string;
  name: string;
  value: string;
  min?: string;
  onValueChange: (value: string) => void;
};

function dateInputValue(date: Date) {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return [year, month, day].join("-");
}

export function BookingDateField({ id, label, name, value, min, onValueChange }: BookingDateFieldProps) {
  const fallbackId = useId();
  const inputId = id ?? fallbackId;
  const [open, setOpen] = useState(false);
  const selected = value.length === 10 ? new Date(value + "T00:00:00") : undefined;
  const minimum = min ? new Date(min + "T00:00:00") : undefined;

  return (
    <div className="hotel-booking-date">
      <label htmlFor={inputId}>{label}</label>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Anchor asChild>
          <div className="hotel-date-control">
            <input
              id={inputId}
              type="date"
              name={name}
              value={value}
              min={min}
              required
              onChange={(event) => onValueChange(event.currentTarget.value)}
            />
            <Popover.Trigger type="button" className="hotel-date-trigger" aria-label={label + " calendar"}>
              <span className="hotel-date-icon" aria-hidden="true" />
            </Popover.Trigger>
          </div>
        </Popover.Anchor>
        <Popover.Portal>
          <Popover.Content
            className="hotel-calendar"
            aria-label={"Choose " + label.toLowerCase() + " date"}
            align="start"
            sideOffset={8}
            collisionPadding={12}
            onOpenAutoFocus={(event) => event.preventDefault()}
          >
            <DayPicker
              mode="single"
              required
              autoFocus
              weekStartsOn={1}
              selected={selected}
              defaultMonth={min && (!value || value < min) ? minimum : selected}
              startMonth={minimum}
              disabled={minimum ? { before: minimum } : undefined}
              onSelect={(date) => {
                onValueChange(dateInputValue(date));
                setOpen(false);
              }}
            />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}
