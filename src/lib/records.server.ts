"use server";

import { supabaseAdmin } from "@/lib/supabase";
import { generatePublicToken } from "@/lib/utils";
import {
  generateAndStoreQRCode,
  generateQRCodeDataUrl,
  getPublicRecordUrl,
} from "@/lib/qr-generator";
import { generateAndStorePDF } from "@/lib/pdf-generator";
import { FormFieldDefinition, FormSubmissionData, Record } from "@/types";
import { v4 as uuidv4 } from "uuid";
import { addHours } from "date-fns";
import {
  formatTimestamp,
  calculateValidityExpiration,
} from "@/lib/timestamp-utils";

interface CreateRecordInput {
  userId: string;
  formData: FormSubmissionData;
  fields: FormFieldDefinition[];
  validityHours?: number;
}

function generateNumericEformCNo(): string {
  // Start with "31" (Uttar Pradesh state code), followed by timestamp and random number
  const timestampPart = Date.now().toString();
  const randomPart = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, "0");
  return `31${timestampPart}${randomPart}`;
}

/**
 * Server action to create a new record with QR and PDF
 * Called after form validation on the server
 *
 * Handles:
 * - Timestamp generation (server-side only)
 * - Record creation with auto-generated fields
 * - QR code generation and storage
 * - PDF generation and storage
 */
export async function createRecord({
  userId,
  formData,
  fields,
  validityHours = 24,
}: CreateRecordInput) {
  try {
    const recordId = uuidv4();
    const publicToken = generatePublicToken();
    const eformCNo = generateNumericEformCNo();

    // Generate timestamps using official format (DD-MM-YYYY HH:MM:SS AM/PM)
    const generatedOn = new Date();
    const generatedOnFormatted = formatTimestamp(generatedOn);
    const validUpto = addHours(generatedOn, validityHours);
    const validUptoFormatted =
      calculateValidityExpiration(generatedOnFormatted);

    // Use user-provided values if available, otherwise use auto-generated
    const userProvidedGeneratedOn =
      formData.eform_c_generated_on || formData.generated_on;
    const userProvidedValidUpto =
      formData.eform_c_valid_upto || formData.valid_upto;

    // Include generated fields in form data using the correct field names
    const completeFormData: FormSubmissionData = {
      ...formData,
      eform_c_no: eformCNo,
      eform_c_generated_on: userProvidedGeneratedOn || generatedOnFormatted,
      eform_c_valid_upto: userProvidedValidUpto || validUptoFormatted,
    };

    // 1. Create record in database
    const { data: record, error: recordError } = await supabaseAdmin
      .from("records")
      .insert({
        id: recordId,
        user_id: userId,
        form_data: completeFormData as any,
        generated_on: generatedOn.toISOString(),
        valid_upto: validUpto.toISOString(),
        public_token: publicToken,
        status: "active",
      } as any)
      .select()
      .single();

    if (recordError) {
      throw new Error(`Failed to create record: ${recordError.message}`);
    }

    // 2. Generate and store QR code
    let qrCodeUrl = null;
    let qrCodeDataUrl = null;
    try {
      console.log("[QR] Starting QR code generation for record:", recordId);
      const publicUrl = getPublicRecordUrl(publicToken);
      console.log("[QR] Public URL:", publicUrl);
      qrCodeDataUrl = await generateQRCodeDataUrl(publicUrl);
      console.log("[QR] QR data URL generated, length:", qrCodeDataUrl?.length);

      qrCodeUrl = await generateAndStoreQRCode(recordId, userId, publicToken);
      console.log("[QR] QR code stored successfully:", qrCodeUrl);
    } catch (qrError) {
      console.error("[QR] ❌ QR generation failed:", qrError);
      console.error(
        "[QR] Error details:",
        qrError instanceof Error ? qrError.message : qrError,
      );
    }

    // 3. Generate and store PDF
    let pdfUrl = null;
    try {
      const stringFormData: { [key: string]: string } = {};
      for (const [key, value] of Object.entries(completeFormData)) {
        stringFormData[key] =
          value === null || value === undefined ? "" : String(value);
      }

      console.log("[PDF] Starting PDF generation for record:", recordId);
      console.log("[PDF] Has QR data URL:", !!qrCodeDataUrl);
      pdfUrl = await generateAndStorePDF(
        recordId,
        userId,
        stringFormData,
        generatedOn,
        validUpto,
        {
          qrCodeDataUrl: qrCodeDataUrl || undefined,
        },
      );
      console.log("[PDF] ✓ PDF generated successfully:", pdfUrl);
    } catch (pdfError) {
      console.error("[PDF] ❌ PDF generation failed:", pdfError);
      console.error(
        "[PDF] Error stack:",
        pdfError instanceof Error ? pdfError.stack : pdfError,
      );
    }

    // 4. Update record with QR and PDF URLs
    const { error: updateError } = await (supabaseAdmin as any)
      .from("records")
      .update({
        qr_code_url: qrCodeUrl,
        pdf_url: pdfUrl,
      })
      .eq("id", recordId);

    if (updateError) {
      throw new Error(
        `Failed to update record with URLs: ${updateError.message}`,
      );
    }

    // 5. Log audit event
    await (supabaseAdmin as any).from("audit_logs").insert({
      user_id: userId,
      action: "create_record",
      entity_type: "record",
      entity_id: recordId,
      new_values: { id: recordId, public_token: publicToken },
    });

    return {
      success: true,
      record: {
        ...(record as any),
        qr_code_url: qrCodeUrl,
        qr_code_data_url: qrCodeDataUrl,
        pdf_url: pdfUrl,
        eform_c_no: eformCNo,
        generated_on: generatedOnFormatted,
        valid_upto: userProvidedValidUpto || validUptoFormatted,
        eform_c_generated_on: generatedOnFormatted,
        eform_c_valid_upto: userProvidedValidUpto || validUptoFormatted,
      },
      publicToken,
    };
  } catch (error) {
    console.error("Create record error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create record",
    };
  }
}

/**
 * Get single record for authenticated user
 */
export async function getRecord(userId: string, recordId: string) {
  try {
    const { data: record, error } = await (supabaseAdmin as any)
      .from("records")
      .select(
        "id, user_id, form_data, generated_on, valid_upto, public_token, status, qr_code_url, pdf_url, total_scans, created_at",
      )
      .eq("id", recordId)
      .eq("user_id", userId)
      .single();

    if (error || !record) {
      throw new Error(`Record not found: ${error?.message || "Unknown error"}`);
    }

    return { success: true, record: record as any };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch record",
    };
  }
}

/**
 * Get record by ID (requires record ID, not public token)
 * Used for dashboard views where user already has access
 */
export async function getRecordById(recordId: string) {
  try {
    const { data: record, error } = await (supabaseAdmin as any)
      .from("records")
      .select("*")
      .eq("id", recordId)
      .single();

    if (error || !record) {
      throw new Error(`Record not found: ${error?.message || "Unknown error"}`);
    }

    return { success: true, record: record as any };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Record not found",
    };
  }
}

/**
 * Get public record (no auth required, public_token validation)
 */
export async function getPublicRecord(publicToken: string) {
  try {
    const { data: record, error } = await (supabaseAdmin as any)
      .from("records")
      .select(
        "id, form_data, generated_on, valid_upto, status, total_scans, qr_code_url, pdf_url",
      )
      .eq("public_token", publicToken)
      .single();

    if (error || !record) {
      throw new Error(`Record not found: ${error?.message || "Unknown error"}`);
    }

    return { success: true, record: record as any };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Record not found",
    };
  }
}

/**
 * List records for authenticated user with filters
 */
export async function listRecords(
  userId: string,
  filters: {
    status?: "active" | "expired" | "archived";
    limit?: number;
    offset?: number;
  } = {},
) {
  try {
    const { status, limit = 50, offset = 0 } = filters;

    let query = supabaseAdmin
      .from("records")
      .select("*", { count: "exact" })
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (status) {
      query = query.eq("status", status);
    }

    query = query.range(offset, offset + limit - 1);

    const { data, error, count } = await query;

    if (error) {
      throw new Error(`Failed to list records: ${error.message}`);
    }

    return {
      success: true,
      records: data,
      total: count || 0,
      limit,
      offset,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to list records",
    };
  }
}

/**
 * Delete record (only owner can delete)
 */
export async function deleteRecord(userId: string, recordId: string) {
  try {
    // Verify ownership
    const { data: record, error: recordError } = await (supabaseAdmin as any)
      .from("records")
      .select("user_id")
      .eq("id", recordId)
      .single();

    if (recordError || !record) {
      throw new Error("Record not found");
    }

    if ((record as any).user_id !== userId) {
      throw new Error("Unauthorized");
    }

    // TODO: Delete associated files from storage
    // - Delete QR code from storage
    // - Delete PDF from storage

    const { error } = await (supabaseAdmin as any)
      .from("records")
      .delete()
      .eq("id", recordId);

    if (error) {
      throw new Error(`Failed to delete record: ${error.message}`);
    }

    // Log audit event
    await (supabaseAdmin as any).from("audit_logs").insert({
      user_id: userId,
      action: "delete_record",
      entity_type: "record",
      entity_id: recordId,
    });

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to delete record",
    };
  }
}
