// //components/onboarding/BusinessOnboarding.tsx
// "use client";

// import { useState } from "react";
// import {
//   Building2,
//   MapPin,
//   Store,
//   ArrowRight,
//   CheckCircle2,
// } from "lucide-react";

// import GlassCard from "../ui/GlassCard";
// import Input from "../ui/Input";
// import Button from "../ui/Button";

// import type {
//   AccountUser,
//   CreateBusinessPayload,
// } from "@/types/auth";

// type Props = {
//   account: AccountUser;
//   onComplete: (
//     business: CreateBusinessPayload
//   ) => Promise<void> | void;
// };

// export default function BusinessOnboarding({
//   account,
//   onComplete,
// }: Props) {
//   const [form, setForm] = useState<CreateBusinessPayload>({
//     businessName: "",
//     city: "",
//     address: "",
//     description: "",
//   });

//   const [error, setError] = useState("");
//   const [saving, setSaving] = useState(false);

//   const update = (
//     field: keyof CreateBusinessPayload,
//     value: string
//   ) => {
//     setForm((previous: CreateBusinessPayload) => ({
//       ...previous,
//       [field]: value,
//     }));
//   };

//   const handleSubmit = async (
//     e: React.FormEvent<HTMLFormElement>
//   ) => {
//     e.preventDefault();
//     setError("");

//     if (!form.businessName.trim()) {
//       setError("Business name is required.");
//       return;
//     }

//     setSaving(true);

//     try {
//       await onComplete({
//         businessName: form.businessName.trim(),
//         city: form.city.trim(),
//         address: form.address.trim(),
//         description: form.description.trim(),
//       });
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Unable to create your business."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center p-4 sm:p-8">
//       <div className="ambient-background">
//         <div className="ambient-orb orb-one" />
//         <div className="ambient-orb orb-two" />
//       </div>

//       <div className="w-full max-w-2xl">
//         <div className="flex items-center justify-between mb-6">
//           <div>
//             <p className="text-xs font-bold text-primary uppercase tracking-wider">
//               Business Setup
//             </p>

//             <h1 className="text-2xl font-extrabold mt-2">
//               Create your business
//             </h1>

//             <p className="text-xs text-muted mt-1">
//               Welcome, {account.fullName}. Set up your business wallet.
//             </p>
//           </div>

//           <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center">
//             <Building2 size={24} />
//           </div>
//         </div>

//         <GlassCard className="!p-6 sm:!p-8">
//           <div className="flex items-center gap-3 mb-7">
//             <div className="w-11 h-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center">
//               <Store size={21} />
//             </div>

//             <div>
//               <h2 className="font-bold">
//                 Business Information
//               </h2>

//               <p className="text-xs text-muted">
//                 Enter your business details.
//               </p>
//             </div>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-5">
//             <Input
//               label="Business Name"
//               placeholder="Enter your business name"
//               icon={<Building2 size={17} />}
//               value={form.businessName}
//               onChange={(e) =>
//                 update("businessName", e.target.value)
//               }
//               required
//             />

//             <Input
//               label="City / Town"
//               placeholder="e.g. Eldoret"
//               icon={<MapPin size={17} />}
//               value={form.city}
//               onChange={(e) =>
//                 update("city", e.target.value)
//               }
//             />

//             <Input
//               label="Business Address"
//               placeholder="Enter your business address"
//               value={form.address}
//               onChange={(e) =>
//                 update("address", e.target.value)
//               }
//             />

//             <div className="space-y-2">
//               <label className="text-xs font-semibold text-muted">
//                 Business Description
//               </label>

//               <textarea
//                 value={form.description}
//                 onChange={(e) =>
//                   update("description", e.target.value)
//                 }
//                 placeholder="Briefly describe your business..."
//                 rows={4}
//                 className="glass-input w-full resize-none"
//               />
//             </div>

//             {error && (
//               <p
//                 role="alert"
//                 className="text-xs text-rose-500 font-semibold"
//               >
//                 {error}
//               </p>
//             )}

//             <div className="p-4 rounded-xl bg-primary-soft border border-[var(--border)]">
//               <div className="flex gap-2 items-center text-primary">
//                 <CheckCircle2 size={17} />

//                 <p className="text-xs font-bold">
//                   Automatic wallet setup
//                 </p>
//               </div>

//               <p className="text-[11px] text-muted mt-2 leading-relaxed">
//                 Your account number and business wallet will be
//                 generated automatically when your business is created.
//               </p>
//             </div>

//             <Button
//               type="submit"
//               className="w-full"
//               disabled={saving}
//             >
//               {saving ? "Creating Business..." : "Create Business Wallet"}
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

import type { AccountUser } from "@/types/auth";
import type { CreateBusinessRequest } from "@/types/businesses";

type Props = {
  account: AccountUser;
  onComplete: (
    business: CreateBusinessRequest
  ) => Promise<void>;
};

export default function BusinessOnboarding({
  account,
  onComplete,
}: Props) {
  const [form, setForm] = useState<CreateBusinessRequest>({
    businessName: "",
    city: "",
    address: "",
    description: "",
  });

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const update = (
    field: keyof CreateBusinessRequest,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setError("");

    if (!form.businessName?.trim()) {
      setError("Business name is required.");
      return;
    }

    setSaving(true);

    try {
      await onComplete({
        businessName: form.businessName.trim(),
        city: form.city?.trim() || "",
        address: form.address?.trim() || "",
        description: form.description?.trim() || "",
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
              value={form.city || ""}
              onChange={(e) =>
                update("city", e.target.value)
              }
            />

            <Input
              label="Business Address"
              placeholder="Enter your business address"
              value={form.address || ""}
              onChange={(e) =>
                update("address", e.target.value)
              }
            />

            <div className="space-y-2">
              <label className="text-xs font-semibold text-muted">
                Business Description
              </label>

              <textarea
                value={form.description || ""}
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
