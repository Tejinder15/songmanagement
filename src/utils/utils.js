const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const urlRegex = /^(https?:\/\/).+/i;
const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

export { clamp, emailRegex, urlRegex };
