import { describe, expect, it } from "vitest";
import { cleanStory } from "@/lib/stories";

const ok = { name: "Sunita", rating: 5, body: "Very warm and soft, my son loves it." };

describe("cleanStory", () => {
  it("accepts a plain story and tidies spaces", () => {
    const { f, errors } = cleanStory({ ...ok, name: "  Sunita   Sharma ", city: " Rohini ", phone: "+91 98765-43210" });
    expect(errors).toEqual([]);
    expect(f).toMatchObject({ name: "Sunita Sharma", city: "Rohini", phone: "+919876543210", boughtAt: "shop", photo: null, title: null });
  });
  it("names every missing field", () => {
    expect(cleanStory({}).errors).toEqual(["Your name", "Stars (tap 1 to 5)", "A few words about your experience"]);
  });
  it("refuses stars outside 1 to 5, and junk", () => {
    for (const rating of [0, 6, -1, "abc", null, 99]) expect(cleanStory({ ...ok, rating }).errors).toContain("Stars (tap 1 to 5)");
    expect(cleanStory({ ...ok, rating: "4" }).f.rating).toBe(4);
  });
  it("only keeps photos from our own uploads", () => {
    process.env.CLOUDINARY_CLOUD_NAME = "demo";
    const photo = (p: unknown) => cleanStory({ ...ok, photo: p }).f.photo;
    expect(photo("https://res.cloudinary.com/demo/image/upload/v1/abc.jpg")).toBe("https://res.cloudinary.com/demo/image/upload/v1/abc.jpg");
    expect(photo("/media/abc123.jpg")).toBe("/media/abc123.jpg");
    for (const bad of ["https://evil.example/x.jpg", "javascript:alert(1)", "/media/../secret", "https://res.cloudinary.com.evil.io/x.jpg", "https://res.cloudinary.com/someone-else/image/upload/x.jpg", "/media/a.jpg\"><script>", 42]) expect(photo(bad)).toBeNull();
  });
  it("caps long text and asks for a real mobile number", () => {
    const { f } = cleanStory({ ...ok, name: "x".repeat(200), body: "y".repeat(5000), title: "z".repeat(300) });
    expect([f.name.length, f.body.length, f.title!.length]).toEqual([60, 1200, 80]);
    expect(cleanStory({ ...ok, phone: "12345" }).errors).toEqual(["Mobile number (10 digits, or leave it empty)"]);
    expect(cleanStory({ ...ok, boughtAt: "order" }).f.boughtAt).toBe("shop"); // only the owner's review copy can say "Verified"
  });
});
