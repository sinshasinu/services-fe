import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { deleteService, getServices } from "../../../api/endpoints";
import DataTable, { type TableColumn } from "../../../components/ui/DataTable";
import Card from "../../../components/ui/Card";
import { useAuth } from "../../../context/AuthContext";
import type { Service } from "../../../types";
import { myServicesPageConfig } from "./config";
import { filterMyServices } from "./utils";

export default function MyServicesPage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await getServices();
        setServices(response.data);
      } catch {
        toast.error("Unable to load your services");
      }
    };
    void load();
  }, []);

  const myServices = useMemo(
    () => filterMyServices(services, currentUser?.id),
    [services, currentUser]
  );

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this service?")) {
      return;
    }

    try {
      await deleteService(id);
      setServices((previous) => previous.filter((service) => service.id !== id));
      toast.success("Service deleted successfully");
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Could not delete service");
    }
  };

  const columns: TableColumn<Service>[] = [
    { key: "name", title: "Service", render: (service) => service.name },
    { key: "description", title: "Description", render: (service) => service.description },
    { key: "price", title: "Price", render: (service) => `BDT ${service.price}` },
    {
      key: "actions",
      title: "Actions",
      render: (service) => (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => navigate(`/my-services/edit/${service.id}`)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => handleDelete(service.id)}
            className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 hover:bg-rose-100"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{myServicesPageConfig.title}</h1>
          <p className="mt-2 text-sm text-slate-600">{myServicesPageConfig.subtitle}</p>
        </div>
        <Link
          to="/my-services/create"
          className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          Add Service
        </Link>
      </div>

      <Card className="p-4">
        <p className="text-sm text-slate-500">Only your own services appear here.</p>
      </Card>

      <DataTable columns={columns} data={myServices} emptyText="You have not created any services yet." />
    </section>
  );
}
