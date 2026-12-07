"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Trash2,
  Upload,
  LogOut,
  Sparkles,
  CalendarCheck,
  Home,
  Loader2,
  ExternalLink,
  Database,
  Pencil,
  LayoutTemplate,
  CheckCircle2,
  AlertCircle,
  Save,
} from "lucide-react";
import {
  BookingDTO,
  ROOM_CATEGORIES,
  RoomCategory,
  SiteSettingsDTO,
  VillaAspectRatio,
  VillaCategory,
  VillaDTO,
  VillaImage,
} from "@/lib/types";
import { formatINR } from "@/lib/format";
import { DEFAULT_SITE_SETTINGS } from "@/lib/default-settings";

export function AdminDashboardClient() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [tab, setTab] = useState<"villas" | "bookings" | "cms" | "setup">("villas");
  const [villas, setVillas] = useState<VillaDTO[]>([]);
  const [source, setSource] = useState<"mongodb" | "sample">("sample");
  const [bookings, setBookings] = useState<BookingDTO[]>([]);
  const [settings, setSettings] = useState<SiteSettingsDTO>(DEFAULT_SITE_SETTINGS);
  const [integrations, setIntegrations] = useState({
    mongodb: false,
    cloudinary: false,
    razorpay: false,
  });

  const [loadingData, setLoadingData] = useState(false);
  const [actionMsg, setActionMsg] = useState("");

  // Add / Edit Villa Form State
  const [showVillaForm, setShowVillaForm] = useState(false);
  const [editingVillaId, setEditingVillaId] = useState<string | null>(null);
  const [savingVilla, setSavingVilla] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);

  const [title, setTitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [address, setAddress] = useState("");
  const [category, setCategory] = useState<VillaCategory>("Pool Villa");
  const [pricePerNight, setPricePerNight] = useState("45000");
  const [cleaningFee, setCleaningFee] = useState("3500");
  const [maxGuests, setMaxGuests] = useState("8");
  const [bedrooms, setBedrooms] = useState("4");
  const [bathrooms, setBathrooms] = useState("4");
  const [amenitiesText, setAmenitiesText] = useState(
    "Private Pool, High-Speed Wi-Fi, Private Chef, Daily Housekeeping, Air Conditioning"
  );
  const [highlightsText, setHighlightsText] = useState(
    "Curated architectural interiors\nPrivate outdoor dining deck"
  );
  const [houseRulesText, setHouseRulesText] = useState(
    "Check-in 2:00 PM · Check-out 11:00 AM\nNo loud music outdoors after 10:00 PM"
  );
  const [featured, setFeatured] = useState(true);
  const [villaStatus, setVillaStatus] = useState<"active" | "draft">("active");
  const [images, setImages] = useState<VillaImage[]>([]);
  const [manualImgUrl, setManualImgUrl] = useState("");
  const [manualImgRoom, setManualImgRoom] = useState<RoomCategory>("Exterior & Pool");
  const [manualImgRatio, setManualImgRatio] = useState<VillaAspectRatio>("portrait");
  const [manualImgCaption, setManualImgCaption] = useState("");

  // CMS State Helpers
  const [savingCms, setSavingCms] = useState(false);
  const [newGalleryUrl, setNewGalleryUrl] = useState("");
  const [newGalleryCaption, setNewGalleryCaption] = useState("");
  const [newRevName, setNewRevName] = useState("");
  const [newRevStay, setNewRevStay] = useState("");
  const [newRevNights, setNewRevNights] = useState("");
  const [newRevQuote, setNewRevQuote] = useState("");

  const fetchDashboardData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [vRes, bRes, sRes] = await Promise.all([
        fetch("/api/villas?includeDrafts=true"),
        fetch("/api/admin/bookings"),
        fetch("/api/admin/settings"),
      ]);
      if (vRes.ok) {
        const vData = await vRes.json();
        setVillas(vData.villas || []);
        setSource(vData.source || "sample");
      }
      if (bRes.ok) {
        const bData = await bRes.json();
        setBookings(bData.bookings || []);
      }
      if (sRes.ok) {
        const sData = await sRes.json();
        if (sData.settings) setSettings(sData.settings);
        if (sData.integrations) setIntegrations(sData.integrations);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    fetch("/api/admin/login")
      .then((r) => r.json())
      .then((d) => {
        setAuthed(Boolean(d.authenticated));
        if (d.authenticated) fetchDashboardData();
      })
      .catch(() => setAuthed(false));
  }, [fetchDashboardData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthed(true);
      setPassword("");
      fetchDashboardData();
    } else {
      const d = await res.json();
      setLoginError(d.error || "Invalid password");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthed(false);
  };

  const resetVillaForm = () => {
    setEditingVillaId(null);
    setTitle("");
    setTagline("");
    setDescription("");
    setCity("");
    setStateName("");
    setAddress("");
    setCategory("Pool Villa");
    setPricePerNight("45000");
    setCleaningFee("3500");
    setMaxGuests("8");
    setBedrooms("4");
    setBathrooms("4");
    setAmenitiesText(
      "Private Pool, High-Speed Wi-Fi, Private Chef, Daily Housekeeping, Air Conditioning"
    );
    setHighlightsText(
      "Curated architectural interiors\nPrivate outdoor dining deck"
    );
    setHouseRulesText(
      "Check-in 2:00 PM · Check-out 11:00 AM\nNo loud music outdoors after 10:00 PM"
    );
    setFeatured(true);
    setVillaStatus("active");
    setImages([]);
  };

  const openEditVilla = (v: VillaDTO) => {
    setEditingVillaId(v._id);
    setTitle(v.title);
    setTagline(v.tagline);
    setDescription(v.description);
    setCity(v.location.city);
    setStateName(v.location.state);
    setAddress(v.location.address || "");
    setCategory(v.category);
    setPricePerNight(String(v.pricePerNight));
    setCleaningFee(String(v.cleaningFee));
    setMaxGuests(String(v.maxGuests));
    setBedrooms(String(v.bedrooms));
    setBathrooms(String(v.bathrooms));
    setAmenitiesText(v.amenities.join(", "));
    setHighlightsText(v.highlights.join("\n"));
    setHouseRulesText(v.houseRules.join("\n"));
    setFeatured(v.featured);
    setVillaStatus(v.status);
    setImages(v.images);
    setShowVillaForm(true);
    setTab("villas");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSeedDatabase = async () => {
    setActionMsg("Seeding sample luxury villas to MongoDB...");
    const res = await fetch("/api/admin/seed", { method: "POST" });
    const data = await res.json();
    if (res.ok) {
      setActionMsg(`Seeded ${data.inserted} villas into MongoDB.`);
      fetchDashboardData();
    } else {
      setActionMsg(data.error || "Seed failed.");
    }
  };

  const uploadSingleFile = async (file: File): Promise<string | null> => {
    setUploadingImg(true);
    setActionMsg("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        return data.url;
      }
      setActionMsg(data.error || "Upload failed.");
      return null;
    } finally {
      setUploadingImg(false);
    }
  };

  const handleVillaFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadSingleFile(file);
    if (url) {
      setImages((prev) => [
        ...prev,
        {
          url,
          roomCategory: manualImgRoom,
          aspectRatio: manualImgRatio,
          caption: manualImgCaption,
        },
      ]);
      setManualImgCaption("");
    }
    e.target.value = "";
  };

  const handleAddImageUrl = () => {
    if (!manualImgUrl.trim()) return;
    setImages((prev) => [
      ...prev,
      {
        url: manualImgUrl.trim(),
        roomCategory: manualImgRoom,
        aspectRatio: manualImgRatio,
        caption: manualImgCaption.trim(),
      },
    ]);
    setManualImgUrl("");
    setManualImgCaption("");
  };

  const handleSaveVilla = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingVilla(true);
    setActionMsg("");

    const payload = {
      title,
      tagline,
      description,
      location: { city, state: stateName, country: "India", address },
      category,
      pricePerNight: Number(pricePerNight),
      cleaningFee: Number(cleaningFee),
      maxGuests: Number(maxGuests),
      bedrooms: Number(bedrooms),
      bathrooms: Number(bathrooms),
      amenities: amenitiesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      highlights: highlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      houseRules: houseRulesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      images,
      featured,
      status: villaStatus,
    };

    try {
      const isEdit = Boolean(editingVillaId && source === "mongodb");
      const url = isEdit ? `/api/villas/${editingVillaId}` : "/api/villas";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        setActionMsg(
          isEdit
            ? `Updated "${data.villa.title}" successfully!`
            : `Published "${data.villa.title}"!`
        );
        setShowVillaForm(false);
        resetVillaForm();
        fetchDashboardData();
      } else {
        setActionMsg(data.error || "Failed to save villa.");
      }
    } finally {
      setSavingVilla(false);
    }
  };

  const handleDeleteVilla = async (id: string, villaTitle: string) => {
    if (!confirm(`Delete "${villaTitle}"?`)) return;
    const res = await fetch(`/api/villas/${id}`, { method: "DELETE" });
    if (res.ok) {
      setActionMsg(`Deleted "${villaTitle}".`);
      fetchDashboardData();
    } else {
      const d = await res.json();
      setActionMsg(d.error || "Could not delete villa.");
    }
  };

  const handleUpdateBookingStatus = async (
    id: string,
    bookingStatus: "confirmed" | "pending" | "cancelled"
  ) => {
    const res = await fetch("/api/admin/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, bookingStatus }),
    });
    if (res.ok) {
      fetchDashboardData();
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingCms(true);
    setActionMsg("");
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (res.ok) {
        setActionMsg("Home Page & Site Content saved!");
      } else {
        setActionMsg(data.error || "Failed to save settings.");
      }
    } finally {
      setSavingCms(false);
    }
  };

  if (authed === null) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-[#B45309]" />
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="mx-auto max-w-md py-16">
        <div className="rounded-3xl border border-[#E7E0D8] bg-white p-8 shadow-lg">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
            liveinluxury Portal
          </span>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1C1917]">
            Admin Sign In
          </h1>
          <p className="mt-1 text-xs text-[#78716C]">
            Enter your <code>ADMIN_PASSWORD</code> from <code>.env.local</code>{" "}
            (default dev password: <code>admin123</code>).
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin Password"
              required
              className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-4 py-3 text-sm focus:border-[#C89B6E] focus:outline-none"
            />
            {loginError && (
              <p className="text-xs font-medium text-red-600">{loginError}</p>
            )}
            <button
              type="submit"
              className="w-full rounded-full bg-[#1C1917] py-3 text-sm font-semibold text-white hover:bg-[#B45309]"
            >
              Unlock Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const confirmedRevenue = bookings
    .filter((b) => b.paymentStatus === "paid")
    .reduce((acc, b) => acc + b.totalAmount, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7E0D8] pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
            No-Code Website Manager
          </span>
          <h1 className="mt-1 font-serif text-4xl font-semibold text-[#1C1917]">
            liveinluxury Admin CMS
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {source === "sample" && (
            <button
              type="button"
              onClick={handleSeedDatabase}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B6E] bg-[#F4EFE9] px-4 py-2 text-xs font-semibold text-[#B45309] hover:bg-[#EFE9E1]"
            >
              <Database className="h-3.5 w-3.5" />
              Seed Sample Villas to MongoDB
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (showVillaForm) {
                setShowVillaForm(false);
                resetVillaForm();
              } else {
                resetVillaForm();
                setShowVillaForm(true);
                setTab("villas");
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1917] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#B45309]"
          >
            <Plus className="h-4 w-4" />
            {showVillaForm ? "Close Villa Form" : "Add New Villa"}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E0D8] bg-white px-4 py-2 text-xs font-medium text-[#57534E] hover:bg-[#F4EFE9]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </div>

      {actionMsg && (
        <div className="rounded-2xl border border-[#C89B6E]/40 bg-[#F4EFE9] px-4 py-3 text-sm font-medium text-[#1C1917]">
          {actionMsg}
        </div>
      )}

      {/* Overview Stats */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-2xl border border-[#E7E0D8] bg-white p-5">
          <p className="text-xs text-[#78716C]">Database Mode</p>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#1C1917]">
            {source === "mongodb" ? "MongoDB Live" : "Sample Preview"}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E7E0D8] bg-white p-5">
          <p className="text-xs text-[#78716C]">Villas Listed</p>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#1C1917]">
            {villas.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E7E0D8] bg-white p-5">
          <p className="text-xs text-[#78716C]">Bookings</p>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#1C1917]">
            {bookings.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E7E0D8] bg-white p-5">
          <p className="text-xs text-[#78716C]">Paid Revenue</p>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#B45309]">
            {formatINR(confirmedRevenue)}
          </p>
        </div>
      </div>

      {/* Add / Edit Villa Form */}
      {showVillaForm && (
        <form
          onSubmit={handleSaveVilla}
          className="space-y-6 rounded-3xl border border-[#E7E0D8] bg-white p-6 shadow-md sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE9E1] pb-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
              {editingVillaId ? `Edit Villa: ${title}` : "Upload New Luxury Villa"}
            </h2>
            <div className="flex items-center gap-4">
              <select
                value={villaStatus}
                onChange={(e) =>
                  setVillaStatus(e.target.value as "active" | "draft")
                }
                className="rounded-full border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-1 text-xs font-semibold"
              >
                <option value="active">Published (Live)</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#1C1917]">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="rounded accent-[#B45309]"
                />
                Editor&apos;s Pick
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              type="text"
              placeholder="Villa Title *"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-4 py-2.5 text-sm"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as VillaCategory)}
              className="rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-4 py-2.5 text-sm"
            >
              <option value="Pool Villa">Pool Villa</option>
              <option value="Beachfront">Beachfront</option>
              <option value="Heritage">Heritage</option>
              <option value="Hillside">Hillside</option>
              <option value="Forest">Forest</option>
              <option value="Desert">Desert</option>
            </select>
            <input
              type="text"
              placeholder="Editorial Tagline (1-line hook) *"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              required
              className="md:col-span-2 rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-4 py-2.5 text-sm"
            />
            <textarea
              rows={4}
              placeholder="Full Villa Story & Architecture Description *"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="md:col-span-2 rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-4 py-2.5 text-sm"
            />
            <input
              type="text"
              placeholder="City (e.g. Lonavala, Alibaug, Assagao) *"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
              className="rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-4 py-2.5 text-sm"
            />
            <input
              type="text"
              placeholder="State (e.g. Maharashtra, Goa) *"
              value={stateName}
              onChange={(e) => setStateName(e.target.value)}
              required
              className="rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-4 py-2.5 text-sm"
            />
            <input
              type="text"
              placeholder="Street / Locality Address (optional)"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="md:col-span-2 rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-4 py-2.5 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            <div>
              <label className="text-[11px] font-semibold text-[#78716C]">
                Price / Night (₹)
              </label>
              <input
                type="number"
                value={pricePerNight}
                onChange={(e) => setPricePerNight(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#78716C]">
                Cleaning Fee (₹)
              </label>
              <input
                type="number"
                value={cleaningFee}
                onChange={(e) => setCleaningFee(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#78716C]">
                Max Guests
              </label>
              <input
                type="number"
                value={maxGuests}
                onChange={(e) => setMaxGuests(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#78716C]">
                Bedrooms
              </label>
              <input
                type="number"
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#78716C]">
                Bathrooms
              </label>
              <input
                type="number"
                value={bathrooms}
                onChange={(e) => setBathrooms(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Room-Categorized Photos */}
          <div className="space-y-3 rounded-2xl border border-[#E7E0D8] bg-[#FAF8F5] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
              Room-by-Room Villa Photos (Bedroom, Living Room, Kitchen, Bathroom, Pool)
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={manualImgRoom}
                onChange={(e) => setManualImgRoom(e.target.value as RoomCategory)}
                className="rounded-xl border border-[#E7E0D8] bg-white px-3 py-2 text-xs font-semibold text-[#1C1917]"
              >
                {ROOM_CATEGORIES.map((room) => (
                  <option key={room} value={room}>
                    {room}
                  </option>
                ))}
              </select>
              <select
                value={manualImgRatio}
                onChange={(e) =>
                  setManualImgRatio(e.target.value as VillaAspectRatio)
                }
                className="rounded-xl border border-[#E7E0D8] bg-white px-3 py-2 text-xs"
              >
                <option value="square">Square (1:1)</option>
                <option value="portrait">Portrait (3:4)</option>
                <option value="landscape">Landscape (4:3)</option>
                <option value="tall">Tall (2:3)</option>
              </select>
              <input
                type="text"
                placeholder="Photo caption (e.g. Master Suite with Pool View)"
                value={manualImgCaption}
                onChange={(e) => setManualImgCaption(e.target.value)}
                className="flex-1 min-w-[180px] rounded-xl border border-[#E7E0D8] bg-white px-3 py-2 text-xs"
              />
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1C1917] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B45309]">
                <Upload className="h-3.5 w-3.5" />
                {uploadingImg ? "Uploading..." : "Upload File"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleVillaFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="flex gap-2">
              <input
                type="url"
                placeholder="Or paste image URL (https://...)"
                value={manualImgUrl}
                onChange={(e) => setManualImgUrl(e.target.value)}
                className="flex-1 rounded-xl border border-[#E7E0D8] bg-white px-3 py-2 text-xs"
              />
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="rounded-full border border-[#E7E0D8] bg-white px-4 py-2 text-xs font-semibold text-[#1C1917] hover:bg-[#EFE9E1]"
              >
                Add URL
              </button>
            </div>

            {images.length > 0 && (
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {images.map((img, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#E7E0D8] bg-white p-2.5 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.url}
                        alt={img.caption || "Preview"}
                        className="h-14 w-14 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <span className="inline-block rounded-full bg-[#F4EFE9] px-2 py-0.5 text-[10px] font-semibold text-[#B45309]">
                          {img.roomCategory || "Exterior & Pool"}
                        </span>
                        <p className="mt-1 truncate text-[#57534E]">
                          {img.caption || "No caption"}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setImages((prev) => prev.filter((_, idx) => idx !== i))
                      }
                      className="shrink-0 p-1 text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="text-[11px] font-semibold text-[#78716C]">
                Amenities (comma-separated)
              </label>
              <textarea
                rows={3}
                value={amenitiesText}
                onChange={(e) => setAmenitiesText(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#78716C]">
                Highlights (one per line)
              </label>
              <textarea
                rows={3}
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#78716C]">
                House Rules (one per line)
              </label>
              <textarea
                rows={3}
                value={houseRulesText}
                onChange={(e) => setHouseRulesText(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={savingVilla}
              className="inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-7 py-3 text-sm font-semibold text-white hover:bg-[#B45309] disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {savingVilla
                ? "Saving..."
                : editingVillaId
                ? "Update Villa"
                : "Publish Villa"}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowVillaForm(false);
                resetVillaForm();
              }}
              className="rounded-full border border-[#E7E0D8] px-6 py-3 text-sm font-medium text-[#57534E] hover:bg-[#F4EFE9]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab("villas")}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold ${
            tab === "villas"
              ? "bg-[#1C1917] text-white"
              : "border border-[#E7E0D8] bg-white text-[#57534E]"
          }`}
        >
          <Home className="h-3.5 w-3.5" />
          Villas ({villas.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("bookings")}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold ${
            tab === "bookings"
              ? "bg-[#1C1917] text-white"
              : "border border-[#E7E0D8] bg-white text-[#57534E]"
          }`}
        >
          <CalendarCheck className="h-3.5 w-3.5" />
          Bookings ({bookings.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("cms")}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold ${
            tab === "cms"
              ? "bg-[#1C1917] text-white"
              : "border border-[#E7E0D8] bg-white text-[#57534E]"
          }`}
        >
          <LayoutTemplate className="h-3.5 w-3.5" />
          Home Page & Site Content
        </button>
        <button
          type="button"
          onClick={() => setTab("setup")}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold ${
            tab === "setup"
              ? "bg-[#1C1917] text-white"
              : "border border-[#E7E0D8] bg-white text-[#57534E]"
          }`}
        >
          <Database className="h-3.5 w-3.5" />
          Integrations Status
        </button>
      </div>

      {/* Tab Content */}
      {loadingData ? (
        <div className="h-40 animate-pulse rounded-3xl bg-[#EFE9E1]" />
      ) : tab === "villas" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {villas.map((v) => (
            <div
              key={v._id}
              className="flex flex-col justify-between rounded-2xl border border-[#E7E0D8] bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full bg-[#F4EFE9] px-2.5 py-0.5 text-[10px] font-semibold text-[#B45309]">
                        {v.category}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          v.status === "active"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-stone-100 text-stone-600"
                        }`}
                      >
                        {v.status}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-[#1C1917]">
                      {v.title}
                    </h3>
                    <p className="text-xs text-[#78716C]">
                      {v.location.city}, {v.location.state}
                    </p>
                  </div>
                  {v.featured && (
                    <Sparkles className="h-4 w-4 shrink-0 text-[#B45309]" />
                  )}
                </div>
                <p className="mt-3 text-sm font-semibold text-[#1C1917]">
                  {formatINR(v.pricePerNight)} / night · {v.maxGuests} guests ·{" "}
                  {v.images.length} photos
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#EFE9E1] pt-3">
                <Link
                  href={`/villas/${v.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#57534E] hover:text-[#1C1917]"
                >
                  View <ExternalLink className="h-3 w-3" />
                </Link>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openEditVilla(v)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1C1917] hover:text-[#B45309]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  {source === "mongodb" && (
                    <button
                      type="button"
                      onClick={() => handleDeleteVilla(v._id, v.title)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : tab === "bookings" ? (
        bookings.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#D6CDC2] bg-white/70 p-12 text-center text-sm text-[#78716C]">
            No bookings yet.
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div
                key={b._id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E7E0D8] bg-white p-5"
              >
                <div>
                  <p className="font-mono text-xs font-bold text-[#B45309]">
                    {b.bookingRef}
                  </p>
                  <p className="font-serif text-xl font-semibold text-[#1C1917]">
                    {b.villaTitle}
                  </p>
                  <p className="text-xs text-[#57534E]">
                    {b.guestName} · {b.guestEmail} · {b.guestPhone}
                  </p>
                  <p className="mt-1 text-xs text-[#78716C]">
                    {new Date(b.checkIn).toLocaleDateString("en-IN")} →{" "}
                    {new Date(b.checkOut).toLocaleDateString("en-IN")} ({b.nights}N ·{" "}
                    {b.guests} guests)
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-bold text-[#1C1917]">
                      {formatINR(b.totalAmount)}
                    </p>
                    <p className="text-[11px] text-[#78716C]">
                      Payment: {b.paymentStatus}
                    </p>
                  </div>
                  <select
                    value={b.bookingStatus}
                    onChange={(e) =>
                      handleUpdateBookingStatus(
                        b._id,
                        e.target.value as "confirmed" | "pending" | "cancelled"
                      )
                    }
                    className="rounded-full border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#1C1917]"
                  >
                    <option value="confirmed">Confirmed</option>
                    <option value="pending">Pending</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )
      ) : tab === "cms" ? (
        <form onSubmit={handleSaveSettings} className="space-y-8">
          {/* Hero & Brand Settings */}
          <div className="rounded-3xl border border-[#E7E0D8] bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
              Hero Banner & Contact Info
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="text-[11px] font-semibold text-[#78716C]">
                  Hero Badge
                </label>
                <input
                  type="text"
                  value={settings.heroBadge}
                  onChange={(e) =>
                    setSettings({ ...settings, heroBadge: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-[#78716C]">
                  Hero Image URL
                </label>
                <input
                  type="url"
                  value={settings.heroImage}
                  onChange={(e) =>
                    setSettings({ ...settings, heroImage: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-[#78716C]">
                  Hero Headline
                </label>
                <input
                  type="text"
                  value={settings.heroTitle}
                  onChange={(e) =>
                    setSettings({ ...settings, heroTitle: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-[#78716C]">
                  Hero Highlight Word (Italic Gold)
                </label>
                <input
                  type="text"
                  value={settings.heroHighlight}
                  onChange={(e) =>
                    setSettings({ ...settings, heroHighlight: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-[11px] font-semibold text-[#78716C]">
                  Hero Subtitle
                </label>
                <textarea
                  rows={2}
                  value={settings.heroSubtitle}
                  onChange={(e) =>
                    setSettings({ ...settings, heroSubtitle: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-[#78716C]">
                  Concierge Email
                </label>
                <input
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) =>
                    setSettings({ ...settings, contactEmail: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-[#78716C]">
                  Concierge Phone / WhatsApp
                </label>
                <input
                  type="text"
                  value={settings.contactPhone}
                  onChange={(e) =>
                    setSettings({ ...settings, contactPhone: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3.5 py-2 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Inspiration Gallery CMS */}
          <div className="rounded-3xl border border-[#E7E0D8] bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
              Home Inspiration Gallery ({settings.galleryPhotos.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              <input
                type="url"
                placeholder="Image URL"
                value={newGalleryUrl}
                onChange={(e) => setNewGalleryUrl(e.target.value)}
                className="flex-1 min-w-[200px] rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Caption (e.g. Saltwater Pool · Goa)"
                value={newGalleryCaption}
                onChange={(e) => setNewGalleryCaption(e.target.value)}
                className="flex-1 min-w-[180px] rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2 text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newGalleryUrl.trim()) return;
                  setSettings({
                    ...settings,
                    galleryPhotos: [
                      ...settings.galleryPhotos,
                      {
                        url: newGalleryUrl.trim(),
                        caption: newGalleryCaption.trim(),
                      },
                    ],
                  });
                  setNewGalleryUrl("");
                  setNewGalleryCaption("");
                }}
                className="rounded-full bg-[#1C1917] px-4 py-2 text-xs font-semibold text-white"
              >
                Add Photo
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {settings.galleryPhotos.map((p, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#E7E0D8] p-2 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.url}
                      alt={p.caption}
                      className="h-10 w-10 rounded-lg object-cover shrink-0"
                    />
                    <span className="truncate">{p.caption || "Gallery photo"}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        galleryPhotos: settings.galleryPhotos.filter(
                          (_, i) => i !== idx
                        ),
                      })
                    }
                    className="text-red-600 p-1"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Guest Reviews CMS */}
          <div className="rounded-3xl border border-[#E7E0D8] bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
              Guest Reviews ({settings.reviews.length})
            </h2>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <input
                type="text"
                placeholder="Guest Name"
                value={newRevName}
                onChange={(e) => setNewRevName(e.target.value)}
                className="rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Villa & Location"
                value={newRevStay}
                onChange={(e) => setNewRevStay(e.target.value)}
                className="rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Stay (e.g. 3 Nights · 6 Guests)"
                value={newRevNights}
                onChange={(e) => setNewRevNights(e.target.value)}
                className="rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2 text-xs"
              />
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Guest review quote..."
                value={newRevQuote}
                onChange={(e) => setNewRevQuote(e.target.value)}
                className="flex-1 rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2 text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newRevName.trim() || !newRevQuote.trim()) return;
                  setSettings({
                    ...settings,
                    reviews: [
                      ...settings.reviews,
                      {
                        name: newRevName.trim(),
                        stay: newRevStay.trim(),
                        nights: newRevNights.trim(),
                        quote: newRevQuote.trim(),
                      },
                    ],
                  });
                  setNewRevName("");
                  setNewRevStay("");
                  setNewRevNights("");
                  setNewRevQuote("");
                }}
                className="rounded-full bg-[#1C1917] px-4 py-2 text-xs font-semibold text-white"
              >
                Add Review
              </button>
            </div>
            <div className="space-y-2">
              {settings.reviews.map((r, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E7E0D8] p-3 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[#1C1917]">
                      {r.name} · <span className="text-[#78716C]">{r.stay}</span>
                    </p>
                    <p className="mt-0.5 text-[#57534E] line-clamp-1">
                      &ldquo;{r.quote}&rdquo;
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        reviews: settings.reviews.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-red-600 p-1"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={savingCms}
            className="inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#B45309] disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {savingCms ? "Saving Changes..." : "Save All Home Page & Site Content"}
          </button>
        </form>
      ) : (
        <div className="rounded-3xl border border-[#E7E0D8] bg-white p-6 space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
            Environment & Integrations Health
          </h2>
          <p className="text-xs text-[#78716C]">
            Add these keys in your <code>.env.local</code> file (refer to{" "}
            <code>.env.example</code>) and restart the server.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                name: "MongoDB Database",
                ready: integrations.mongodb,
                env: "MONGODB_URI",
              },
              {
                name: "Cloudinary Image Upload",
                ready: integrations.cloudinary,
                env: "CLOUDINARY_CLOUD_NAME, API_KEY, SECRET",
              },
              {
                name: "Razorpay Payments",
                ready: integrations.razorpay,
                env: "RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-[#E7E0D8] bg-[#FAF8F5] p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-[#1C1917]">
                    {item.name}
                  </p>
                  {item.ready ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-amber-600" />
                  )}
                </div>
                <p className="mt-1 text-xs font-medium text-[#57534E]">
                  {item.ready ? "Connected & Active" : "Not configured yet"}
                </p>
                <p className="mt-2 font-mono text-[10px] text-[#78716C]">
                  {item.env}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
