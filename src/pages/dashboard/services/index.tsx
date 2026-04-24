import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import { createRequest, getServices, getUsers } from "../../../api/endpoints";
import DataTable, { type TableColumn } from "../../../components/ui/DataTable";
import SearchBar from "../../../components/ui/SearchBar";
import Card from "../../../components/ui/Card";
import { useAuth } from "../../../context/AuthContext";
import type { Service, User } from "../../../types";
import { servicesPageConfig } from "./config";
import { filterServices, getServiceOwnerName } from "./utils";

export default function ServicesPage() {
  const { currentUser } = useAuth();
  const [services, setServices] = useState<Service[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [servicesResponse, usersResponse] = await Promise.all([getServices(), getUsers()]);
        setServices(servicesResponse.data);
        setUsers(usersResponse.data);
      } catch {
        toast.error("Unable to load services");
      }
    };
    void load();
  }, []);

  const filteredServices = useMemo(() => filterServices(services, search), [services, search]);

  const handleRequest = async (service: Service) => {
    const message = window.prompt(`Add a message for "${service.name}"`, "");
    if (message === null) {
      return;
    }

    try {
      await createRequest({ service: service.id, message });
      toast.success("Request created successfully");
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Could not create request");
    }
  };

  const columns: TableColumn<Service>[] = [
    {
      key: "name",
      title: "Service",
      render: (service) => (
        <div>
          <p className="font-semibold text-slate-900">{service.name}</p>
          <p className="text-xs text-slate-500">{service.description}</p>
        </div>
      ),
    },
    {
      key: "owner",
      title: "Owner",
      render: (service) => getServiceOwnerName(users, service.user),
    },
    {
      key: "price",
      title: "Price",
      render: (service) => `BDT ${service.price}`,
    },
    {
      key: "actions",
      title: "Actions",
      render: (service) => (
        <div className="flex gap-2">
          <Link
            to={`/services/${service.id}`}
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            View
          </Link>
          {service.user !== currentUser?.id ? (
            <button
              type="button"
              onClick={() => handleRequest(service)}
              className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700"
            >
              Request
            </button>
          ) : null}
        </div>
      ),
    },
  ];

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{servicesPageConfig.title}</h1>
          <p className="mt-2 text-sm text-slate-600">{servicesPageConfig.subtitle}</p>
        </div>
      </div>

      <Card className="p-4">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder={servicesPageConfig.searchPlaceholder}
        />
      </Card>

      <DataTable columns={columns} data={filteredServices} emptyText="No services found." />
    </section>
  );
}
