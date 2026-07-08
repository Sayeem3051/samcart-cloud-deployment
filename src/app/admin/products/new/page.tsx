"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { categories, type Product } from "@/lib/products";
import { createProduct } from "@/lib/catalog/client";
import { AdminToast } from "@/components/admin/AdminToast";
import { ImageDropzone } from "@/components/admin/ImageDropzone";

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

type SpecRow = { label: string; value: string };

export default function AdminCreateProductPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [brand, setBrand] = useState("");
  const [categorySlug, setCategorySlug] = useState(
    categories[0]?.slug ?? "processors",
  );
  const [price, setPrice] = useState("0");
  const [compareAtPrice, setCompareAtPrice] = useState("");
  const [availability, setAvailability] =
    useState<Product["availability"]>("in-stock");
  const [isNewArrival, setIsNewArrival] = useState(true);
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [galleryUrls, setGalleryUrls] = useState<string[]>([]);
  const [description, setDescription] = useState("");
  const [specs, setSpecs] = useState<SpecRow[]>([
    { label: "", value: "" },
    { label: "", value: "" },
  ]);

  const category = useMemo(
    () => categories.find((c) => c.slug === categorySlug),
    [categorySlug],
  );

  const computedSlug = useMemo(() => slug || slugify(title), [slug, title]);

  const onAddGalleryUrl = () => {
    setGalleryUrls((current) => [...current, ""]);
  };

  const onUpdateSpec = (index: number, next: SpecRow) => {
    setSpecs((current) => current.map((row, i) => (i === index ? next : row)));
  };

  const onRemoveSpec = (index: number) => {
    setSpecs((current) => current.filter((_, i) => i !== index));
  };

  const [, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const onSubmit = async () => {
    if (!title.trim() || !brand.trim() || !category) return;
    if (!imageUrl.trim()) return;

    const product: Product = {
      slug: computedSlug,
      title: title.trim(),
      brand: brand.trim(),
      category: category.title,
      categorySlug: category.slug,
      price: Number(price || 0),
      compareAtPrice: compareAtPrice ? Number(compareAtPrice) : undefined,
      rating: 4.7,
      reviewCount: 0,
      availability,
      isNewArrival,
      isBestSeller,
      image: imageUrl.trim(),
      gallery: [
        imageUrl.trim(),
        ...galleryUrls.map((u) => u.trim()).filter(Boolean),
      ],
      description: description.trim(),
      specs: specs
        .map((s) => ({ label: s.label.trim(), value: s.value.trim() }))
        .filter((s) => s.label && s.value),
    };

    try {
      setSaving(true);
      setSaveError(null);
      await createProduct(product);
      setSaved(true);
      // Give the user a moment to see confirmation, then navigate.
      setTimeout(() => {
        router.push("/admin/products?created=1");
      }, 650);
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Failed to save product");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AdminLayout title="Create product">
        <div className="space-y-8">
          <AdminToast
            show={saved}
            title="Product added"
            message="Your product was created successfully. Updating catalog…"
          />
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.04em] text-ink">
              New product
            </h2>
            <p className="mt-2 text-sm text-muted">
              This writes to an API route (in-memory for now). It’s structured
              to be backed by a real database later.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
            <div className="space-y-6">
              <div className="grid gap-4">
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-ink">Title</span>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-ink">Slug</span>
                  <input
                    value={computedSlug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
                  />
                  <p className="text-xs text-muted">
                    Auto-generated from title unless overridden.
                  </p>
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2">
                    <span className="text-sm font-semibold text-ink">
                      Brand
                    </span>
                    <input
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
                    />
                  </label>

                  <label className="space-y-2">
                    <span className="text-sm font-semibold text-ink">
                      Category
                    </span>
                    <select
                      value={categorySlug}
                      onChange={(e) => setCategorySlug(e.target.value)}
                      className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
                    >
                      {categories.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2">
                    <span className="text-sm font-semibold text-ink">
                      Price
                    </span>
                    <input
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
                    />
                  </label>
                  <label className="space-y-2">
                    <span className="text-sm font-semibold text-ink">
                      Compare at (optional)
                    </span>
                    <input
                      value={compareAtPrice}
                      onChange={(e) => setCompareAtPrice(e.target.value)}
                      className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2">
                    <span className="text-sm font-semibold text-ink">
                      Availability
                    </span>
                    <select
                      value={availability}
                      onChange={(e) =>
                        setAvailability(
                          e.target.value as Product["availability"],
                        )
                      }
                      className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
                    >
                      <option value="in-stock">in-stock</option>
                      <option value="low-stock">low-stock</option>
                      <option value="out-of-stock">out-of-stock</option>
                    </select>
                  </label>

                  <div className="space-y-2">
                    <span className="text-sm font-semibold text-ink">
                      Flags
                    </span>
                    <div className="flex flex-wrap gap-3">
                      <label className="flex items-center gap-2 text-sm text-slate">
                        <input
                          type="checkbox"
                          checked={isNewArrival}
                          onChange={(e) => setIsNewArrival(e.target.checked)}
                          className="h-4 w-4 rounded border-line text-forest focus:ring-forest"
                        />
                        New arrival
                      </label>
                      <label className="flex items-center gap-2 text-sm text-slate">
                        <input
                          type="checkbox"
                          checked={isBestSeller}
                          onChange={(e) => setIsBestSeller(e.target.checked)}
                          className="h-4 w-4 rounded border-line text-forest focus:ring-forest"
                        />
                        Best seller
                      </label>
                    </div>
                  </div>
                </div>

                <ImageDropzone
                  label="Primary image"
                  value={imageUrl}
                  onChange={setImageUrl}
                  helperText="Choose a file or paste an image URL. (Dev/demo stores under /public/uploads.)"
                />

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-ink">
                      Gallery images
                    </span>
                    <button
                      type="button"
                      onClick={onAddGalleryUrl}
                      className="rounded-xl2 border border-line px-4 py-2 text-xs font-semibold text-slate transition hover:border-forest hover:text-forest"
                    >
                      Add URL image
                    </button>
                  </div>
                  <div className="space-y-3">
                    {galleryUrls.map((value, index) => (
                      <div key={index} className="flex gap-2">
                        <input
                          value={value}
                          onChange={(e) =>
                            setGalleryUrls((current) =>
                              current.map((v, i) =>
                                i === index ? e.target.value : v,
                              ),
                            )
                          }
                          placeholder="https://..."
                          className="h-11 flex-1 rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setGalleryUrls((current) =>
                              current.filter((_, i) => i !== index),
                            )
                          }
                          className="rounded-xl2 border border-line px-4 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-ink">
                    Description
                  </span>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    className="w-full rounded-xl2 border border-line bg-surface p-3 text-sm outline-none focus:border-forest"
                  />
                </label>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-ink">
                      Specifications
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSpecs((s) => [...s, { label: "", value: "" }])
                      }
                      className="rounded-xl2 border border-line px-4 py-2 text-xs font-semibold text-slate transition hover:border-forest hover:text-forest"
                    >
                      Add row
                    </button>
                  </div>
                  <div className="space-y-3">
                    {specs.map((row, index) => (
                      <div
                        key={index}
                        className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
                      >
                        <input
                          value={row.label}
                          onChange={(e) =>
                            onUpdateSpec(index, {
                              ...row,
                              label: e.target.value,
                            })
                          }
                          placeholder="Label (e.g. VRAM)"
                          className="h-11 rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
                        />
                        <input
                          value={row.value}
                          onChange={(e) =>
                            onUpdateSpec(index, {
                              ...row,
                              value: e.target.value,
                            })
                          }
                          placeholder="Value (e.g. 24GB GDDR6X)"
                          className="h-11 rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
                        />
                        <button
                          type="button"
                          onClick={() => onRemoveSpec(index)}
                          className="h-11 rounded-xl2 border border-line px-4 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {saveError && (
                <div className="rounded-[1.25rem] border border-danger/30 bg-danger/5 p-4 text-sm text-danger">
                  {saveError}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => router.push("/admin/products")}
                  className="rounded-xl2 border border-line px-5 py-3 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest"
                >
                  Cancel
                </button>
                <button
                  onClick={onSubmit}
                  className="rounded-xl2 bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                >
                  Save product
                </button>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-line bg-canvas p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                Preview
              </p>
              <p className="mt-3 text-sm font-semibold text-ink">
                {title || "Product title"}
              </p>
              <p className="mt-1 text-sm text-muted">
                {brand || "Brand"} • {category?.title ?? "Category"}
              </p>
              <div className="mt-5 overflow-hidden rounded-[1.25rem] border border-line bg-surface">
                <div className="aspect-[4/5] bg-[rgba(0,0,0,0.03)]" />
              </div>
              <p className="mt-4 text-sm text-muted">
                Add a valid image URL to see it in the shop after saving.
              </p>
            </div>
          </div>
        </div>
      </AdminLayout>
      <Footer />
    </main>
  );
}
