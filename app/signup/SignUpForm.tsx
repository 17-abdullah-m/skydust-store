import Link from "next/link";
import { AuthDivider, GoogleSignInButton } from "../components/GoogleSignInButton";

export function SignUpForm() {
  return (
    <div className="mt-8 space-y-5">
      <GoogleSignInButton label="Sign up with Google" />
      <AuthDivider />
      <div className="space-y-5">
      <div>
        <label htmlFor="name" className="text-sm text-neutral-700">
          Full name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          disabled
          autoComplete="name"
          className="mt-2 w-full border border-neutral-300 px-3 py-3 text-sm outline-none focus:border-black"
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm text-neutral-700">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          disabled
          autoComplete="email"
          className="mt-2 w-full border border-neutral-300 px-3 py-3 text-sm outline-none focus:border-black read-only:bg-neutral-50"
        />
      </div>
      <div>
        <label htmlFor="password" className="text-sm text-neutral-700">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          disabled
          minLength={8}
          autoComplete="new-password"
          className="mt-2 w-full border border-neutral-300 px-3 py-3 text-sm outline-none focus:border-black"
        />
        <p className="mt-1 text-xs text-neutral-400">At least 8 characters.</p>
      </div>
        <div>
          <label htmlFor="companyName" className="text-sm text-neutral-700">
            Company name
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            disabled
            autoComplete="organization"
            className="mt-2 w-full border border-neutral-300 px-3 py-3 text-sm outline-none focus:border-black"
          />
        </div>
      <button
        type="button"
        disabled
        className="w-full bg-black py-3 text-sm font-medium text-white disabled:opacity-50"
      >
        Create company account
      </button>
      <p className="text-center text-sm text-neutral-500">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-black underline underline-offset-4">
          Log in
        </Link>
      </p>
      </div>
    </div>
  );
}
