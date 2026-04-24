import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { createService, getServices, updateService } from "../../../api/endpoints";
import Card from "../../../components/ui/Card";
import { useAuth } from "../../../context/AuthContext";
import type { Service } from "../../../types";

export default function MyServiceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [services, setServices] = useState<Service[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
  });
  const isEditMode = Boolean(id);

  useEffect(() => {
    if (!isEditMode) {
      return;
    }

    const load = async () => {
      try {
        const response = await getServices();
        setServices(response.data);
      } catch {
        toast.error("Unable to load service details");
      }
    };

    void load();
  }, [isEditMode]);

  const service = useMemo(
    () => services.find((item) => String(item.id) === id),
    [services, id]
  );

  useEffect(() => {
    if (service) {
      setFormData({
        name: service.name,
        description: service.description,
        price: service.price,
      });
    }
  }, [service]);

  useEffect(() => {
    if (isEditMode && service && currentUser && service.user !== currentUser.id) {
      toast.error("You can edit only your own service");
      navigate("/my-services");
    }
  }, [service, currentUser, navigate, isEditMode]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      if (isEditMode && service) {
        await updateService({ id: service.id, ...formData });
        toast.success("Service updated successfully");
      } else {
        await createService(formData);
        toast.success("Service created successfully");
      }
      navigate("/my-services");
    } catch {
      toast.error(isEditMode ? "Could not update service" : "Could not create service");
    }
  };

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          {isEditMode ? "Edit Service" : "Create Service"}
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {isEditMode ? "Update your service details" : "Create a new service for other users"}
        </p>
      </div>

      <Card className="p-6">
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <input
            value={formData.name}
            onChange={(event) => setFormData((previous) => ({ ...previous, name: event.target.value }))}
            placeholder="Service name"
            className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
            required
          />
          <textarea
            value={formData.description}
            onChange={(event) =>
              setFormData((previous) => ({ ...previous, description: event.target.value }))
            }
            placeholder="Description"
            rows={5}
            className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
            required
          />
          <input
            type="number"
            min="0"
            step="0.01"
            value={formData.price}
            onChange={(event) => setFormData((previous) => ({ ...previous, price: event.target.value }))}
            placeholder="Price"
            className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
            required
          />
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
          >
            {isEditMode ? "Update Service" : "Create Service"}
          </button>
        </form>
      </Card>
    </section>
  );
}
