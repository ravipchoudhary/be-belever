import { describe, expect, it } from "vitest";
import { contactSchema } from "@/routes/contact";

const ok = { name: "Asha", phone: "+91 98765 43210", email: "a@b.com", service: "Podcast Studio Rental", message: "Looking to book next week." };
describe("contact form validation", () => {
  it("accepts a complete enquiry", () => expect(contactSchema.safeParse(ok).success).toBe(true));
  it("rejects a bad email", () => expect(contactSchema.safeParse({ ...ok, email: "nope" }).success).toBe(false));
  it("requires a service", () => expect(contactSchema.safeParse({ ...ok, service: "" }).success).toBe(false));
});
