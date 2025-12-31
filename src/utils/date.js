// Beginner-friendly date utilities with simple plain JS

const monthNamesShort = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export function formatDate(dateString) {
  if (!dateString) return "";
  const d = new Date(dateString);
  // Example: "Tue Jan 21 14:30"
  const day = d.toDateString(); // e.g. "Tue Jan 21 2025"
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${day} ${hh}:${mm}`;
}

export function getTimeOnly(dateString) {
  if (!dateString) return "";
  const d = new Date(dateString);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function getDateLabel(dateString) {
  if (!dateString) return "";
  const d = new Date(dateString);
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  // Strip time for comparison
  const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

  if (sameDay(d, today)) return 'Today';
  if (sameDay(d, tomorrow)) return 'Tomorrow';

  // Return short month + day like 'Jan 21'
  return `${monthNamesShort[d.getMonth()]} ${d.getDate()}`;
}