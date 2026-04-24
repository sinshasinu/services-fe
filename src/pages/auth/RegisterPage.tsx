import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import Card from "../../components/ui/Card";
import { registerUser } from "../../api/endpoints";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    first_name: "",
    last_name: "",
    password: "",
    profile_picture: null as File | null,
  });
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    try {
      const data = new FormData();

      data.append("username", formData.username);
      data.append("email", formData.email);
      data.append("first_name", formData.first_name);
      data.append("last_name", formData.last_name);
      data.append("password", formData.password);

      if (formData.profile_picture) {
        data.append("profile_picture", formData.profile_picture);
      }

      await registerUser(data);
      toast.success("Account created successfully");
      navigate("/login");
    } catch (error: any) {
      const data = error.response?.data;
      if (data && typeof data === "object") {
        const firstValue = Object.values(data)[0];
        toast.error(Array.isArray(firstValue) ? String(firstValue[0]) : "Registration failed");
      } else {
        toast.error("Registration failed");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="mx-auto max-w-2xl p-8 shadow-sm">
      <p className="text-sm font-semibold text-blue-600">Service Portal</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">Register</h1>
      <p className="mt-3 text-sm text-slate-600">Create an account to publish services or request one.</p>

      <form className="mt-8 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
        {[
          { key: "username", placeholder: "Username" },
          { key: "email", placeholder: "Email", type: "email" },
          { key: "first_name", placeholder: "First name" },
          { key: "last_name", placeholder: "Last name" },
          { key: "password", placeholder: "Password", type: "password", span: true },
          { key: "profile_picture", placeholder: "Profile picture URL", span: true },
        ].map((field) => (
          <input
            key={field.key}
            type={field.type || "text"}
            value={formData[field.key as keyof typeof formData] as string}
            onChange={(event) =>
              setFormData((previous) => ({
                ...previous,
                [field.key]: event.target.value,
              }))
            }
            placeholder={field.placeholder}
            className={`rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 ${field.span ? "sm:col-span-2" : ""}`}
            required={field.key === "username" || field.key === "email" || field.key === "password"}
          />
        ))}

         {/* ✅ Profile Picture File Input */}
        <div className="sm:col-span-2">
          <label className="block mb-1 text-sm text-slate-600">
            Profile Picture
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                profile_picture: event.target.files?.[0] || null,
              }))
            }
            className="w-full rounded-lg border border-slate-300 px-4 py-3"
          />
        </div>


        <button
          type="submit"
          disabled={busy}
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-60 sm:col-span-2"
        >
          {busy ? "Creating..." : "Register"}
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-600">
        Already registered?{" "}
        <Link to="/login" className="font-medium text-blue-700">
          Login
        </Link>
      </p>
    </Card>
  );
}
