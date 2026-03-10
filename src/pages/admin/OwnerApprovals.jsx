import { useState, useEffect } from 'react';
import { 
  Users, 
  CheckCircle, 
  XCircle,
  Mail,
  Phone,
  Calendar,
  Loader,
  Clock
} from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const OwnerApprovals = () => {
  const [pendingOwners, setPendingOwners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPendingOwners();
  }, []);

  const fetchPendingOwners = async () => {
    try {
      const response = await api.get('/accounts/users/?role=owner');
      const users = Array.isArray(response.data) ? response.data : response.data?.results || [];
      const pending = users.filter(u => u.role === 'owner' && !u.is_owner_approved);
      setPendingOwners(pending);
    } catch (error) {
      console.error('Error fetching pending owners:', error);
      toast.error('Failed to fetch pending owners');
      setPendingOwners([]);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveOwner = async (ownerId) => {
    try {
      await api.patch(`/accounts/users/${ownerId}/`, {
        is_owner_approved: true
      });
      toast.success('Owner approved successfully');
      fetchPendingOwners();
    } catch (error) {
      toast.error('Failed to approve owner');
    }
  };

  const handleRejectOwner = async (ownerId) => {
    if (!window.confirm('Are you sure you want to reject this owner?')) {
      return;
    }

    try {
      await api.delete(`/accounts/users/${ownerId}/`);
      toast.success('Owner rejected and removed');
      fetchPendingOwners();
    } catch (error) {
      toast.error('Failed to reject owner');
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader className="h-8 w-8 text-purple-600 animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Owner Approvals</h1>
        <p className="text-gray-600">Review and approve new salon owner registrations</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pending Approvals</p>
              <p className="text-3xl font-bold text-gray-900">{pendingOwners.length}</p>
            </div>
            <div className="bg-yellow-100 p-4 rounded-xl">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Pending Owners List */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-lg font-semibold text-gray-900">Pending Owner Approvals</h2>
        </div>

        {pendingOwners.length === 0 ? (
          <div className="text-center py-12">
            <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
            <p className="text-gray-500">No pending approvals</p>
            <p className="text-sm text-gray-400">All owner registrations have been processed</p>
          </div>
        ) : (
          <div className="divide-y">
            {pendingOwners.map((owner) => (
              <div key={owner.id} className="p-6 hover:bg-gray-50">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center">
                        <Users className="h-8 w-8 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{owner.username || owner.email}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                          <div className="flex items-center text-sm text-gray-500">
                            <Mail className="h-4 w-4 mr-2" />
                            {owner.email}
                          </div>
                          {owner.phone && (
                            <div className="flex items-center text-sm text-gray-500">
                              <Phone className="h-4 w-4 mr-2" />
                              {owner.phone}
                            </div>
                          )}
                          <div className="flex items-center text-sm text-gray-500">
                            <Calendar className="h-4 w-4 mr-2" />
                            Joined: {owner.created_at ? new Date(owner.created_at).toLocaleDateString() : 'N/A'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-3 mt-4 md:mt-0">
                    <button
                      onClick={() => handleApproveOwner(owner.id)}
                      className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600 transition-colors"
                    >
                      <CheckCircle className="h-5 w-5" />
                      <span>Approve</span>
                    </button>
                    <button
                      onClick={() => handleRejectOwner(owner.id)}
                      className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition-colors"
                    >
                      <XCircle className="h-5 w-5" />
                      <span>Reject</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OwnerApprovals;