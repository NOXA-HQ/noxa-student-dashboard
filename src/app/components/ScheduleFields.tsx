// The shared schedule form fields (title, day, times, room, colour).
// Rendered inside client components, so it ships to the browser too.

import { COLORS, COLOR_KEYS, DAYS, DEFAULT_COLOR } from "@/lib/constants";
import type { ColorKey } from "@/lib/types";

export const fieldClasses =
  "w-full rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30";

const labelClasses = "mb-1 block text-xs font-medium text-slate-400";

export type ScheduleDefaults = {
  title?: string;
  day?: number;
  start?: string;
  end?: string;
  room?: string;
  color?: ColorKey;
};

// `idPrefix` keeps input ids unique when two forms exist at once
// (the "add" sidebar and the "edit" dialog).
export default function ScheduleFields({
  defaults,
  idPrefix,
}: {
  defaults: ScheduleDefaults;
  idPrefix: string;
}) {
  const id = (name: string) => `${idPrefix}-${name}`;

  return (
    <>
      <div>
        <label htmlFor={id("title")} className={labelClasses}>
          Class / activity
        </label>
        <input
          id={id("title")}
          name="title"
          type="text"
          required
          maxLength={80}
          defaultValue={defaults.title ?? ""}
          placeholder="e.g. Linear Algebra"
          className={fieldClasses}
        />
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div>
          <label htmlFor={id("day")} className={labelClasses}>
            Day
          </label>
          <select
            id={id("day")}
            name="day"
            defaultValue={defaults.day ?? 1}
            className={fieldClasses}
          >
            {DAYS.map((day) => (
              <option key={day.value} value={day.value}>
                {day.short}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={id("start")} className={labelClasses}>
            Start
          </label>
          <input
            id={id("start")}
            name="start"
            type="time"
            step={300}
            required
            defaultValue={defaults.start ?? "09:00"}
            className={fieldClasses}
          />
        </div>
        <div>
          <label htmlFor={id("end")} className={labelClasses}>
            End
          </label>
          <input
            id={id("end")}
            name="end"
            type="time"
            step={300}
            required
            defaultValue={defaults.end ?? "10:30"}
            className={fieldClasses}
          />
        </div>
      </div>

      <div>
        <label htmlFor={id("room")} className={labelClasses}>
          Room / place <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <input
          id={id("room")}
          name="room"
          type="text"
          maxLength={40}
          defaultValue={defaults.room ?? ""}
          placeholder="e.g. B204"
          className={fieldClasses}
        />
      </div>

      <fieldset>
        <legend className={labelClasses}>Colour</legend>
        <div className="mt-1 flex gap-2">
          {COLOR_KEYS.map((key) => (
            <label key={key} title={COLORS[key].label} className="cursor-pointer">
              <input
                type="radio"
                name="color"
                value={key}
                defaultChecked={(defaults.color ?? DEFAULT_COLOR) === key}
                className="peer sr-only"
              />
              <span
                className={`block h-6 w-6 rounded-full transition ${COLORS[key].swatch} ring-offset-2 ring-offset-slate-900 peer-checked:ring-2 peer-checked:ring-white/90 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-300`}
              ></span>
            </label>
          ))}
        </div>
      </fieldset>
    </>
  );
}
