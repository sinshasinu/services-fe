import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { getServiceOwnerRequests, getServices, getUsers, updateRequestStatus } from "../../../api/endpoints";
import Card from "../../../components/ui/Card";
import type { Service, ServiceRequest, User } from "../../../types";

export default function ServiceRequestDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [requestItem, setRequestItem] = useState<ServiceRequest | null>(null);
  const [service, setService] = useState<Service | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [requestsResponse, servicesResponse, usersResponse] = await Promise.all([
          getServiceOwnerRequests(),
          getServices(),
          getUsers(),
        ]);

        const currentRequest = requestsResponse.data.find((item) => String(item.id) === id) || null;
        setRequestItem(currentRequest);
        if (currentRequest) {
          setService(servicesResponse.data.find((item) => item.id === currentRequest.service) || null);
          setUser(usersResponse.data.find((item) => item.id === currentRequest.requested_by) || null);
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

  const handleUpdate = async (status: ServiceRequest["status"]) => {
    try {
      await updateRequestStatus(requestItem.id, status);
      toast.success(`Request ${status}`);
      navigate("/service-requests");
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Could not update request");
    }
  };

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Service Request Detail</h1>
        <p className="mt-2 text-sm text-slate-600">Review and update this incoming request.</p>
      </div>

      <Card className="p-6">
        <dl className="grid gap-4">
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">Service</dt>
            <dd className="mt-2 text-sm text-slate-900">{service?.name || `Service #${requestItem.service}`}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">Requested By</dt>
            <dd className="mt-2 text-sm text-slate-900">{user?.username || `User #${requestItem.requested_by}`}</dd>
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

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => handleUpdate("accepted")}
            className="rounded-lg bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-700 hover:bg-emerald-100"
          >
            Accept
          </button>
          <button
            type="button"
            onClick={() => handleUpdate("rejected")}
            className="rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-200"
          >
            Reject
          </button>
        </div>
      </Card>
    </section>
  );
}
