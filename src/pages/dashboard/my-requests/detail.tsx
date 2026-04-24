import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { cancelRequest, getMyRequests, getServices } from "../../../api/endpoints";
import Card from "../../../components/ui/Card";
import type { Service, ServiceRequest } from "../../../types";

export default function MyRequestDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [requestItem, setRequestItem] = useState<ServiceRequest | null>(null);
  const [service, setService] = useState<Service | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [requestsResponse, servicesResponse] = await Promise.all([getMyRequests(), getServices()]);
        const currentRequest = requestsResponse.data.find((item) => String(item.id) === id) || null;
        setRequestItem(currentRequest);
        if (currentRequest) {
          setService(servicesResponse.data.find((item) => item.id === currentRequest.service) || null);
        }
      } catch {
        toast.error("Unable to load request");
      }
    };

    void load();
  }, [id]);

  if (!requestItem) {
    return <Card className="p-6">Request not found.</Card>;
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Request Detail</h1>
        <p className="mt-2 text-sm text-slate-600">View your request information</p>
      </div>

      <Card className="p-6">
        <dl className="grid gap-4">
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">Service</dt>
            <dd className="mt-2 text-sm text-slate-900">{service?.name || `Service #${requestItem.service}`}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">Message</dt>
            <dd className="mt-2 text-sm text-slate-900">{requestItem.message || "-"}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">Status</dt>
            <dd className="mt-2 text-sm text-slate-900 capitalize">{requestItem.status}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={async () => {
            if (!window.confirm("Cancel this request?")) {
              return;
            }
            try {
              await cancelRequest(requestItem.id);
              toast.success("Request cancelled successfully");
              navigate("/my-requests");
            } catch (error: any) {
              toast.error(error.response?.data?.error || "Could not cancel request");
            }
          }}
          className="mt-6 rounded-lg bg-rose-50 px-4 py-2.5 text-sm font-medium text-rose-700 hover:bg-rose-100"
        >
          Cancel Request
        </button>
      </Card>
    </section>
  );
}
