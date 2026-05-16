"use client";

import { acceptedMediaTypes, maxMediaSizeMb } from "@/lib/constants";
import { seedObjectives } from "@/lib/seed";
import { supabase } from "@/lib/supabase";
import type { Donation, DonationFormValues, HeritageObjective, ObjectiveFormValues, Profile } from "@/lib/types";

export async function getCurrentProfile(): Promise<Profile | null> {
  if (!supabase) {
    return null;
  }

  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) {
    return null;
  }

  const { data, error } = await supabase.from("profiles").select("*").eq("id", auth.user.id).single();
  if (error || !data) {
    return {
      id: auth.user.id,
      email: auth.user.email ?? "",
      full_name: auth.user.user_metadata?.full_name ?? null,
      role: "user",
      created_at: new Date().toISOString()
    };
  }

  return data as Profile;
}

export async function fetchApprovedObjectives(): Promise<HeritageObjective[]> {
  if (!supabase) {
    return seedObjectives;
  }

  const { data, error } = await supabase
    .from("heritage_objectives")
    .select("*, objective_media(*)")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  if (error) {
    return seedObjectives;
  }

  return (data ?? seedObjectives) as HeritageObjective[];
}

export async function fetchMyObjectives(): Promise<HeritageObjective[]> {
  if (!supabase) {
    return [];
  }

  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) {
    return [];
  }

  const { data, error } = await supabase
    .from("heritage_objectives")
    .select("*, objective_media(*)")
    .eq("created_by", auth.user.id)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as HeritageObjective[];
}

export async function fetchAllObjectives(): Promise<HeritageObjective[]> {
  if (!supabase) {
    return seedObjectives;
  }

  const { data, error } = await supabase
    .from("heritage_objectives")
    .select("*, objective_media(*)")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as HeritageObjective[];
}

export async function fetchProfiles(): Promise<Profile[]> {
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Profile[];
}

export async function fetchDonations(): Promise<Donation[]> {
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase.from("donations").select("*").order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Donation[];
}

export async function createSimulatedDonation(values: DonationFormValues): Promise<void> {
  if (!supabase) {
    throw new Error("Supabase nu este configurat. Donatia poate fi testata doar dupa configurarea bazei de date.");
  }

  if (values.amount < 5) {
    throw new Error("Suma minima pentru donatie este 5 RON.");
  }

  const { data: auth } = await supabase.auth.getUser();
  const { error } = await supabase.from("donations").insert({
    donor_name: values.donor_name,
    donor_email: values.donor_email || auth.user?.email || null,
    amount: values.amount,
    currency: "RON",
    purpose: values.purpose,
    message: values.message || null,
    status: "simulated",
    created_by: auth.user?.id ?? null
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function createPendingObjective(values: ObjectiveFormValues, files: File[]): Promise<void> {
  if (!supabase) {
    throw new Error("Supabase nu este configurat. Completeaza .env.local pentru salvare reala.");
  }

  const invalidFile = files.find(
    (file) => !acceptedMediaTypes.includes(file.type) || file.size > maxMediaSizeMb * 1024 * 1024
  );

  if (invalidFile) {
    throw new Error(`Fisier invalid: ${invalidFile.name}`);
  }

  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) {
    throw new Error("Trebuie sa fii autentificat pentru a adauga un obiectiv.");
  }

  const { data: objective, error } = await supabase
    .from("heritage_objectives")
    .insert({
      ...values,
      recommendations: values.recommendations || null,
      status: "pending",
      created_by: auth.user.id
    })
    .select("id")
    .single();

  if (error || !objective) {
    throw new Error(error?.message ?? "Obiectivul nu a putut fi creat.");
  }

  await supabase.from("objective_contributions").insert({
    objective_id: objective.id,
    user_id: auth.user.id,
    action: "submitted",
    note: "Contributie trimisa din aplicatia web"
  });

  for (const file of files) {
    const extension = file.name.split(".").pop() ?? "bin";
    const path = `${auth.user.id}/${objective.id}/${crypto.randomUUID()}.${extension}`;
    const { error: uploadError } = await supabase.storage.from("objective-media").upload(path, file);

    if (uploadError) {
      throw new Error(uploadError.message);
    }

    const { data: publicUrl } = supabase.storage.from("objective-media").getPublicUrl(path);
    const mediaType = file.type.startsWith("video/") ? "video" : "image";

    const { error: mediaError } = await supabase.from("objective_media").insert({
      objective_id: objective.id,
      type: mediaType,
      url: publicUrl.publicUrl,
      caption: file.name,
      created_by: auth.user.id
    });

    if (mediaError) {
      throw new Error(mediaError.message);
    }
  }
}

export async function updateObjectiveStatus(id: string, status: "approved" | "pending" | "rejected"): Promise<void> {
  if (!supabase) {
    throw new Error("Supabase nu este configurat.");
  }

  const { error } = await supabase.from("heritage_objectives").update({ status }).eq("id", id);
  if (error) {
    throw new Error(error.message);
  }
}

export async function updateObjectiveDetails(id: string, values: ObjectiveFormValues): Promise<void> {
  if (!supabase) {
    throw new Error("Supabase nu este configurat.");
  }

  const { error } = await supabase
    .from("heritage_objectives")
    .update({
      ...values,
      recommendations: values.recommendations || null
    })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function deleteObjective(id: string): Promise<void> {
  if (!supabase) {
    throw new Error("Supabase nu este configurat.");
  }

  const { error } = await supabase.from("heritage_objectives").delete().eq("id", id);
  if (error) {
    throw new Error(error.message);
  }
}

export async function updateUserRole(id: string, role: "user" | "admin"): Promise<void> {
  if (!supabase) {
    throw new Error("Supabase nu este configurat.");
  }

  const { error } = await supabase.from("profiles").update({ role }).eq("id", id);
  if (error) {
    throw new Error(error.message);
  }
}
