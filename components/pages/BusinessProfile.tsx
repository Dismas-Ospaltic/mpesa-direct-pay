
// "use client";

// import { useState } from "react";
// import {
//   Building2,
//   ShieldCheck,
//   Copy,
//   Eye,
//   EyeOff,
//   Save,
// } from "lucide-react";

// import GlassCard from "../ui/GlassCard";
// import Input from "../ui/Input";
// import Button from "../ui/Button";
// import SectionHeader from "../ui/SectionHeader";
// // import { mockBusiness } from "@/data/mockData";




// // export default function BusinessProfile() {

// import {
//   BusinessProfile as Business,
//   DemoAccount,
// } from "@/types/auth";

// type Props = {
//   business: Business;
//   account: DemoAccount;
//   onSave: (business: Business) => void;
// };

// export default function BusinessProfile({
//   business,
//   account,
//   onSave,
// }: Props) {
// //   const [business, setBusiness] = useState(mockBusiness);
//   const [showKey, setShowKey] = useState(false);
//   const [saved, setSaved] = useState(false);

//   const [form, setForm] = useState({
//   businessName: business.businessName,
//   paybillNumber: business.paybillNumber,
//   accountPrefix: business.accountPrefix,
//   category: business.category,
//   settlementPhone: business.settlementPhone,
// });


//   const updateField = (
//     field: keyof typeof business,
//     value: string
//   ) => {
//     setBusiness((previous) => ({
//       ...previous,
//       [field]: value,
//     }));

//     setSaved(false);
//   };


//   const saveProfile = (e: React.FormEvent) => {
//   e.preventDefault();

//   onSave({
//     ...business,
//     ...form,
//   });

//   setSaved(true);
// };

// //   const saveProfile = (e: React.FormEvent) => {
// //     e.preventDefault();

// //     // Demo-only save. Backend persistence will be added later.
// //     setSaved(true);
// //   };

//   const demoKey = "demo_public_key_1234567890";

//   return (
//     <div className="page-animation max-w-4xl">
//       <SectionHeader
//         title="Business Profile"
//         description="Manage your business information and payment configuration."
//       />

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

//         <div className="lg:col-span-2 space-y-5">

//           <GlassCard>
//             <div className="flex items-center gap-3 mb-6">
//               <div className="w-11 h-11 bg-primary-soft text-primary rounded-xl flex items-center justify-center">
//                 <Building2 size={21} />
//               </div>

//               <div>
//                 <h3 className="font-bold text-sm">Business Information</h3>
//                 <p className="text-xs text-muted">Your business details</p>
//               </div>
//             </div>

//             <form onSubmit={saveProfile} className="space-y-5">

//               <Input
//                 label="Business Name"
//                 value={business.name}
//                 onChange={(e) => updateField("name", e.target.value)}
//               />

//               <Input
//                 label="Owner Name"
//                 value={business.owner}
//                 onChange={(e) => updateField("owner", e.target.value)}
//               />

//               <Input
//                 label="Email Address"
//                 type="email"
//                 value={business.email}
//                 onChange={(e) => updateField("email", e.target.value)}
//               />

//               <Input
//                 label="Phone Number"
//                 value={business.phone}
//                 onChange={(e) => updateField("phone", e.target.value)}
//               />

//               <div className="grid grid-cols-2 gap-3">
//                 <Input
//                   label="Paybill Number"
//                   value={business.paybill}
//                   onChange={(e) => updateField("paybill", e.target.value)}
//                 />

//                 <Input
//                   label="Account Prefix"
//                   value={business.accountPrefix}
//                   onChange={(e) => updateField("accountPrefix", e.target.value)}
//                 />
//               </div>

//               <Input
//                 label="Settlement Phone"
//                 value={business.settlementPhone}
//                 onChange={(e) => updateField("settlementPhone", e.target.value)}
//               />

//               <Button type="submit">
//                 <Save size={16} />
//                 Save Changes
//               </Button>

//               {saved && (
//                 <p className="text-xs text-emerald-500 font-semibold">
//                   Demo profile updated successfully.
//                 </p>
//               )}
//             </form>
//           </GlassCard>

//           <GlassCard>
//             <div className="flex items-center gap-3 mb-5">
//               <ShieldCheck size={22} className="text-primary" />

//               <div>
//                 <h3 className="font-bold text-sm">Daraja API Credentials</h3>
//                 <p className="text-xs text-muted">Demo credential display</p>
//               </div>

//               <span className="ml-auto text-[9px] rounded-full px-2 py-1 bg-amber-500/10 text-amber-500 font-bold">
//                 MOCK
//               </span>
//             </div>

//             <p className="text-xs text-muted mb-2">Consumer Key</p>

//             <div className="flex items-center gap-2">
//               <div className="flex-1 min-w-0 rounded-xl bg-primary-soft border border-[var(--border)] p-3 font-mono text-xs truncate">
//                 {showKey ? demoKey : "••••••••••••••••••••••"}
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setShowKey(!showKey)}
//                 className="w-10 h-10 glass rounded-xl flex items-center justify-center"
//               >
//                 {showKey ? <EyeOff size={17} /> : <Eye size={17} />}
//               </button>

//               <button
//                 type="button"
//                 onClick={() => navigator.clipboard.writeText(demoKey)}
//                 className="w-10 h-10 glass rounded-xl flex items-center justify-center"
//               >
//                 <Copy size={17} />
//               </button>
//             </div>

//             <p className="text-[10px] text-muted mt-4">
//               These are placeholder credentials, not actual Safaricom API credentials.
//             </p>
//           </GlassCard>
//         </div>

//         <div className="space-y-5">
//           <GlassCard>
//             <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center mb-4">
//               <Building2 size={23} />
//             </div>

//             <h3 className="font-bold">{business.name}</h3>

//             <p className="text-xs text-muted mt-1">
//               {business.category}
//             </p>

//             <div className="border-t border-[var(--border)] mt-5 pt-4 space-y-3">
//               <div className="flex justify-between text-xs">
//                 <span className="text-muted">Paybill</span>
//                 <strong>{business.paybill}</strong>
//               </div>

//               <div className="flex justify-between text-xs">
//                 <span className="text-muted">Account prefix</span>
//                 <strong>{business.accountPrefix}</strong>
//               </div>

//               <div className="flex justify-between text-xs">
//                 <span className="text-muted">Environment</span>
//                 <strong className="text-amber-500">Demo</strong>
//               </div>
//             </div>
//           </GlassCard>
//         </div>

//       </div>
//     </div>
//   );
// }


"use client";

import { useState } from "react";
import {
  Building2,
  ShieldCheck,
  Copy,
  Eye,
  EyeOff,
  Save,
} from "lucide-react";

import GlassCard from "../ui/GlassCard";
import Input from "../ui/Input";
import Button from "../ui/Button";
import SectionHeader from "../ui/SectionHeader";

import type {
  BusinessProfile as Business,
  DemoAccount,
} from "@/types/auth";

type Props = {
  business: Business;
  account: DemoAccount;
  onSave: (business: Business) => void;
};

export default function BusinessProfile({
  business,
  account,
  onSave,
}: Props) {
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  // Keep editable business fields in local form state.
  const [form, setForm] = useState({
    businessName: business.businessName,
    paybillNumber: business.paybillNumber,
    accountPrefix: business.accountPrefix,
    category: business.category,
    settlementPhone: business.settlementPhone,
  });

  // Update a specific form field.
  const updateField = (
    field: keyof typeof form,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSaved(false);
  };

  // Send updated information to AppShell.
  const saveProfile = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    onSave({
      ...business,
      ...form,
    });

    setSaved(true);
  };

  const demoKey = "demo_public_key_1234567890";

  const copyDemoKey = async () => {
    try {
      await navigator.clipboard.writeText(demoKey);
    } catch {
      console.error("Unable to copy demo key.");
    }
  };

  return (
    <div className="page-animation max-w-4xl">
      <SectionHeader
        title="Business Profile"
        description="Manage your business information and payment configuration."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Business information form */}
        <div className="lg:col-span-2 space-y-5">

          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 bg-primary-soft text-primary rounded-xl flex items-center justify-center">
                <Building2 size={21} />
              </div>

              <div>
                <h3 className="font-bold text-sm">
                  Business Information
                </h3>
                <p className="text-xs text-muted">
                  Your business details
                </p>
              </div>
            </div>

            <form onSubmit={saveProfile} className="space-y-5">

              <Input
                label="Business Name"
                value={form.businessName}
                onChange={(e) =>
                  updateField("businessName", e.target.value)
                }
              />

              <Input
                label="Owner Name"
                value={account.fullName}
                disabled
              />

              <Input
                label="Email Address"
                type="email"
                value={account.email}
                disabled
              />

              <Input
                label="Phone Number"
                value={account.phone}
                disabled
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Paybill Number"
                  value={form.paybillNumber}
                  onChange={(e) =>
                    updateField("paybillNumber", e.target.value)
                  }
                />

                <Input
                  label="Account Prefix"
                  value={form.accountPrefix}
                  onChange={(e) =>
                    updateField("accountPrefix", e.target.value)
                  }
                />
              </div>

              <Input
                label="Business Category"
                value={form.category}
                onChange={(e) =>
                  updateField("category", e.target.value)
                }
              />

              <Input
                label="Settlement Phone"
                value={form.settlementPhone}
                onChange={(e) =>
                  updateField("settlementPhone", e.target.value)
                }
              />

              <Button type="submit">
                <Save size={16} />
                Save Changes
              </Button>

              {saved && (
                <p className="text-xs text-emerald-500 font-semibold">
                  Business profile updated successfully.
                </p>
              )}
            </form>
          </GlassCard>

          {/* Demo Daraja credentials */}
          <GlassCard>
            <div className="flex items-center gap-3 mb-5">
              <ShieldCheck size={22} className="text-primary" />

              <div>
                <h3 className="font-bold text-sm">
                  Daraja API Credentials
                </h3>
                <p className="text-xs text-muted">
                  Demo credential display
                </p>
              </div>

              <span className="ml-auto text-[9px] rounded-full px-2 py-1 bg-amber-500/10 text-amber-500 font-bold">
                MOCK
              </span>
            </div>

            <p className="text-xs text-muted mb-2">
              Consumer Key
            </p>

            <div className="flex items-center gap-2">
              <div className="flex-1 min-w-0 rounded-xl bg-primary-soft border border-[var(--border)] p-3 font-mono text-xs truncate">
                {showKey
                  ? demoKey
                  : "••••••••••••••••••••••"}
              </div>

              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="w-10 h-10 glass rounded-xl flex items-center justify-center"
                aria-label={showKey ? "Hide key" : "Show key"}
              >
                {showKey ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>

              <button
                type="button"
                onClick={copyDemoKey}
                className="w-10 h-10 glass rounded-xl flex items-center justify-center"
                aria-label="Copy demo key"
              >
                <Copy size={17} />
              </button>
            </div>

            <p className="text-[10px] text-muted mt-4">
              These are placeholder credentials, not actual Safaricom API credentials.
            </p>
          </GlassCard>
        </div>

        {/* Business summary */}
        <div className="space-y-5">
          <GlassCard>
            <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center mb-4">
              <Building2 size={23} />
            </div>

            <h3 className="font-bold">
              {form.businessName}
            </h3>

            <p className="text-xs text-muted mt-1">
              {form.category}
            </p>

            <div className="border-t border-[var(--border)] mt-5 pt-4 space-y-3">

              <div className="flex justify-between text-xs">
                <span className="text-muted">Paybill</span>
                <strong>{form.paybillNumber}</strong>
              </div>

              <div className="flex justify-between text-xs">
                <span className="text-muted">Account prefix</span>
                <strong>{form.accountPrefix}</strong>
              </div>

              <div className="flex justify-between text-xs">
                <span className="text-muted">Environment</span>
                <strong className="text-amber-500">
                  Demo
                </strong>
              </div>
            </div>
          </GlassCard>
        </div>

      </div>
    </div>
  );
}
