import type React from "react"
import { CheckCircle, Clock, AlertCircle, XCircle } from "lucide-react"

interface BookingStatusTrackerProps {
  status?: string | null
  paymentStatus?: string | null
}

export const BookingStatusTracker: React.FC<BookingStatusTrackerProps> = ({
  status = "pending",
  paymentStatus = "pending",
}) => {
  const safeStatus = status || "pending"
  const safePaymentStatus = paymentStatus || "pending"

  const getStatusIcon = (statusValue: string) => {
    switch (statusValue) {
      case "confirmed":
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case "pending":
        return <Clock className="w-5 h-5 text-yellow-600" />
      case "cancelled":
        return <XCircle className="w-5 h-5 text-red-600" />
      default:
        return <AlertCircle className="w-5 h-5 text-gray-600" />
    }
  }

  const getStatusColor = (statusValue: string) => {
    switch (statusValue) {
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="flex items-center gap-3">
      {getStatusIcon(safeStatus)}
      <div className="flex flex-col gap-1">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(safeStatus)}`}>
          {safeStatus.toUpperCase()}
        </span>
        {safePaymentStatus && <span className="text-xs text-gray-600">Payment: {safePaymentStatus.toUpperCase()}</span>}
      </div>
    </div>
  )
}
