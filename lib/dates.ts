export const iso = (date: Date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

export const addDays = (value: string, days: number) => {
  const date = new Date(`${value}T12:00:00`);
  date.setDate(date.getDate() + days);
  return iso(date);
};

export const pretty = (value: string) =>
  value
    ? new Date(`${value}T12:00:00`).toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
      })
    : "";

export const daysBetween = (start: string, end: string) => {
  if (!start || !end) return 1;
  return Math.max(1, Math.round((Date.parse(end) - Date.parse(start)) / 86400000));
};
