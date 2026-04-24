import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import { cancelRequest, getMyRequests, getServices } from "../../../api/endpoints";
import DataTable, { type TableColumn } from "../../../components/ui/DataTable";
import type { Service, ServiceRequest } from "../../../types";
import { myRequestsPageConfig } from "./config";
import { getServiceName } from "./utils";

function StatusBadge({ status }: { status: ServiceRequest["status"] }) {
  const classes = {
    pending: "bg-amber-50 text-amber-700 border border-amber-200",
    accepted: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    rejected: "bg-rose-50 text-rose-700 border border-rose-200",
  }[status];

  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize ${classes}`}>{status}</span>;
}

export default function MyRequestsPage() {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [requestsResponse, servicesResponse] = await Promise.all([getMyRequests(), getServices()]);
        setRequests(requestsResponse.data);
        setServices(servicesResponse.data);
      } catch {
        toast.error("Unable to load your requests");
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
              to={`/my-requests/${request.id}`}
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              View
            </Link>
            <button
              type="button"
              onClick={async () => {
                if (!window.confirm("Cancel this request?")) {
                  return;
                }
                try {
                  await cancelRequest(request.id);
                  setRequests((previous) => previous.filter((item) => item.id !== request.id));
                  toast.success("Request cancelled successfully");
                } catch (error: any) {
                  toast.error(error.response?.data?.error || "Could not cancel request");
                }
              }}
              className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 hover:bg-rose-100"
            >
              Cancel
            </button>
          </div>
        ),
      },
    ],
    [services]
  );

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">{myRequestsPageConfig.title}</h1>
        <p className="mt-2 text-sm text-slate-600">{myRequestsPageConfig.subtitle}</p>
      </div>

      <DataTable columns={columns} data={requests} emptyText="You have not created any requests yet." />
    </section>
  );
}
