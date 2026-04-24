import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { getServices, getUsers, createRequest } from "../../../api/endpoints";
import Card from "../../../components/ui/Card";
import { useAuth } from "../../../context/AuthContext";
import type { Service, User } from "../../../types";

export default function ServiceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [service, setService] = useState<Service | null>(null);
  const [owner, setOwner] = useState<User | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [servicesResponse, usersResponse] = await Promise.all([getServices(), getUsers()]);
        const currentService = servicesResponse.data.find((item) => String(item.id) === id) || null;
        setService(currentService);
        if (currentService) {
          setOwner(usersResponse.data.find((user) => user.id === currentService.user) || null);
        }
      } catch {
        toast.error("Unable to load service");
      }
    };

    void load();
  }, [id]);

  if (!service) {
    return <Card className="p-6">Service not found.</Card>;
  }

  const handleRequest = async () => {
    const message = window.prompt(`Add a message for "${service.name}"`, "");
    if (message === null) {
      return;
    }

    try {
      await createRequest({ service: service.id, message });
      toast.success("Request created successfully");
      navigate("/my-requests");
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Could not create request");
    }
  };

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">{service.name}</h1>
        <p className="mt-2 text-sm text-slate-600">Service details</p>
      </div>

      <Card className="p-6">
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">Owner</dt>
            <dd className="mt-2 text-sm text-slate-900">{owner?.username || `User #${service.user}`}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">Price</dt>
            <dd className="mt-2 text-sm text-slate-900">BDT {service.price}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">Description</dt>
            <dd className="mt-2 text-sm text-slate-900">{service.description}</dd>
          </div>
        </dl>

        {service.user !== currentUser?.id ? (
          <button
            type="button"
            onClick={handleRequest}
            className="mt-6 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            Request Service
          </button>
        ) : null}
      </Card>
    </section>
  );
}
