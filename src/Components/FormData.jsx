import { CreditCard, Mail, MapPin, User } from "lucide-react";

const FormData = ({ data }) => {
  if (!data) return null;

  return (
    <div className="max-w-md mx-auto mt-6">
      <div className="bg-gray-900 rounded-2xl shadow-xl p-6 border border-gray-800">
        {/* <h2 className="text-xl font-semibold text-white mb-6">
          Order Details
        </h2> */}

        <div className="space-y-4 text-gray-200">
          {/* NAME */}
          <div className="flex items-center gap-3">
            <User className="text-blue-400" size={20} />
            <span>{data.firstName}</span>
          </div>

          {/* EMAIL */}
          <div className="flex items-center gap-3">
            <Mail className="text-green-400" size={20} />
            <span>{data.email}</span>
          </div>

          {/* ADDRESS */}
          <div className="flex items-center gap-3">
            <MapPin className="text-red-400" size={20} />
            <span>{data.street}, {data.city} {data.zip}</span>
          </div>

          {/* CARD INFO (last 4 digits only) */}
          <div className="flex items-center gap-3">
            <CreditCard className="text-purple-400" size={20} />
            <span>•••• {data.cardNumber.slice(-4)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormData;