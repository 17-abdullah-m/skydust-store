export function CheckoutButton() {
  return (
    <div className="mt-6">
      <button type="button" disabled className="flex w-full items-center justify-center rounded-full bg-[#111] px-4 py-3 text-sm font-medium text-white disabled:opacity-50">
        Place order
      </button>
      <p className="mt-3 text-center text-xs text-neutral-500">Checkout is unavailable in this storefront preview.</p>
    </div>
  );
}
