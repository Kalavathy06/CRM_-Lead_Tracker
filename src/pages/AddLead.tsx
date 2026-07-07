//C:\Users\Admin\Lead_Tracker_CRM\src\pages\AddLead.tsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLeads } from '../context/LeadContext';
import { LeadPriority, LeadStage } from '../types/lead';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CitySelect } from '../components/CitySelect';
import { leadSourceOptions, ownerOptions, priorityOptions, serviceOptions, stages } from '../data/leadOptions';

const createInitialForm = () => ({
  lead_name: '',
  business: '',
  service: serviceOptions[0],
  city: '',
  budget: '',
  stage: 'New' as LeadStage,
  owner: ownerOptions[0],
  notes: '',
  followup: '',
  lead_source: leadSourceOptions[0],
  deal_value: '',
  priority: 'Medium' as LeadPriority,
});

export function AddLead() {
  const navigate = useNavigate();
  const { addLead } = useLeads();
  const [formData, setFormData] = useState(createInitialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        navigate(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.lead_name.trim()) newErrors.lead_name = 'Lead name is required';
    if (!formData.business.trim()) newErrors.business = 'Business name is required';
    if (!formData.service.trim()) newErrors.service = 'Service is required';
    if (!formData.stage.trim()) newErrors.stage = 'Stage is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.owner.trim()) newErrors.owner = 'Owner is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    try {
      await addLead(formData);
      navigate('/');
    } catch (error) {
      console.error('Failed to add lead:', error);
      alert('Failed to add lead. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    updateField(name, value);
  };

  const updateField = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-gray-500 hover:text-gray-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="px-6 py-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">Add New Lead</h1>
          <p className="text-sm text-gray-500 mt-1">Fill in the details to create a new lead</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-5">
            {/* Required Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Lead Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="lead_name"
                  value={formData.lead_name}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.lead_name ? 'border-red-300' : 'border-gray-200'
                  }`}
                  placeholder="Enter contact name"
                />
                {errors.lead_name && (
                  <p className="text-sm text-red-500 mt-1">{errors.lead_name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Business Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="business"
                  value={formData.business}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.business ? 'border-red-300' : 'border-gray-200'
                  }`}
                  placeholder="Company name"
                />
                {errors.business && (
                  <p className="text-sm text-red-500 mt-1">{errors.business}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Service <span className="text-red-500">*</span>
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.service ? 'border-red-300' : 'border-gray-200'
                  }`}
                >
                  {serviceOptions.map(service => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="text-sm text-red-500 mt-1">{errors.service}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Stage <span className="text-red-500">*</span>
                </label>
                <select
                  name="stage"
                  value={formData.stage}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.stage ? 'border-red-300' : 'border-gray-200'
                  }`}
                >
                  {stages.map(stage => (
                    <option key={stage} value={stage}>
                      {stage}
                    </option>
                  ))}
                </select>
                {errors.stage && (
                  <p className="text-sm text-red-500 mt-1">{errors.stage}</p>
                )}
              </div>
            </div>

            {/* Optional Fields */}
            <div className="pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-500 mb-4">Optional fields</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <CitySelect
                  value={formData.city}
                  onChange={value => updateField('city', value)}
                  error={errors.city}
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Budget
                  </label>
                  <input
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., 50000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Lead Source
                  </label>
                  <select
                    name="lead_source"
                    value={formData.lead_source}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {leadSourceOptions.map(source => (
                      <option key={source} value={source}>
                        {source}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Deal Value
                  </label>
                  <input
                    type="text"
                    name="deal_value"
                    value={formData.deal_value}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., 75000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Priority
                  </label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {priorityOptions.map(priority => (
                      <option key={priority} value={priority}>
                        {priority}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Owner <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="owner"
                    value={formData.owner}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.owner ? 'border-red-300' : 'border-gray-200'
                    }`}
                  >
                    {ownerOptions.map(owner => (
                      <option key={owner} value={owner}>
                        {owner}
                      </option>
                    ))}
                  </select>
                  {errors.owner && <p className="text-sm text-red-500 mt-1">{errors.owner}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Next Follow-up Date
                  </label>
                  <input
                    type="date"
                    name="followup"
                    value={formData.followup}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Notes
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="What happened on the last call?"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-100">
            <Link
              to="/"
              className="cursor-pointer px-4 py-2.5 text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="flex cursor-pointer items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
             
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
