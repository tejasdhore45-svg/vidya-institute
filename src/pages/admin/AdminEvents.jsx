import { useAdmin } from '../../context/AdminContext';
import AdminCRUD from '../../components/admin/AdminCRUD';

const fields = [
  { name: 'title', label: 'Event Title', required: true },
  { name: 'date', label: 'Date', required: true },
  { name: 'time', label: 'Time', required: true },
  { name: 'location', label: 'Location', required: true },
  { name: 'description', label: 'Description', type: 'textarea', full: true },
];

export default function AdminEvents() {
  const { data, add, remove } = useAdmin();
  return <AdminCRUD title="Events" description="Manage upcoming campus events" items={data.events || []} fields={fields} onAdd={(item) => add('events', item)} onDelete={(id) => remove('events', id)} />;
}
