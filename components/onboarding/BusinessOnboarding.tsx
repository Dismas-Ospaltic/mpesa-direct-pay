// //onboarding/BusinessOnboarding.tsx
// "use client";

// import { useState } from "react";
// import {
//   Building2,
//   Smartphone,
//   Store,
//   ArrowRight,
//   ArrowLeft,
//   CheckCircle2,
// } from "lucide-react";

// import GlassCard from "../ui/GlassCard";
// import Input from "../ui/Input";
// import Button from "../ui/Button";

// import { DemoAccount, BusinessProfile } from "@/types/auth";

// const categories = [
//   "Retail & E-Commerce",
//   "Food & Hospitality",
//   "SaaS & Digital Services",
//   "Logistics & Delivery",
//   "Health & Wellness",
//   "Education",
//   "Professional Services",
//   "Other",
// ];

// type Props = {
//   account: DemoAccount;
//   onComplete: (business: BusinessProfile) => void;
// };

// export default function BusinessOnboarding({
//   account,
//   onComplete,
// }: Props) {
//   const [form, setForm] = useState({
//     businessName: "",
//     paybillNumber: "",
//     accountPrefix: "",
//     category: "Retail & E-Commerce",
//     settlementPhone: account.phone,
//   });

//   const [error, setError] = useState("");

//   const update = (field: string, value: string) => {
//     setForm((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     setError("");

//     if (!/^\d{5,7}$/.test(form.paybillNumber)) {
//       setError("Enter a valid 5–7 digit demo Paybill number.");
//       return;
//     }

//     if (!form.businessName.trim()) {
//       setError("Business name is required.");
//       return;
//     }

//     if (!form.accountPrefix.trim()) {
//       setError("Account prefix is required.");
//       return;
//     }

//     const business: BusinessProfile = {
//       id: crypto.randomUUID(),
//       accountId: account.id,
//       businessName: form.businessName.trim(),
//       paybillNumber: form.paybillNumber.trim(),
//       accountPrefix: form.accountPrefix.trim(),
//       category: form.category,
//       settlementPhone: form.settlementPhone.trim(),
//       createdAt: new Date().toISOString(),
//     };

//     onComplete(business);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center p-4 sm:p-8">
//       <div className="ambient-background">
//         <div className="ambient-orb orb-one" />
//         <div className="ambient-orb orb-two" />
//       </div>

//       <div className="w-full max-w-2xl">

//         {/* Progress indicator */}
//         <div className="flex items-center justify-between mb-6">
//           <div>
//             <p className="text-xs font-bold text-primary uppercase tracking-wider">
//               Step 2 of 2
//             </p>

//             <h1 className="text-2xl font-extrabold mt-2">
//               Set up your business
//             </h1>

//             <p className="text-xs text-muted mt-1">
//               Welcome, {account.fullName}. Let's configure your wallet.
//             </p>
//           </div>

//           <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center">
//             <Building2 size={24} />
//           </div>
//         </div>

//         <div className="flex gap-2 mb-6">
//           <div className="h-1.5 flex-1 rounded-full bg-primary" />
//           <div className="h-1.5 flex-1 rounded-full bg-primary" />
//         </div>

//         <GlassCard className="!p-6 sm:!p-8">
//           <div className="flex items-center gap-3 mb-7">
//             <div className="w-11 h-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center">
//               <Store size={21} />
//             </div>

//             <div>
//               <h2 className="font-bold">Business Profile</h2>
//               <p className="text-xs text-muted">
//                 Paybill and settlement configuration
//               </p>
//             </div>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-5">

//             <Input
//               label="Business Name"
//               placeholder="Enter registered business name"
//               icon={<Building2 size={17} />}
//               value={form.businessName}
//               onChange={(e) => update("businessName", e.target.value)}
//               required
//             />

//             <div className="grid sm:grid-cols-2 gap-4">
//               <Input
//                 label="Paybill Number"
//                 placeholder="e.g. 4329025"
//                 value={form.paybillNumber}
//                 onChange={(e) => update("paybillNumber", e.target.value)}
//                 inputMode="numeric"
//                 required
//               />

//               <Input
//                 label="Account Prefix"
//                 placeholder="e.g. JENT-"
//                 value={form.accountPrefix}
//                 onChange={(e) => update("accountPrefix", e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <label className="text-xs font-semibold text-muted">
//                 Business Category
//               </label>

//               <select
//                 value={form.category}
//                 onChange={(e) => update("category", e.target.value)}
//                 className="glass-input"
//               >
//                 {categories.map((category) => (
//                   <option
//                     key={category}
//                     value={category}
//                     className="bg-[var(--background)] text-[var(--foreground)]"
//                   >
//                     {category}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <Input
//               label="Default Settlement Phone"
//               placeholder="0712345678"
//               icon={<Smartphone size={17} />}
//               value={form.settlementPhone}
//               onChange={(e) => update("settlementPhone", e.target.value)}
//               type="tel"
//               required
//             />

//             {error && (
//               <p role="alert" className="text-xs text-rose-500 font-semibold">
//                 {error}
//               </p>
//             )}

//             <div className="p-4 rounded-xl bg-primary-soft border border-[var(--border)]">
//               <div className="flex gap-2 items-center text-primary">
//                 <CheckCircle2 size={17} />
//                 <p className="text-xs font-bold">
//                   Almost ready!
//                 </p>
//               </div>

//               <p className="text-[11px] text-muted mt-2 leading-relaxed">
//                 Your business profile will be saved locally for this demo.
//                 You can edit these details later from Business Profile.
//               </p>
//             </div>

//             <Button type="submit" className="w-full">
//               Launch My Business Wallet
//               <ArrowRight size={17} />
//             </Button>
//           </form>
//         </GlassCard>

//         <p className="text-center text-[10px] text-muted mt-5">
//           M-Pesa Direct Pay · Business onboarding
//         </p>
//       </div>
//     </div>
//   );
// }



"use client";

import { useState } from "react";
import {
  Building2,
  MapPin,
  Store,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import GlassCard from "../ui/GlassCard";
import Input from "../ui/Input";
import Button from "../ui/Button";

import type {
  AccountUser,
  CreateBusinessPayload,
} from "@/types/auth";

type Props = {
  account: AccountUser;
  onComplete: (
    business: CreateBusinessPayload
  ) => Promise<void> | void;
};

export default function BusinessOnboarding({
  account,
  onComplete,
}: Props) {
  const [form, setForm] = useState<CreateBusinessPayload>({
    businessName: "",
    city: "",
    address: "",
    description: "",
  });

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const update = (
    field: keyof CreateBusinessPayload,
    value: string
  ) => {
    setForm((previous: CreateBusinessPayload) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setError("");

    if (!form.businessName.trim()) {
      setError("Business name is required.");
      return;
    }

    setSaving(true);

    try {
      await onComplete({
        businessName: form.businessName.trim(),
        city: form.city.trim(),
        address: form.address.trim(),
        description: form.description.trim(),
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to create your business."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8">
      <div className="ambient-background">
        <div className="ambient-orb orb-one" />
        <div className="ambient-orb orb-two" />
      </div>

      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs font-bold text-primary uppercase tracking-wider">
              Business Setup
            </p>

            <h1 className="text-2xl font-extrabold mt-2">
              Create your business
            </h1>

            <p className="text-xs text-muted mt-1">
              Welcome, {account.fullName}. Set up your business wallet.
            </p>
          </div>

          <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center">
            <Building2 size={24} />
          </div>
        </div>

        <GlassCard className="!p-6 sm:!p-8">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-11 h-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center">
              <Store size={21} />
            </div>

            <div>
              <h2 className="font-bold">
                Business Information
              </h2>

              <p className="text-xs text-muted">
                Enter your business details.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Business Name"
              placeholder="Enter your business name"
              icon={<Building2 size={17} />}
              value={form.businessName}
              onChange={(e) =>
                update("businessName", e.target.value)
              }
              required
            />

            <Input
              label="City / Town"
              placeholder="e.g. Eldoret"
              icon={<MapPin size={17} />}
              value={form.city}
              onChange={(e) =>
                update("city", e.target.value)
              }
            />

            <Input
              label="Business Address"
              placeholder="Enter your business address"
              value={form.address}
              onChange={(e) =>
                update("address", e.target.value)
              }
            />

            <div className="space-y-2">
              <label className="text-xs font-semibold text-muted">
                Business Description
              </label>

              <textarea
                value={form.description}
                onChange={(e) =>
                  update("description", e.target.value)
                }
                placeholder="Briefly describe your business..."
                rows={4}
                className="glass-input w-full resize-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="text-xs text-rose-500 font-semibold"
              >
                {error}
              </p>
            )}

            <div className="p-4 rounded-xl bg-primary-soft border border-[var(--border)]">
              <div className="flex gap-2 items-center text-primary">
                <CheckCircle2 size={17} />

                <p className="text-xs font-bold">
                  Automatic wallet setup
                </p>
              </div>

              <p className="text-[11px] text-muted mt-2 leading-relaxed">
                Your account number and business wallet will be
                generated automatically when your business is created.
              </p>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={saving}
            >
              {saving ? "Creating Business..." : "Create Business Wallet"}
              <ArrowRight size={17} />
            </Button>
          </form>
        </GlassCard>

        <p className="text-center text-[10px] text-muted mt-5">
          M-Pesa Direct Pay · Business onboarding
        </p>
      </div>
    </div>
  );
}
