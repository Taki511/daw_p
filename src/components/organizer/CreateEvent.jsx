export const CreateEvent = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    location: '',
    venue: '',
    category: '',
    maxParticipants: '',
    registrationDeadline: '',
    eventType: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Conference name required';
    if (!formData.description.trim()) newErrors.description = ' Description required';
    if (!formData.startDate) newErrors.startDate = '  Start date required';
    if (!formData.endDate) newErrors.endDate = '  End dat required';
    if (!formData.location.trim()) newErrors.location = ' Location required ';
    if (!formData.category) newErrors.category = ' Category required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    setLoading(true);
    try {

      // const response = await organizerAPI.createEvent(formData);
      // window.location.href = `/organizer/events/${response.id}`;

      console.log('Creating event:', formData);
      await new Promise(resolve => setTimeout(resolve, 1500));
      alert('Conference Created successfully');
      
    } catch (err) {
      alert('Failed to create conference');
    } finally {
      setLoading(false);
    }
  };

  const categoryOptions = [
    { value: 'conference', label: 'Conference' },
    { value: 'workshop', label: 'Workshop ' },
    { value: 'seminar', label: 'Seminar' },
    { value: 'training', label: 'Training' }
  ];

  const eventTypeOptions = [
    { value: 'onsite', label: 'Onsite' },
    { value: 'online', label: ' Online' },
    { value: 'hybrid', label: 'Hybrid' }
  ];

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '24px' }}>
        إنشاء فعالية جديدة
      </h1>

      <Card>
        <div style={{ display: 'grid', gap: '20px' }}>
          <Input
            label=" Event Name"
            name="title"
            value={formData.title}
            onChange={handleChange}
            error={errors.title}
            required
          />

          <Textarea
            label="Event Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={5}
            error={errors.description}
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Input
              label="Start Date"
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              error={errors.startDate}
              required
            />

            <Input
              label="End Date"
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              error={errors.endDate}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Input
              label="Location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              error={errors.location}
              required
            />

            <Input
              label=" Venue"
              name="venue"
              value={formData.venue}
              onChange={handleChange}
              placeholder=":   "
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Select
              label="Category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              options={categoryOptions}
              error={errors.category}
              required
            />

            <Select
              label="Event Type"
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
              options={eventTypeOptions}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Input
              label="Max number of participants"
              type="number"
              name="maxParticipants"
              value={formData.maxParticipants}
              onChange={handleChange}
              placeholder="اتركه فارغاً لعدد غير محدود"
            />

            <Input
              label="Registration Deadline"
              type="date"
              name="registrationDeadline"
              value={formData.registrationDeadline}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
            <Button
              onClick={handleSubmit}
              disabled={loading}
              size="large"
            >
              {loading ? ' Creation ...' : ' Create Event'}
            </Button>
            <Button
              variant="secondary"
              size="large"
              onClick={() => window.location.href = '/organizer/dashboard'}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
