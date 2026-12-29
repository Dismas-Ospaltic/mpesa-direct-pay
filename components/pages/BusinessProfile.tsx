// //components/pages/BusinessProfile.tsx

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

// import type {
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
//   const [showKey, setShowKey] = useState(false);
//   const [saved, setSaved] = useState(false);

//   // Keep editable business fields in local form state.
//   const [form, setForm] = useState({
//     businessName: business.businessName,
//     paybillNumber: business.paybillNumber,
//     accountPrefix: business.accountPrefix,
//     category: business.category,
//     settlementPhone: business.settlementPhone,
//   });

//   // Update a specific form field.
//   const updateField = (
//     field: keyof typeof form,
//     value: string
//   ) => {
//     setForm((previous) => ({
//       ...previous,
//       [field]: value,
//     }));

//     setSaved(false);
//   };

//   // Send updated information to AppShell.
//   const saveProfile = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     onSave({
//       ...business,
//       ...form,
//     });

//     setSaved(true);
//   };

//   const demoKey = "demo_public_key_1234567890";

//   const copyDemoKey = async () => {
//     try {
//       await navigator.clipboard.writeText(demoKey);
//     } catch {
//       console.error("Unable to copy demo key.");
//     }
//   };

//   return (
//     <div className="page-animation max-w-4xl">
//       <SectionHeader
//         title="Business Profile"
//         description="Manage your business information and payment configuration."
//       />

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

//         {/* Business information form */}
//         <div className="lg:col-span-2 space-y-5">

//           <GlassCard>
//             <div className="flex items-center gap-3 mb-6">
//               <div className="w-11 h-11 bg-primary-soft text-primary rounded-xl flex items-center justify-center">
//                 <Building2 size={21} />
//               </div>

//               <div>
//                 <h3 className="font-bold text-sm">
//                   Business Information
//                 </h3>
//                 <p className="text-xs text-muted">
//                   Your business details
//                 </p>
//               </div>
//             </div>

//             <form onSubmit={saveProfile} className="space-y-5">

//               <Input
//                 label="Business Name"
//                 value={form.businessName}
//                 onChange={(e) =>
//                   updateField("businessName", e.target.value)
//                 }
//               />

//               <Input
//                 label="Owner Name"
//                 value={account.fullName}
//                 disabled
//               />

//               <Input
//                 label="Email Address"
//                 type="email"
//                 value={account.email}
//                 disabled
//               />

//               <Input
//                 label="Phone Number"
//                 value={account.phone}
//                 disabled
//               />

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                 <Input
//                   label="Paybill Number"
//                   value={form.paybillNumber}
//                   onChange={(e) =>
//                     updateField("paybillNumber", e.target.value)
//                   }
//                 />

//                 <Input
//                   label="Account Prefix"
//                   value={form.accountPrefix}
//                   onChange={(e) =>
//                     updateField("accountPrefix", e.target.value)
//                   }
//                 />
//               </div>

//               <Input
//                 label="Business Category"
//                 value={form.category}
//                 onChange={(e) =>
//                   updateField("category", e.target.value)
//                 }
//               />

//               <Input
//                 label="Settlement Phone"
//                 value={form.settlementPhone}
//                 onChange={(e) =>
//                   updateField("settlementPhone", e.target.value)
//                 }
//               />

//               <Button type="submit">
//                 <Save size={16} />
//                 Save Changes
//               </Button>

//               {saved && (
//                 <p className="text-xs text-emerald-500 font-semibold">
//                   Business profile updated successfully.
//                 </p>
//               )}
//             </form>
//           </GlassCard>

//           {/* Demo Daraja credentials */}
//           <GlassCard>
//             <div className="flex items-center gap-3 mb-5">
//               <ShieldCheck size={22} className="text-primary" />

//               <div>
//                 <h3 className="font-bold text-sm">
//                   Daraja API Credentials
//                 </h3>
//                 <p className="text-xs text-muted">
//                   Demo credential display
//                 </p>
//               </div>

//               <span className="ml-auto text-[9px] rounded-full px-2 py-1 bg-amber-500/10 text-amber-500 font-bold">
//                 MOCK
//               </span>
//             </div>

//             <p className="text-xs text-muted mb-2">
//               Consumer Key
//             </p>

//             <div className="flex items-center gap-2">
//               <div className="flex-1 min-w-0 rounded-xl bg-primary-soft border border-[var(--border)] p-3 font-mono text-xs truncate">
//                 {showKey
//                   ? demoKey
//                   : "••••••••••••••••••••••"}
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setShowKey(!showKey)}
//                 className="w-10 h-10 glass rounded-xl flex items-center justify-center"
//                 aria-label={showKey ? "Hide key" : "Show key"}
//               >
//                 {showKey ? (
//                   <EyeOff size={17} />
//                 ) : (
//                   <Eye size={17} />
//                 )}
//               </button>

//               <button
//                 type="button"
//                 onClick={copyDemoKey}
//                 className="w-10 h-10 glass rounded-xl flex items-center justify-center"
//                 aria-label="Copy demo key"
//               >
//                 <Copy size={17} />
//               </button>
//             </div>

//             <p className="text-[10px] text-muted mt-4">
//               These are placeholder credentials, not actual Safaricom API credentials.
//             </p>
//           </GlassCard>
//         </div>

//         {/* Business summary */}
//         <div className="space-y-5">
//           <GlassCard>
//             <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center mb-4">
//               <Building2 size={23} />
//             </div>

//             <h3 className="font-bold">
//               {form.businessName}
//             </h3>

//             <p className="text-xs text-muted mt-1">
//               {form.category}
//             </p>

//             <div className="border-t border-[var(--border)] mt-5 pt-4 space-y-3">

//               <div className="flex justify-between text-xs">
//                 <span className="text-muted">Paybill</span>
//                 <strong>{form.paybillNumber}</strong>
//               </div>

//               <div className="flex justify-between text-xs">
//                 <span className="text-muted">Account prefix</span>
//                 <strong>{form.accountPrefix}</strong>
//               </div>

//               <div className="flex justify-between text-xs">
//                 <span className="text-muted">Environment</span>
//                 <strong className="text-amber-500">
//                   Demo
//                 </strong>
//               </div>
//             </div>
//           </GlassCard>
//         </div>

//       </div>
//     </div>
//   );
// }

//components/pages/BusinessProfile.tsx
"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  Wallet,
  MapPin,
  Hash,
  Save,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";

import GlassCard from "../ui/GlassCard";
import Input from "../ui/Input";
import Button from "../ui/Button";
import SectionHeader from "../ui/SectionHeader";



import type {
  AccountUser,
  Business,
} from "@/types/auth";

import type {
  UpdateBusinessRequest,
} from "@/types/businesses";

type Props = {
  business: Business;
  businesses: Business[];
  account: AccountUser;
  onSelectBusiness: (business: Business) => void;
  onSave: (
    businessId: string,
    updates: UpdateBusinessRequest
  ) => Promise<void>;
};

export default function BusinessProfile({
  business,
  businesses,
  account,
  onSelectBusiness,
  onSave,
}: Props) {
  const [form, setForm] = useState<UpdateBusinessRequest>({
    businessName: business.businessName,
    city: business.city || "",
    address: business.address || "",
    description: business.description || "",
  });

  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Refresh form whenever another business is selected.
  useEffect(() => {
    setForm({
      businessName: business.businessName,
      city: business.city || "",
      address: business.address || "",
      description: business.description || "",
    });

    setSaved(false);
    setError("");
  }, [business]);

  
//   const updateField = (
//   field: keyof UpdateBusinessRequest,
//   value: string
// ) => {
//   setForm((previous: UpdateBusinessRequest) => ({
//     ...previous,
//     [field]: value,
//   }));

//   setSaved(false);
// };


const updateField = (
  field: keyof UpdateBusinessRequest,
  value: string
) => {
  setForm((prev) => ({
    ...prev,
    [field]: value,
  }));
};

  const handleSave = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setSaving(true);
    setSaved(false);
    setError("");

    try {
      await onSave(business.id, form);
      setSaved(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update business details."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-animation max-w-5xl space-y-6">
      <SectionHeader
        title="Business Profile"
        description="Manage your businesses and their individual wallet information."
      />

      {/* Business selector */}
      <GlassCard>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center">
            <Building2 size={21} />
          </div>

          <div className="min-w-0">
            <h3 className="font-bold text-sm">
              Select Business
            </h3>

            <p className="text-xs text-muted">
              Switch between your registered businesses.
            </p>
          </div>
        </div>

        <div className="relative">
          <select
            value={business.id}
            onChange={(e) => {
              const selected = businesses.find(
                (item) => item.id === e.target.value
              );

              if (selected) {
                onSelectBusiness(selected);
              }
            }}
            className="glass-input w-full appearance-none pr-11"
          >
            {businesses.map((item) => (
              <option
                key={item.id}
                value={item.id}
                className="bg-[var(--background)] text-[var(--foreground)]"
              >
                {item.businessName} — {item.accountNumber}
              </option>
            ))}
          </select>

          <ChevronDown
            size={18}
            className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted"
          />
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Business information */}
        <div className="lg:col-span-2">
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
                  Update your business details.
                </p>
              </div>
            </div>

            {/* <form onSubmit={handleSave} className="space-y-5">
              <Input
                label="Business Name"
                value={form.businessName}
                onChange={(e) =>
                  updateField("businessName", e.target.value)
                }
                required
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

              <Input
                label="City / Town"
                value={form.city}
                onChange={(e) =>
                  updateField("city", e.target.value)
                }
                placeholder="e.g. Eldoret"
              />

              <Input
                label="Business Address"
                value={form.address}
                onChange={(e) =>
                  updateField("address", e.target.value)
                }
                placeholder="Enter business address"
              />

              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted">
                  Business Description
                </label>

                <textarea
                  value={form.description}
                  onChange={(e) =>
                    updateField("description", e.target.value)
                  }
                  placeholder="Describe your business..."
                  rows={4}
                  className="glass-input w-full resize-none"
                />
              </div>

              {error && (
                <p className="text-xs text-rose-500 font-semibold">
                  {error}
                </p>
              )}

              {saved && (
                <p className="text-xs text-emerald-500 font-semibold flex items-center gap-2">
                  <CheckCircle2 size={15} />
                  Business profile updated successfully.
                </p>
              )}

              <Button type="submit" disabled={saving}>
                <Save size={16} />
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </form> */}



<form onSubmit={handleSave} className="space-y-5">
  <Input
    label="Business Name"
    name="businessName"
    value={form.businessName}
    onChange={(e) => updateField("businessName", e.target.value)}
    required
  />

  <Input
    label="Owner Name"
    name="ownerName"
    value={account.fullName}
    disabled
  />

  <Input
    label="Email Address"
    name="email"
    type="email"
    value={account.email}
    disabled
  />

  <Input
    label="Phone Number"
    name="phone"
    value={account.phone}
    disabled
  />

  <Input
    label="City / Town"
    name="city"
    value={form.city}
    onChange={(e) => updateField("city", e.target.value)}
    placeholder="e.g. Eldoret"
  />

  <Input
    label="Business Address"
    name="address"
    value={form.address}
    onChange={(e) => updateField("address", e.target.value)}
    placeholder="Enter business address"
  />

  <div className="space-y-2">
    <label
      htmlFor="business-description"
      className="text-xs font-semibold text-muted"
    >
      Business Description
    </label>

    <textarea
      id="business-description"
      name="description"
      value={form.description}
      onChange={(e) => updateField("description", e.target.value)}
      placeholder="Describe your business..."
      rows={4}
      className="glass-input w-full resize-none"
    />
  </div>

  {error && (
    <p className="text-xs text-rose-500 font-semibold">
      {error}
    </p>
  )}

  {saved && (
    <p className="text-xs text-emerald-500 font-semibold flex items-center gap-2">
      <CheckCircle2 size={15} />
      Business profile updated successfully.
    </p>
  )}

  <Button type="submit" disabled={saving}>
    <Save size={16} />
    {saving ? "Saving..." : "Save Changes"}
  </Button>
</form>

          </GlassCard>
        </div>

        {/* Selected business summary */}
        <div className="space-y-5">
          <GlassCard>
            <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center mb-4">
              <Building2 size={23} />
            </div>

            <h3 className="font-bold">
              {business.businessName}
            </h3>

            <p className="text-xs text-muted mt-1">
              {business.city || "Location not provided"}
            </p>

            <div className="border-t border-[var(--border)] mt-5 pt-4 space-y-4">
              <div className="flex items-center gap-3">
                <Hash size={17} className="text-primary" />

                <div className="min-w-0">
                  <p className="text-[10px] text-muted">
                    Account Number
                  </p>

                  <p className="text-xs font-bold break-all">
                    {business.accountNumber}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Wallet size={17} className="text-primary" />

                <div>
                  <p className="text-[10px] text-muted">
                    Wallet Balance
                  </p>

                  <p className="text-sm font-extrabold">
                    {/* {business.wallet.currency}{" "}
                    {Number(business.wallet.balance).toLocaleString(
                      "en-KE",
                      { minimumFractionDigits: 2 }
                    )} */}
                    {business.wallet
  ? `${business.wallet.currency} ${Number(
      business.wallet.balance
    ).toLocaleString("en-KE", {
      minimumFractionDigits: 2,
    })}`
  : "Wallet unavailable"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={17} className="text-primary" />

                <div>
                  <p className="text-[10px] text-muted">
                    Address
                  </p>

                  <p className="text-xs font-semibold">
                    {business.address || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-[var(--border)]">
                <span className="text-xs text-muted">
                  Status
                </span>

                <span
                  className={`text-[10px] font-bold rounded-full px-3 py-1 ${
                    business.status === "active"
                      ? "bg-emerald-500/10 text-emerald-500"
                      : "bg-rose-500/10 text-rose-500"
                  }`}
                >
                  {business.status.toUpperCase()}
                </span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
