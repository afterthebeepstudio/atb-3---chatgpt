import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { MESSAGES } from "../houyat/lib/i18n.ts";
import {
  inquiryEmailRows,
  inquiryHasRequiredGate,
  inquiryLogContainsContact,
  inquiryLogEntry,
  isIntroCode,
  resolveInquiryWeddingWhen,
  type InquiryRecord,
} from "../houyat/lib/inquiry.ts";

const sample: InquiryRecord = {
  inquiredAt: "2026-12-31T15:00:00.000Z",
  introCode: "HY-7K2M",
  name: "Alex Chan",
  email: "alex.chan@example.com",
  phone: "+1 416 555 0199",
  instagram: "alexchan",
  weddingWhen: "2027-09-18",
  guestCount: 120,
  gtaArea: "Markham",
  vendorIds: ["denise", "joyce-officiant-mc"],
  vendorNames: ["Denise", "Joyce Officiant MC"],
  budgetLow: 18000,
  budgetHigh: 24000,
  attributedVendor: "denise",
  visitorId: "11111111-1111-4111-8111-111111111111",
};

describe("Hou Yat one-click inquiry", () => {
  it("accepts HY-XXXX codes", () => {
    assert.equal(isIntroCode("HY-7K2M"), true);
    assert.equal(isIntroCode("HY-12"), false);
  });

  it("gates inquiry on email, wedding date, and guest count", () => {
    assert.equal(
      inquiryHasRequiredGate({
        email: "alex.chan@example.com",
        weddingWhen: "2027-09-18",
        guestCount: 120,
      }),
      true,
    );
    assert.equal(
      inquiryHasRequiredGate({ email: "", weddingWhen: "2027-09-18", guestCount: 120 }),
      false,
    );
    assert.equal(
      inquiryHasRequiredGate({
        email: "alex.chan@example.com",
        weddingWhen: "",
        guestCount: 120,
      }),
      false,
    );
    assert.equal(
      inquiryHasRequiredGate({
        email: "alex.chan@example.com",
        weddingWhen: "2027-09-18",
        guestCount: 0,
      }),
      false,
    );
  });

  it("reuses a chosen wedding date when the couple already picked one", () => {
    assert.equal(resolveInquiryWeddingWhen("Spring 2027", "2027-09-18"), "2027-09-18");
    assert.equal(resolveInquiryWeddingWhen("Spring 2027", null), "Spring 2027");
  });

  it("puts the full inquiry and code in the owner email record", () => {
    const rows = Object.fromEntries(inquiryEmailRows(sample));
    assert.equal(rows["Intro / commission code"], "HY-7K2M");
    assert.equal(rows["Email"], "alex.chan@example.com");
    assert.equal(rows["Phone / WhatsApp"], "+1 416 555 0199");
    assert.equal(rows["Vendors"], "Denise, Joyce Officiant MC");
    assert.equal(rows["Day 2 attributed vendor"], "denise");
    assert.equal(rows["Visitor id"], sample.visitorId);
    assert.equal(rows["Inquired at"], sample.inquiredAt);
  });

  it("keeps personal contact details out of the inquiry server log", () => {
    const entry = inquiryLogEntry(sample);
    assert.equal(entry.type, "houyat_inquiry");
    assert.equal(entry.introCode, "HY-7K2M");
    assert.deepEqual(entry.vendorIds, ["denise", "joyce-officiant-mc"]);
    assert.equal(entry.attributedVendor, "denise");
    assert.equal(inquiryLogContainsContact(entry, sample), false);
    assert.equal("email" in entry, false);
    assert.equal("name" in entry, false);
    assert.equal("phone" in entry, false);
  });

  it("names the inquiry in each language without mixing scripts", () => {
    assert.equal(MESSAGES.en.requestQuotes, "One-click inquiry");
    assert.equal(MESSAGES.zh.requestQuotes, "一鍵問價");
    assert.equal(MESSAGES["zh-Hans"].requestQuotes, "一键询价");
    assert.match(MESSAGES.en.inquiryBody, /Show this code to the vendor/);
    assert.match(MESSAGES.zh.inquiryBody, /出示/);
    assert.match(MESSAGES["zh-Hans"].inquiryBody, /出示/);
    assert.equal(MESSAGES.zh.requestQuotes.includes("询"), false);
    assert.equal(MESSAGES["zh-Hans"].requestQuotes.includes("問"), false);
    for (const lang of ["en", "zh", "zh-Hans"] as const) {
      assert.equal(MESSAGES[lang].perkBody.toLowerCase().includes("discount"), false);
      assert.equal(MESSAGES[lang].perkBody.includes("折扣"), false);
    }
  });
});
