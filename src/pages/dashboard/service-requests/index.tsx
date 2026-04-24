import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import { getServiceOwnerRequests, getServices, getUsers, updateRequestStatus } from "../../../api/endpoints";
import DataTable, { type TableColumn } from "../../../components/ui/DataTable";
import type { Service, ServiceRequest, User } from "../../../types";
import { serviceRequestsPageConfig } from "./config";
import { getServiceName, getUsername } from "./utils";

function StatusBadge({ status }: { status: ServiceRequest["status"] }) {
  const classes = {
    pending: "bg-amber-50 text-amber-700 border border-amber-200",
    accepted: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    rejected: "bg-rose-50 text-rose-700 border border-rose-200",
  }[status];

  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize ${classes}`}>{status}</span>;
}

export default function ServiceRequestsPage() {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [requestsResponse, servicesResponse, usersResponse] = await Promise.all([
          getServiceOwnerRequests(),
          getServices(),
          getUsers(),
        ]);
        setRequests(requestsResponse.data);
        setServices(servicesResponse.data);
        setUsers(usersResponse.data);
      } catch {
        toast.error("Unable to load service requests");
      }
    };
    void load();
  }, []);

  const columns: TableColumn<ServiceRequest>[] = useMemo(
    () => [
      {
        key: "service",
        title: "Service",
        render: (request) => getServiceName(services, request.service),
      },
      {
        key: "requested_by",
        title: "Requested By",
        render: (request) => getUsername(users, request.requested_by),
      },
      {
        key: "message",
        title: "Message",
        render: (request) => request.message || "-",
      },
      {
        key: "status",
        title: "Status",
        render: (request) => <StatusBadge status={request.status} />,
      },
      {
        key: "actions",
        title: "Actions",
        render: (request) => (
          <div className="flex gap-2">
            <Link
              to={`/service-requests/${request.id}`}
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              View
            </Link>
            <button
              type="button"
              onClick={async () => {
                try {
                  const response = await updateRequestStatus(request.id, "accepted");
                  const updated = response.data.data as ServiceRequest;
                  setRequests((previous) =>
                    previous.map((item) => (item.id === request.id ? updated : item))
                  );
                  toast.success("Request accepted");
                } catch (error: any) {
                  toast.error(error.response?.data?.error || "Could not update request");
                }
              }}
              className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 hover:bg-emerald-100"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={async () => {
                try {
                  const response = await updateRequestStatus(request.id, "rejected");
                  const updated = response.data.data as ServiceRequest;
                  setRequests((previous) =>
                    previous.map((item) => (item.id === request.id ? updated : item))
                  );
                  toast.success("Request rejected");
                } catch (error: any) {
                  toast.error(error.response?.data?.error || "Could not update request");
                }
              }}
              className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-200"
            >
              Reject
            </button>
          </div>
        ),
      },
    ],
    [services, users]
  );

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">{serviceRequestsPageConfig.title}</h1>
        <p className="mt-2 text-sm text-slate-600">{serviceRequestsPageConfig.subtitle}</p>
      </div>

      <DataTable columns={columns} data={requests} emptyText="No requests on your services yet." />
    </section>
  );
}
