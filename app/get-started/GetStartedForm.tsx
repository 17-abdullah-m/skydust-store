import Link from "next/link";

export function GetStartedForm() {
  return (
    <div className="mt-10 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" id="name" type="text" autoComplete="name" />
        <Field
          label="Work email"
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
        />
      </div>
      <Field
        label="Company or space name"
        id="companyName"
        type="text"
        autoComplete="organization"
        placeholder="Your company"
      />
      <div>
        <label htmlFor="notes" className="text-xs tracking-[0.18em] text-neutral-500 uppercase">
          Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          disabled
          className="mt-2 w-full border border-neutral-300 px-3 py-3 text-sm outline-none focus:border-black"
          placeholder="Rooms, hotels, cars — whatever we should scent."
        />
      </div>
      <button
        type="button"
        disabled
        className="w-full bg-black px-4 py-3 text-sm font-medium text-white disabled:opacity-50"
      >
        Request an appointment
      </button>
      <p className="text-center text-sm text-neutral-500">
        To request an appointment,{" "}
        <Link href="/contact" className="underline underline-offset-4">
          contact us
        </Link>
      </p>
    </div>
  );
}

function Field({
  label,
  id,
  type,
  autoComplete,
  placeholder,
}: {
  label: string;
  id: string;
  type: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-xs tracking-[0.18em] text-neutral-500 uppercase">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        disabled
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="mt-2 w-full border border-neutral-300 px-3 py-3 text-sm outline-none focus:border-black"
      />
    </div>
  );
}
