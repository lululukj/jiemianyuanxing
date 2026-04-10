import { CheckoutClient } from "./CheckoutClient";

export default function CheckoutPage() {
  return (
    <div>
      <h1 className="text-xl font-bold text-zinc-900 md:text-2xl">订单结算</h1>
      <p className="mt-1 text-sm text-zinc-500">权益叠加 · 资产选择 · 实时试算</p>
      <div className="mt-6">
        <CheckoutClient />
      </div>
    </div>
  );
}
