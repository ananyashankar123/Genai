/**
 * Lab reference: strength test target — interactive control with onClick,
 * Tailwind-only styling, and an explicit accessible name per .cursorrules.
 */
export function StrengthTestButton() {
  return (
    <button
      type="button"
      className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-indigo-500 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500"
      aria-label="Run strength test action"
      onClick={() => {
        // Lab demo only
        console.info("Strength test button clicked");
      }}
    >
      Run test
    </button>
  );
}
